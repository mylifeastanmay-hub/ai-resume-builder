from http.server import BaseHTTPRequestHandler
import json
import re

MAX_PAYLOAD_BYTES = 2 * 1024 * 1024  # 2 MB limit

STOPWORDS = {
    "and", "or", "the", "a", "an", "to", "of", "in", "for", "on", "with",
    "is", "are", "as", "by", "at", "from", "this", "that", "will", "be",
    "you", "your", "we", "our", "they", "their", "it", "etc", "was", "were",
    "has", "have", "had", "been", "about", "into", "through", "during"
}

SECTIONS = {
    "summary": ["summary", "objective", "profile", "about me", "professional summary"],
    "skills": ["skills", "technical skills", "technologies", "core competencies", "competencies"],
    "experience": ["experience", "work experience", "employment", "professional experience", "work history"],
    "projects": ["projects", "academic projects", "key projects", "personal projects"],
    "education": ["education", "qualification", "academic background", "academics"],
}

SKILL_KEYWORDS = {
    "python", "java", "c#", "c++", "sql", "html", "css", "javascript", "typescript",
    "react", "angular", "vue", "django", "fastapi", "flask", "node", "nodejs",
    "machine learning", "deep learning", "nlp", "computer vision", "tensorflow", "pytorch",
    "pandas", "numpy", "scikit-learn", "data analysis", "tableau", "power bi"
}

TOOLS = {
    "git", "github", "gitlab", "docker", "kubernetes", "aws", "azure", "gcp",
    "linux", "bash", "jenkins", "jira", "postman", "mongodb", "postgresql", "redis"
}

SOFT_SKILLS = {
    "communication", "teamwork", "leadership", "collaboration", "problem solving",
    "adaptability", "critical thinking", "agile", "scrum", "time management"
}

ACTION_VERBS = {
    "developed", "implemented", "designed", "built", "engineered", "optimized",
    "spearheaded", "accelerated", "deployed", "automated", "created", "architected",
    "orchestrated", "transformed", "managed", "led", "boosted", "reduced"
}


def clean_text(text: str) -> str:
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def tokenize(text: str):
    text = text.lower()
    words = re.findall(r"[a-zA-Z\+\#]{2,}", text)
    return [w for w in words if w not in STOPWORDS]


def analyze_sections(text: str):
    text_lower = text.lower()
    found, missing = [], []
    for section, keywords in SECTIONS.items():
        if any(re.search(rf"\b{re.escape(k)}\b", text_lower) for k in keywords):
            found.append(section)
        else:
            missing.append(section)
    return {"found": found, "missing": missing}


def analyze_resume_length(text: str):
    words = len(text.split())
    return {
        "word_count": words,
        "too_short": words < 300,
        "too_long": words > 900,
        "pages_estimate": max(1, round(words / 450))
    }


def categorize_keywords(keywords):
    return {
        "skills": sorted(k for k in keywords if k in SKILL_KEYWORDS),
        "tools": sorted(k for k in keywords if k in TOOLS),
        "soft_skills": sorted(k for k in keywords if k in SOFT_SKILLS),
        "action_verbs": sorted(k for k in keywords if k in ACTION_VERBS),
    }


def calculate_multi_factor_ats(resume_text: str, jd_text: str):
    clean_resume = clean_text(resume_text)
    resume_tokens = set(tokenize(clean_resume))
    jd_tokens = set(tokenize(clean_text(jd_text))) if jd_text.strip() else set()

    # 1. Keyword density / Hard skills (35%)
    if jd_tokens:
        matched = resume_tokens & jd_tokens
        missing = sorted(jd_tokens - resume_tokens)
        kw_ratio = len(matched) / max(len(jd_tokens), 1)
        score_kw = min(100, int(kw_ratio * 100))
    else:
        matched = resume_tokens & (SKILL_KEYWORDS | TOOLS)
        missing = []
        score_kw = min(100, int(len(matched) / 15 * 100))

    # 2. Section architecture (25%)
    sec_data = analyze_sections(clean_resume)
    score_sec = int((len(sec_data["found"]) / len(SECTIONS)) * 100)

    # 3. Action verbs & quantifiable metrics (20%)
    action_matches = [w for w in resume_tokens if w in ACTION_VERBS]
    numbers = re.findall(r"\b\d+[%kKmMbB]?\b", clean_resume)
    act_ratio = min(1.0, len(action_matches) / 8.0)
    num_ratio = min(1.0, len(numbers) / 5.0)
    score_act = int((act_ratio * 0.5 + num_ratio * 0.5) * 100)

    # 4. Formatting and Length compliance (20%)
    length_metrics = analyze_resume_length(clean_resume)
    words = length_metrics["word_count"]
    if 400 <= words <= 900:
        score_fmt = 100
    elif 250 <= words < 400:
        score_fmt = 75
    elif 900 < words <= 1400:
        score_fmt = 80
    else:
        score_fmt = 50

    # Composite ATS score
    composite_score = int(
        (0.35 * score_kw) +
        (0.25 * score_sec) +
        (0.20 * score_act) +
        (0.20 * score_fmt)
    )
    composite_score = max(15, min(composite_score, 98))

    # Suggestions
    suggestions = []
    if sec_data["missing"]:
        suggestions.append(f"Add missing core sections: {', '.join(s.title() for s in sec_data['missing'])}.")
    if missing:
        missing_preview = ', '.join(missing[:8])
        suggestions.append(f"Incorporate missing job description keywords: {missing_preview}.")
    if length_metrics["too_short"]:
        suggestions.append("Resume word count is low (<300 words). Expand bullet points with quantified achievements.")
    if length_metrics["too_long"]:
        suggestions.append("Resume exceeds 900 words. Condense older experiences to maintain single/two-page standard.")
    if len(action_matches) < 5:
        suggestions.append("Include strong action verbs (e.g. Developed, Spearheaded, Optimized, Orchestrated).")
    if len(numbers) < 3:
        suggestions.append("Add measurable impact metrics (% improvements, revenue scale, latency reductions).")

    return {
        "ats_score": composite_score,
        "breakdown": {
            "keyword_density": score_kw,
            "section_architecture": score_sec,
            "action_verbs_impact": score_act,
            "formatting_length": score_fmt
        },
        "sections": sec_data,
        "metrics": {
            "word_count": words,
            "action_verbs_count": len(action_matches),
            "quantifiable_metrics_count": len(numbers),
            "estimated_pages": length_metrics["pages_estimate"]
        },
        "missing_keywords": missing[:20],
        "categorized_missing": categorize_keywords(missing),
        "suggestions": suggestions
    }


class handler(BaseHTTPRequestHandler):
    def _send_cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def _send_json(self, status_code: int, body: dict):
        payload = json.dumps(body).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self._send_cors()
        self.end_headers()
        self.wfile.write(payload)

    def do_OPTIONS(self):
        self.send_response(200)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        self._send_json(200, {
            "status": "online",
            "service": "AI ATS Resume Builder & Fitment Analyzer API",
            "version": "2.1.0",
            "author": "Tanmay Atul Dhoot"
        })

    def do_POST(self):
        try:
            raw_length = self.headers.get("Content-Length", "0")
            try:
                content_length = int(raw_length)
            except (TypeError, ValueError):
                self._send_json(400, {"error": "Invalid Content-Length header"})
                return

            if content_length < 0:
                self._send_json(400, {"error": "Content-Length cannot be negative"})
                return

            if content_length > MAX_PAYLOAD_BYTES:
                self._send_json(413, {"error": "Payload exceeds maximum allowed size (2 MB)"})
                return

            raw_bytes = self.rfile.read(content_length) if content_length > 0 else b""
            try:
                post_data = raw_bytes.decode("utf-8")
            except UnicodeDecodeError:
                self._send_json(400, {"error": "Request body must be valid UTF-8"})
                return

            try:
                payload = json.loads(post_data) if post_data else {}
            except json.JSONDecodeError:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return

            if not isinstance(payload, dict):
                self._send_json(400, {"error": "JSON payload must be an object"})
                return

            resume_text = payload.get("resume_text", "")
            jd_text = payload.get("jd_text", "")

            if not isinstance(resume_text, str) or not isinstance(jd_text, str):
                self._send_json(400, {"error": "resume_text and jd_text must be strings"})
                return

            if not resume_text.strip():
                self._send_json(400, {"error": "resume_text is required"})
                return

            result = calculate_multi_factor_ats(resume_text, jd_text)
            self._send_json(200, result)
        except Exception as e:
            self._send_json(500, {"error": "Internal server error", "detail": str(e)})
