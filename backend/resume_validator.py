def is_likely_resume(text: str) -> bool:
    """
    Soft resume validator (real-world friendly)
    """

    if not text or len(text.split()) < 80:
        return False

    text = text.lower()

    score = 0

    # 🔹 Common resume signals
    resume_keywords = [
        "education",
        "experience",
        "project",
        "skills",
        "certification",
        "internship",
        "developer",
        "university",
        "college",
        "cgpa",
        "bachelor",
        "github",
        "linkedin",
    ]

    for kw in resume_keywords:
        if kw in text:
            score += 1

    # 🔹 Contact info signals
    if "@" in text:
        score += 2
    if "http" in text or "linkedin" in text or "github" in text:
        score += 1

    # 🔹 Bullet / structure signal
    if "•" in text or "-" in text:
        score += 1

    # ✅ Threshold (tuned for real resumes)
    return score >= 4
