import re
import pdfplumber


def extract_text_from_pdf(uploaded_file):
    """
    Streamlit uploaded PDF -> plain text
    """
    text = ""

    with pdfplumber.open(uploaded_file) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"

    return text.strip()


def clean_text(text: str):
    """
    ATS friendly cleaning
    """
    text = text.lower()

    # remove emails, phone numbers
    text = re.sub(r"\S+@\S+", " ", text)
    text = re.sub(r"\+?\d[\d\s\-]{8,}\d", " ", text)

    # remove special chars (keep words)
    text = re.sub(r"[^a-z\s]", " ", text)

    # remove extra spaces
    text = re.sub(r"\s+", " ", text).strip()

    return text
