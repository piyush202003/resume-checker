from pydantic import BaseModel, ConfigDict, Field


class LinkSchema(BaseModel):
    label: str = ''
    url: str = ''

class BasicsSchema(BaseModel):
    name: str = ''
    title: str= ''
    location: str=''
    email: str=''
    phone: str=''
    links: list[LinkSchema] = Field(default_factory=list)

class ExperienceSchema(BaseModel):
    company: str= ''
    role: str=''
    location: str=''
    period: str=''
    bullets: list[str] = Field(default_factory=list)

class EducationSchema(BaseModel):
    degree: str=''
    school: str=''
    location: str=''
    period: str=''
    details: str=''

class ProjectSchema(BaseModel):
    name: str=''
    description: str=''
    tech: list[str] = Field(default_factory=list)
    links: list[LinkSchema] = Field(default_factory=list)

class CertificationSchema(BaseModel):
    name: str=''
    issuer: str=''
    year: str=''

class ResumeSchema(BaseModel):
    model_config = ConfigDict(extra='ignore')

    basics: BasicsSchema = Field(default_factory=BasicsSchema)
    summary: str=''
    experience: list[ExperienceSchema] = Field(default_factory=list)
    education: list[EducationSchema] = Field(default_factory=list)
    skills: list[str] = Field(default_factory=list)
    projects: list[ProjectSchema] = Field(default_factory=list)
    certifications: list[CertificationSchema] = Field(default_factory=list)
    languages: list[str] = Field(default_factory=list)
    interests: list[str] = Field(default_factory=list)
