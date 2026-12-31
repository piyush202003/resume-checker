from django.urls import path

from .views import ResumeUploadView, ResumeVersionDetailsView, ResumeVersionsView


urlpatterns = [
    path("",ResumeUploadView.as_view(),name='resume_upload_list'),
    path('<int:resume_id>/', ResumeVersionsView.as_view(),name='resume_versions'),
    path('<int:resume_id>/versions/<int:version_id>/', ResumeVersionDetailsView.as_view(), name='resume_verion_details'),
]
