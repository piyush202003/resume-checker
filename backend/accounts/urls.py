from django.urls import path

from .views import LoginView, MeView, RegisterView, UserProfileView, csrf


urlpatterns = [
    path('csrf/', csrf),
    path('login/', LoginView.as_view(), name='login'),
    path('me/', MeView.as_view()),
    path('register/', RegisterView.as_view(), name='register'),
    path('profile/', UserProfileView.as_view(), name='profile')   
]
