SECTIONS = {
    "summary": ["summary", "objective", "profile"],
    "skills": ["skills", "technical skills", "technologies"],
    "experience": ["experience", "work experience", "employment"],
    "projects": ["projects", "academic projects"],
    "education": ["education", "qualification"],
}


def analyze_sections(resume_text: str):
    text = resume_text.lower()
    found, missing = [], []

    for section, keywords in SECTIONS.items():
        if any(k in text for k in keywords):
            found.append(section)
        else:
            missing.append(section)

    return {"found": found, "missing": missing}
