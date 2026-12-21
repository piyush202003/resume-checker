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
from rest_framework.generics import CreateAPIView, RetrieveUpdateDestroyAPIView

from .accounts_serializers import RegisterSerializer, UserProfileSerializer

User = get_user_model()

# Create your views here.
@ensure_csrf_cookie
def csrf(reqeust):
    return JsonResponse({ 'message': 'CSRF cookie set'})

class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        # Protect login against CSRF
        SessionAuthentication().enforce_csrf(request)

        username = request.data.get('username')
        password = request.data.get('password')
        print(username, password)

        user = authenticate( request, username=username, password=password)

        if user is None:
            return Response(
                {'message':'Invalid username or password'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        access = refresh.access_token

        response = Response({
            'message': 'Login successful',
            'user' : { 'id': user.id }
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
            path='/api/auth/refresh',
        )

        # import part of above two are this
        # response.set_cookie(
        #     key='arr_token',
        #     value=str(access),
        #     httponly=True,
        # )

        return response

class MeView(APIView):
    def get(self, request):

        return Response({
            'message': 'You are authenticated!',
            'user': { 'id': request.user.id }
        })

class RegisterView(CreateAPIView):
    queryset=User.objects.all()
    serializer_class= RegisterSerializer
    permission_classes= [AllowAny]
    authentication_classes= []

class UserProfileView(RetrieveUpdateDestroyAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user