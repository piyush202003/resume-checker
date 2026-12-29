from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.authentication import SessionAuthentication
from django.conf import settings

class CookieJWTAuthentication(JWTAuthentication):
    def authenticate(self, request):
        raw_token = request.COOKIES.get(settings.COOKIE_NAME)
        if raw_token is None:
            return None

        # Validate CSRF for cookie-based authentication
        # SessionAuthentication().enforce_csrf(request)

        # Validate JWT
        validated_token = self.get_validated_token(raw_token)

        # Get the user associated with the token
        user = self.get_user(validated_token)

        return user, validated_token