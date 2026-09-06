import math


def normalize_words(text: str) -> set:
    stop_words = {
        "and",
        "or",
        "the",
        "a",
        "an",
        "to",
        "of",
        "for",
        "in",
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
    }

    words = {w.lower().strip(".,:;()[]") for w in text.split() if len(w) > 2}

    return words - stop_words


def calculate_ats_score(resume_text: str, jd_text: str) -> int:
    """
    ATS scoring logic (v2 - smarter & forgiving)
    """

    resume_words = normalize_words(resume_text)

    # 🔹 JD not provided → resume-only scoring
    if not jd_text.strip():
        length_score = min(len(resume_words) / 900 * 40, 40)
        return int(50 + length_score)

    jd_words = normalize_words(jd_text)

    if not jd_words:
        return 50

    matched = resume_words & jd_words
    match_ratio = len(matched) / len(jd_words)

    # 🔸 Components
    keyword_score = match_ratio * 60  # relevance
    richness_score = min(len(resume_words) / 1000 * 25, 25)
    base_score = 10  # forgiveness buffer

    final_score = int(keyword_score + richness_score + base_score)

    return max(15, min(final_score, 99))
