from django.db import transaction

from ..models import Certification, Education, Experience, ExperienceBullets, Project, ProjectLinks, ProjectTechnology, Resume, ResumeBasic, ResumeInterest, ResumeLanguage, ResumeLinks, ResumeSkill, ResumeSummary, ResumeVersion


@transaction.atomic
def save_parsed_resume(resume, raw_text, parsed_sections, source_type='upload', parent_version=None): 
    resume = Resume.objects.select_for_update().get(pk=resume.pk)

    version_number = resume.latest_version_number + 1
    version = ResumeVersion.objects.create(
        resume=resume,
        version_number=version_number,
        label=f"V{version_number}",
        raw_text=raw_text,
        source_type=source_type,
        parent_version=parent_version,
    )

    # 1. Basics
    basics_data = parsed_sections.get("basics") or {}
    basic = ResumeBasic.objects.create(
        version=version,
        name=basics_data.get("name",''),
        title=basics_data.get('title', ''),
        location=basics_data.get("location", ''),
        email=basics_data.get("email", ''),
        phone=basics_data.get("phone", ''),
    )
    links = basics_data.get("links") or []
    ResumeLinks.objects.bulk_create([
        ResumeLinks(
            basic=basic,
            label=link.get('label',''),
            url=link.get('url',''),
        ) for link in links
    ])

    # 2. Summary
    ResumeSummary.objects.create(
        version=version,
        content=parsed_sections.get('summary', ''),
    )

    # 3. Experience and bullets
    for item in parsed_sections.get("experience") or []:
        experience = Experience.objects.create(
            version=version,
            company=item.get('company', ''),
            role=item.get('role', ''),
            location=item.get('location', ''),
            period=item.get('period', ''),
        )
        ExperienceBullets.objects.bulk_create([
            ExperienceBullets(
                experience=experience,
                text=bullet,
            ) for bullet in (item.get("bullets") or [])
        ])

    # 4. Education
    Education.objects.bulk_create(
        Education(
            version=version,
            degree=item.get('degree', ''),
            school=item.get('school', ''),
            location=item.get('location', ''),
            period=item.get('period', ''),
            details=item.get('details', ''),
        ) for item in (parsed_sections.get('education') or [])
    )

    # 5. Skills
    ResumeSkill.objects.bulk_create([
        ResumeSkill(
            version=version,
            name=skill.strip()
        ) for skill in (parsed_sections.get('skills') or []) if isinstance(skill, str) and skill.strip()
    ], ignore_conflicts=True)

    # 6. Projects and their technologies/links
    for item in parsed_sections.get('projects') or []:
        project = Project.objects.create(
            version=version,
            name=item.get('name', ''),
            description=item.get('description', ''),
        )
        ProjectTechnology.objects.bulk_create([
            ProjectTechnology(
                project=project,
                name=tech,
            ) for tech in (item.get('tech') or [])
        ])
        ProjectLinks.objects.bulk_create([
            ProjectLinks(
                project=project,
                label=link.get('label', ''),
                url=link.get('url', ''),
            ) for link in (item.get('links') or [])
        ])

    # 7. Certifications
    Certification.objects.bulk_create([
        Certification(
            version=version,
            name=item.get('name', ''),
            issuer=item.get('issuer', ''),
            year=item.get('year', '')
        ) for item in (parsed_sections.get('certifications') or [])
    ])

    # 8. Languages
    ResumeLanguage.objects.bulk_create([
        ResumeLanguage(
            version=version,
            name=language,
        ) for language in (parsed_sections.get('languages') or [])
    ])

    # 9. Interests
    ResumeInterest.objects.bulk_create([
        ResumeInterest(
            version=version,
            name=interest,
        ) for interest in (parsed_sections.get('interests') or [])
    ])

    resume.latest_version_number = version_number
    resume.save(update_fields=['latest_version_number', 'updated_at'])

    return version 
