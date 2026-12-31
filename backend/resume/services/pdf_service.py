from pypdf import PdfReader
from rest_framework.exceptions import ValidationError

def extract_text(uploaded_file):
    try:
        reader = PdfReader(uploaded_file)
        text = "\n".join(
            page.extract_text() or "" for page in reader.pages
        ).strip()

        if not text or len(text)<50:
            raise ValidationError("Could not extract readable text - is this a scanned/image-only PDF?")
        meta = len(reader.pages)
        return text,meta
    except ValidationError:
        raise
    except Exception as err:
        raise ValidationError("Failed to parse PDF: "+str(err))