import re

STOPWORDS = {
    "and",
    "or",
    "the",
    "a",
    "an",
    "to",
    "of",
    "in",
    "for",
    "on",
    "with",
    "is",
    "are",
    "as",
    "by",
    "at",
    "from",
    "this",
    "that",
    "will",
    "be",
    "you",
    "your",
    "we",
    "our",
    "they",
    "their",
    "it",
    "etc",
}


def tokenize(text: str):
    text = text.lower()
    words = re.findall(r"[a-zA-Z]{2,}", text)
    return [w for w in words if w not in STOPWORDS]


def get_missing_keywords(resume_text: str, jd_text: str, limit: int = 12):
    if not jd_text.strip():
        return []

    resume_tokens = set(tokenize(resume_text))
    jd_tokens = set(tokenize(jd_text))

    missing = jd_tokens - resume_tokens

    # sorted for stable output
    missing_keywords = sorted(missing)

    return missing_keywords[:limit]
