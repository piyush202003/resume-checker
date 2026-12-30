from encodings import charmap

from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

# Create your models here.
class Resume(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='resumes', db_index=True)
    title = models.CharField(max_length=120)
    latest_version_number = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        self.title = self.title.strip()
        super().save(*args, **kwargs)

class ResumeVersion(models.Model):
    class SourceType(models.TextChoices):
        UPLOAD = 'upload', 'Upload'
        REWRITE = 'rewrite', 'Rewrite'

    resume = models.ForeignKey(Resume, on_delete=models.CASCADE, related_name='versions')
    version_number = models.PositiveIntegerField()
    label = models.CharField(max_length=150)
    raw_text = models.TextField()
    source_type = models.CharField(max_length=10, choices=SourceType.choices)
    parent_version = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name='child_versions')

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=[ 'resume', 'version_number'],
                name='unique_resume_version_number'
            )
        ]
        ordering = ['-version_number']

    def __str__(self):
        return f'{self.resume.title} - V{self.version_number}'

class ResumeBasic(models.Model):
    version = models.OneToOneField(ResumeVersion, on_delete=models.CASCADE, related_name='basics')
    name = models.CharField(max_length=120, blank=True)
    title = models.CharField(max_length=150, blank=True)
    location = models.CharField(max_length=150, blank=True)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=30, blank=True)

class ResumeLinks(models.Model):
    basic = models.ForeignKey(ResumeBasic, on_delete=models.CASCADE, related_name='links')
    label = models.CharField(max_length=80)
    url = models.URLField(max_length=500)

class ResumeSummary(models.Model):
    version = models.OneToOneField( ResumeVersion, on_delete=models.CASCADE, related_name='summary')
    content = models.TextField(blank=True)

class Experience(models.Model):
    version = models.ForeignKey(ResumeVersion, on_delete=models.CASCADE, related_name='experiences')
    company = models.CharField(max_length=150)
    role = models.CharField(max_length=150)
    location = models.CharField(max_length=150, blank=True)
    period = models.CharField(max_length=100, blank=True)

    # position = models.PositiveIntegerField(default=0)
    # class Meta:
    #     ordering = ['position', 'id']

class ExperienceBullets(models.Model):
    experience = models.ForeignKey(Experience, on_delete=models.CASCADE, related_name='bullets')
    text = models.TextField()

class Education(models.Model):
    version = models.ForeignKey(ResumeVersion, on_delete=models.CASCADE, related_name='educations')
    degree = models.CharField(max_length=150)
    school = models.CharField(max_length=200)
    location = models.CharField(max_length=150, blank=True)
    period = models.CharField(max_length=100, blank=True)
    details = models.TextField(blank=True)

class ResumeSkill(models.Model):
    version = models.ForeignKey(ResumeVersion, on_delete=models.CASCADE, related_name='skills')
    name = models.CharField(max_length=100)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=[ 'version', 'name'],
                name = 'unique_skill_per_version'
            )
        ]

class Project(models.Model):
    version = models.ForeignKey(ResumeVersion, on_delete=models.CASCADE, related_name='projects')
    name = models.CharField(max_length=150)
    description = models.TextField(blank=True)

class ProjectTechnology(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='technologies')
    name = models.CharField(max_length=100)

class ProjectLinks(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='links')
    label = models.CharField(max_length=80)
    url = models.URLField(max_length=500)

class Certification(models.Model):
    version = models.ForeignKey(ResumeVersion, on_delete=models.CASCADE, related_name='certifications')
    name = models.CharField(max_length=150)
    issuer = models.CharField(max_length=150, blank=True)
    year = models.CharField(max_length=10, blank=True)

class ResumeLanguage(models.Model):
    version = models.ForeignKey(ResumeVersion, on_delete=models.CASCADE, related_name='languages')
    name = models.CharField(max_length=100)

class ResumeInterest(models.Model):
    version = models.ForeignKey(ResumeVersion, on_delete=models.CASCADE, related_name='interests')
    name = models.CharField(max_length=100)