from django.urls import path

from .views import LoginView, LogoutView, PasswardUpdateView, RegisterView, UserProfileView, csrf


urlpatterns = [
    path('csrf/', csrf),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('profile/', UserProfileView.as_view(), name='profile'),
    path('password/', PasswardUpdateView.as_view(), name='change_password'),
]
