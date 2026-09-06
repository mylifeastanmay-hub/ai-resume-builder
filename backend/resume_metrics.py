def analyze_resume_length(resume_text: str):
    words = len(resume_text.split())

    return {
        "word_count": words,
        "too_short": words < 300,
        "too_long": words > 900,
    }
