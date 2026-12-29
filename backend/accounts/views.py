from genericpath import samefile
from os import access

from django.http import JsonResponse
from django.shortcuts import render
from django.contrib.auth import authenticate
from django.conf import settings
from django.contrib.auth import get_user_model
from django.views.decorators.csrf import ensure_csrf_cookie

from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authentication import SessionAuthentication
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.generics import RetrieveUpdateAPIView

from .accounts_serializers import RegisterSerializer, UserProfileSerializer

User = get_user_model()

# Create your views here.
@ensure_csrf_cookie
def csrf(reqeust):
    return JsonResponse({ 'message': 'CSRF cookie set'})

class RegisterView(APIView):
    permission_classes= [AllowAny]
    authentication_classes= []

    def post(self, request):
        # SessionAuthentication().enforce_csrf(request)
        sr = RegisterSerializer(data=request.data)
        sr.is_valid(raise_exception=True)
        user = sr.save()
        refresh = RefreshToken.for_user(user)
        access = refresh.access_token

        response = Response({
            'message': 'New account created',
        },status=status.HTTP_201_CREATED)

        response.set_cookie(
            key=settings.COOKIE_NAME,
            value=str(access),
            httponly=True,
            secure=settings.AUTH_COOKIE_SECURE,
            samesite=settings.AUTH_COOKIE_SAMESITE,
            path='/',
        )
        response.set_cookie(
            key=settings.REFRESH_COOKIE_NAME,
            value=str(refresh),
            httponly=True,
            secure=settings.AUTH_COOKIE_SECURE,
            samesite=settings.AUTH_COOKIE_SAMESITE,
            path='/api/auth/refresh',
        )
        return response

class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        # Protect login against CSRF
        # SessionAuthentication().enforce_csrf(request)

        username = request.data.get('username', '')
        if '@' in username:
            try:
                username = User.objects.get(email=username).username
            except User.DoesNotExist:
                return Response({
                    'message': 'Invalid credentials'
                },status=status.HTTP_401_UNAUTHORIZED)
        password = request.data.get('password', '')

        user = authenticate( request, username=username, password=password)

        if user is None:
            return Response(
                {'message':'Invalid credentials'},
                status=status.HTTP_401_UNAUTHORIZED
            )
       
        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        access = refresh.access_token

        response = Response({
            'message': 'Login successful',
            'user' : user.id
        }, status=status.HTTP_200_OK)

        # store access token in httponly cookie
        response.set_cookie(
            key=settings.COOKIE_NAME,
            value=str(access),
            httponly=True,
            secure=settings.AUTH_COOKIE_SECURE,
            samesite=settings.AUTH_COOKIE_SAMESITE,
            path='/',
        )

        # Store refresh token in a separate httponly cookie
        response.set_cookie(
            key=settings.REFRESH_COOKIE_NAME,
            value=str(refresh),
            httponly=True,
            secure=settings.AUTH_COOKIE_SECURE,
            samesite=settings.AUTH_COOKIE_SAMESITE,
            path='/api/auth/refresh/',
        )

        # import part of above two are this
        # response.set_cookie(
        #     key='arr_token',
        #     value=str(access),
        #     httponly=True,
        # )

        return response

class LogoutView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []
    def post(self, request):
        # SessionAuthentication().enforce_csrf(request)
        response = Response({
            'message': 'Logged out successfully.',
            'ok': True,
        },status=status.HTTP_200_OK)

        response.delete_cookie(
            settings.COOKIE_NAME,
            path='/',
            samesite=settings.AUTH_COOKIE_SAMESITE,
        )
        response.delete_cookie(
            key=settings.REFRESH_COOKIE_NAME,
            path='/api/auth/refresh/',
            samesite=settings.AUTH_COOKIE_SAMESITE,
        )
        response.delete_cookie(
            'csrftoken',
            path='/',
            samesite=settings.AUTH_COOKIE_SAMESITE,
        )
        return response

class UserProfileView(RetrieveUpdateAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user

class PasswardUpdateView(APIView):
    permission_classes=[IsAuthenticated]

    def patch(self, request):
        try:
            user = User.objects.get(id=request.user.id)
        except User.DoesNotExist:
            return Response({
                'message':'Session no longer valid'
            },status=status.HTTP_401_UNAUTHORIZED)
        
        currentPassword = request.data.get('currentPassword', '')
        if not user.check_password(currentPassword):
            return Response({
                'message': 'Current password is incorrect'
            }, status=status.HTTP_401_UNAUTHORIZED)

        new_password = request.data.get('newPassword', '')
        user.set_password(new_password)
        user.save()
        
        return Response({
            'ok': True,
            'message': "Passward updated"
        }, status=status.HTTP_202_ACCEPTED)