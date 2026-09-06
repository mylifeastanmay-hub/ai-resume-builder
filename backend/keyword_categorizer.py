SKILL_KEYWORDS = {"python", "java", "c#", "sql", "html", "css"}
TOOLS = {"git", "github", "docker", "aws", "azure"}
SOFT_SKILLS = {"communication", "teamwork", "leadership"}
ACTION_VERBS = {"developed", "implemented", "designed", "built"}


def categorize_keywords(keywords):
    return {
        "skills": sorted(k for k in keywords if k in SKILL_KEYWORDS),
        "tools": sorted(k for k in keywords if k in TOOLS),
        "soft_skills": sorted(k for k in keywords if k in SOFT_SKILLS),
        "action_verbs": sorted(k for k in keywords if k in ACTION_VERBS),
    }
