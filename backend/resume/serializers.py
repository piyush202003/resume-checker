from rest_framework import serializers

from .models import Certification, Education, Experience, ExperienceBullets, Project, ProjectLinks, ProjectTechnology, Resume, ResumeBasic, ResumeInterest, ResumeLanguage, ResumeLinks, ResumeSkill, ResumeSummary, ResumeVersion

MAX_BYTES = 5*1024*1024 # 5MB

class ResumeUploadSerializer(serializers.Serializer):
    file = serializers.FileField()

    def validate_file(self, file):
        
        if file.content_type != 'application/pdf':
            raise serializers.ValidationError('Only PDF files are accepted')

        if file.size > MAX_BYTES:
            raise serializers.ValidationError("PDF exceeds 5MB limit")
        header = file.read(5)
        file.seek(0)
        if header != b"%PDF-":
            raise serializers.ValidationError("Invalid PDF file")
        return file

class ResumeSerializer(serializers.ModelSerializer):

    class Meta:
        model=Resume
        fields=['id','user', 'latest_version_number', 'created_at', 'updated_at', ]
        read_only_fields = fields

class ResumeVersionSerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeVersion
        fields=('id','resume', 'version_number', 'label', 'source_type', 'parent_version', 'created_at', 'updated_at', )
        read_only_fields= fields

class ResumeLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeLinks
        fields=('id','label', 'url', )

class ResumeBasicSerializer(serializers.ModelSerializer):
    links=ResumeLinkSerializer(many=True, read_only=True)
    class Meta:
        model=ResumeBasic
        fields=['name', 'title', 'location', 'email', 'phone', 'links',]

class ResumeSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeSummary
        fields=['content']

class ExperienceBulletSerializer(serializers.ModelSerializer):
    class Meta:
        model=ExperienceBullets
        fields=['id','text']

class ExperienceSerializer(serializers.ModelSerializer):
    bullets=ExperienceBulletSerializer(many=True,read_only=True)
    class Meta:
        model=Experience
        fields=('company', 'role', 'location', 'period', 'bullets',)

class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model=Education
        fields=('id','degree', 'school', 'location', 'period', 'details', )

class ResumeSkillSerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeSkill
        fields=('id', 'name')

class ProjectTechSerializer(serializers.ModelSerializer):
    class Meta:
        model=ProjectTechnology
        fields=('id', 'name')

class ProjectLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model=ProjectLinks
        fields=('id', 'label', 'url')

class ProjectSerializer(serializers.ModelSerializer):
    technologies=ProjectTechSerializer(many=True, read_only=True)
    links=ProjectLinkSerializer(many=True, read_only=True)
    class Meta:
        model=Project
        fields=('id', 'name', 'description', 'technologies', 'links')

class CertificationSerializer(serializers.ModelSerializer):
    class Meta:
        model=Certification
        fields=('id', 'name', 'issuer', 'year')

class ResumeLanguageSerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeLanguage
        fields=('id', 'name')

class ResumeInterestSerializer(serializers.ModelSerializer):
    class Meta:
        model=ResumeInterest
        fields=('id', 'name')

class ResumeParsedDetailsSerializer(serializers.ModelSerializer):
    basics = ResumeBasicSerializer(read_only=True)
    summary = ResumeSummarySerializer(read_only=True)

    experiences = ExperienceSerializer(many=True, read_only=True)
    educations = EducationSerializer(many=True, read_only=True)
    skills = ResumeSkillSerializer(many=True, read_only=True)
    projects = ProjectSerializer(many=True, read_only=True)
    certifications = CertificationSerializer(many=True, read_only=True)
    languages = ResumeLanguageSerializer(many=True, read_only=True)
    interests = ResumeInterestSerializer(many=True, read_only=True)

    class Meta:
        model = ResumeVersion
        fields = [
            "basics",
            "summary",
            "experiences",
            "educations",
            "skills",
            "projects",
            "certifications",
            "languages",
            "interests",
        ]


class ResumeVersionDetailSerializer(serializers.ModelSerializer):
    parsed_sections = ResumeParsedDetailsSerializer(
        source="*",
        read_only=True
    )

    class Meta:
        model = ResumeVersion
        fields = [
            "id",
            "version_number",
            "label",
            "source_type",
            "parent_version",
            "created_at",
            "updated_at",
            "parsed_sections",
        ]
