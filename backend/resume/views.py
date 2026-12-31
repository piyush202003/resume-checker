from http.client import responses
from pathlib import Path

from django.db import transaction
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework import status
from rest_framework.generics import ListAPIView

from .models import Resume, ResumeVersion

from .serializers import ResumeSerializer, ResumeUploadSerializer, ResumeVersionDetailSerializer, ResumeVersionSerializer
from .services.pdf_service import extract_text
from .services.structured_parse import parse_resume
from .services.save_resume import save_parsed_resume

# Create your views here.
# Post: Upload new resume, Get: List of all resumes
class ResumeUploadView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        files = request.FILES.getlist('file')

        if len(files) == 0:
            return Response({
                "message": "No file uploaded"
            }, status=status.HTTP_400_BAD_REQUEST)

        if len(files) > 1:
            return Response({
                "message":"Only one file is allowed"
            }, status=status.HTTP_400_BAD_REQUEST)

        sr = ResumeUploadSerializer(data={"file":files[0]})
        sr.is_valid(raise_exception=True)
        uploaded_file = sr.validated_data['file']

        text, meta = extract_text(uploaded_file=uploaded_file)
        parsed_sections = parse_resume(text)

        title = (
            request.data.get('title', '').strip() or
            Path(uploaded_file.name).stem or
            'Untitled Resume'
        )

        with transaction.atomic():
            resume = Resume.objects.create(
                user=request.user,
                title=title,
            )
            version = save_parsed_resume(
                resume=resume,
                raw_text=text,
                parsed_sections=parsed_sections,
                source_type='upload',
            )
        return Response({
            "message":"PDF file uploaded",
            'resume':{
                'id':resume.id,
                'title': resume.title,
                'latest_version_number': resume.latest_version_number+1,
            },
            'version': {
                'id': version.id,
                'version_number': version.version_number,
                'label': version.label,
            },
            'meta': meta,
        },status=status.HTTP_201_CREATED)

    def get(self, request):
        resumes = Resume.objects.filter(user=request.user).order_by('-updated_at')
        sr = ResumeSerializer(resumes, many=True)
        return Response({
            'resumes': sr.data
        })

class ResumeVersionsView(APIView):
    permission_classes=[IsAuthenticated]

    def get(self, request, resume_id):
        try:
            resume = Resume.objects.get(user=request.user, id=resume_id)
        except Resume.DoesNotExist:
            return Response({
                'message':'There no such resume available'
            },status=status.HTTP_404_NOT_FOUND)
        versions = ResumeVersion.objects.filter(resume=resume).order_by('version_number')
        sr_version = ResumeVersionSerializer(versions, many=True)
        sr_resume = ResumeSerializer(resume)

        return Response({
            'resume':sr_resume.data,
            'versions': sr_version.data,
        })

    def delete(self,request,resume_id):
        try:
            resume = Resume.objects.get(user=request.user, id=resume_id)
        except Resume.DoesNotExist:
            return Response({
                'message':'There no such resume available'
            },status=status.HTTP_404_NOT_FOUND)
        resume.delete()
        return Response({
            'ok':True,
            'message':'Resume and all its versions are deleted',
        },status=status.HTTP_200_OK)


class ResumeVersionDetailsView(APIView):
    permission_classes=[IsAuthenticated]

    def get(self, request, resume_id, version_id):
        try:
            resume = Resume.objects.get(user=request.user, id=resume_id)
        except Resume.DoesNotExist:
            return Response({
                'message':'Resume does not exist'
            },status=status.HTTP_404_NOT_FOUND)
        try:
            version = ResumeVersion.objects.select_related(
                'basics', 'summary'
                ).prefetch_related(
                    'basics__links','experiences__bullets', 'educations', 'skills', 
                    'projects__technologies','projects__links',
                    'certifications', 'languages', 'interests'
                ).get(id=version_id, resume=resume)
        except ResumeVersion.DoesNotExist:
            return Response({
                'message':"Resume's Version does not exist"
            },status=status.HTTP_404_NOT_FOUND)

        sr = ResumeVersionDetailSerializer(version)

        return Response({
            'version':sr.data
        })
        
        