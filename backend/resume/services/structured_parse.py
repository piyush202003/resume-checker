import json
from django.conf import settings
from .resume_schema import ResumeSchema
from ..config.gemini import client
from rest_framework.exceptions import APIException
from google.genai import types

def build_prompt(raw_text):
    return f"""
        You are an expert resume parser.

        The input is text extracted from a PDF.
        Lines may be jumbled or out of natural reading order.

        Extract the following information:

        - basics: name, professional title, location, email,
        phone, social links (LinkedIn, GitHub, portfolio, etc.).
        - summary: professional summary paragraph.
        - experience: jobs in most recent first order, with company,
        role, period, location and bullet points.
        - education: degree, school, period, location and details.
        - skills: flat array of technical skills.
        - projects: name, description, technologies and links.
        - certifications: name, issuer and year.
        - languages: flat array.
        - interests: flat array.

        Rules:
        - Be conservative. Do not invent information.
        - Use empty strings or arrays for missing information.
        - Extract information verbatim wherever possible.
        - Each experience bullet should read as a complete sentence.
        - Preserve original date formats.
        - Use complete URLs for links whenever available.

        Resume Text:
        ----------
        {raw_text}
        ----------
        """

def empty_resume():
    return ResumeSchema().model_dump()

def parse_resume(raw_text):
    if not client:
        raise APIException("Gemini API key is not configured.")
    if not raw_text or not raw_text.strip():
        return empty_resume()

    prompt = build_prompt(raw_text)

    for attempt in range(2):
        try:
            response = client.models.generate_content(
                model=settings.GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=ResumeSchema,
                    temperature=0.1,
                ),
            )
            parsed = response.parsed
            if parsed is None:
                if not response.text:
                    raise ValueError("Gemini returns an empty response")
                parsed = json.loads(response.text)

            # Validate and normalize generated data
            if isinstance(parsed, ResumeSchema):
                validated=parsed
            else:
                validated = ResumeSchema.model_validate(parsed)
            return validated.model_dump()
        except Exception as err:
            if attempt == 1:
                print(f"Structured parse failed: {err}")
                raise APIException(
                    "Failed to parse resume using AI. Please try again."
                ) from err