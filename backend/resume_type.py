def detect_resume_type(resume_text: str):
    text = resume_text.lower()

    if "experience" not in text and "intern" in text:
        return "Fresher"
    if "experience" in text:
        return "Experienced"
    return "Student"
