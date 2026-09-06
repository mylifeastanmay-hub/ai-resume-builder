import time
import streamlit as st
from pathlib import Path
import streamlit.components.v1 as components
from textwrap import dedent
from backend.text_utils import extract_text_from_pdf, clean_text
from backend.ats_score import calculate_ats_score
from backend.resume_validator import is_likely_resume
from backend.keyword_analysis import get_missing_keywords
from backend.section_analysis import analyze_sections
from backend.resume_metrics import analyze_resume_length
from backend.suggestions_engine import generate_suggestions
from backend.resume_type import detect_resume_type
from backend.pdf_report import generate_resume_pdf

# -------------------------------
# SESSION STATE INITIALIZATION
# -------------------------------
defaults = {
    "resume_type": None,
    "sections": [],
    "metrics": {},
    "suggestions": [],
    "missing_keywords": [],
    "ats_score": None,
}

for key, value in defaults.items():
    if key not in st.session_state:
        st.session_state[key] = value


# if "theme" not in st.session_state:
#     st.session_state.theme = "dark"
if "theme" not in st.session_state:
    st.session_state.theme = "dark"

if "analyzed" not in st.session_state:
    st.session_state.analyzed = False


def load_css():
    css_path = Path("assets/styles.css")
    if css_path.exists():
        st.markdown(
            f"<style>{css_path.read_text()}</style>",
            unsafe_allow_html=True,
        )
    else:
        st.error("❌ styles.css not found in assets/")

    # st.markdown(f"<style>{css_path}</style>", unsafe_allow_html=True)


def apply_theme():
    if st.session_state.theme == "dark":
        theme_css = """
        body, .stApp {
          --bg-main: radial-gradient(circle at top, #0f172a, #020617);
          --text-main: #e5e7eb;
          --card-bg: #020617;
          --muted-text: #94a3b8;
          --border-soft: rgba(148, 163, 184, 0.15);
        }
        """
    else:
        theme_css = """
        body, .stApp {
          --bg-main: #f8fafc;
          --text-main: #020617;
          --card-bg: #ffffff;
          --muted-text: #475569;
          --border-soft: rgba(2, 6, 23, 0.12);
        }
        """

    st.markdown(
        f"""
        <style>
        {theme_css}

        html, body, .stApp {{
          background: var(--bg-main) !important;
          color: var(--text-main) !important;
          transition: background 0.35s ease, color 0.35s ease;
        }}

        input, textarea, button {{
          background-color: var(--card-bg) !important;
          color: var(--text-main) !important;
        }}

        [data-testid="stFileUploader"] {{
          background: var(--card-bg) !important;
          color: var(--text-main) !important;
        }}
        </style>
        """,
        unsafe_allow_html=True,
    )


def get_theme_vars():
    if st.session_state.theme == "dark":
        return {
            "bg": "#020617",
            "card": "#020617",
            "text": "#e5e7eb",
            "muted": "#94a3b8",
        }
    else:
        return {
            "bg": "#f8fafc",
            "card": "#ffffff",
            "text": "#020617",
            "muted": "#475569",
        }


def hero_typing_card():
    theme = get_theme_vars()

    components.html(
        f"""
        <style>
          body {{
            margin: 0;
            background: transparent;
            font-family: Inter, sans-serif;
          }}

          .hero-card {{
            max-width: 1100px;
            margin: 50px auto;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            background: linear-gradient(
              145deg,
              {theme["card"]}ee,
              {theme["bg"]}ee
            );
            box-shadow: 
                0 0 30px rgba(99,102,241,0.15);
          }}

          .badge {{
            background: {theme["card"]};
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 13px;
            color: {theme["muted"]};
            display: inline-block;
            margin-bottom: 14px;
          }}

          h1 {{
            margin: 0;
            line-height: 1.15;
          }}

          .typing-text {{
            font-size: clamp(2.8rem, 5vw, 4rem);
            font-weight: 800;
            background: linear-gradient(90deg,#38bdf8,#a78bfa,#f472b6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            white-space: nowrap;
          }}

          /* ✅ REAL CURSOR (NO ::after, NO BUG) */
          .cursor {{
            font-size: clamp(2.8rem, 5vw, 4rem);
            font-weight: 800;
            margin-left: 6px;
            background: linear-gradient(90deg,#38bdf8,#a78bfa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: blink 1s steps(2) infinite;
          }}

          p {{
            margin-top: 14px;
            font-size: 15px;
            color: {theme["muted"]};
          }}

          @keyframes blink {{
            0%,50%,100% {{ opacity: 1; }}
            25%,75% {{ opacity: 0; }}
          }}
        </style>

        <div class="hero-card">
            <div class="badge">✨ AI-Powered Resume Analysis</div>

            <h1>
            <span id="typing" class="typing-text"></span>
            <span class="cursor">|</span>
            </h1>

            <p>
            Upload your resume, get ATS score, keyword gaps & AI insights instantly.
            </p>
        </div>

        <script>
          const texts = [
            "Optimize Your Resume",
            "Land Your Dream Job",
            "Beat the ATS",
            "Get More Interview Calls"
          ];

          let i = 0, j = 0, deleting = false;
          const el = document.getElementById("typing");

          function type() {{
            const text = texts[i];

            if (!deleting) {{
              el.textContent = text.slice(0, ++j);
              if (j === text.length) {{
                deleting = true;
                setTimeout(type, 1500);
                return;
              }}
            }} else {{
              el.textContent = text.slice(0, --j);
              if (j === 0) {{
                deleting = false;
                i = (i + 1) % texts.length;
              }}
            }}
            setTimeout(type, deleting ? 45 : 90);
          }}

          type();
        </script>
        """,
        height=330,
    )


def get_score_feedback(score: int):
    if score < 40:
        return {
            "label": "Poor",
            "message": "Needs major improvements to pass ATS",
            "color": "#ef4444",
        }
    elif score < 70:
        return {
            "label": "Good",
            "message": "Decent score, but needs optimization",
            "color": "#facc15",
        }
    elif score < 85:
        return {
            "label": "Very Good",
            "message": "Almost interview-ready resume",
            "color": "#38bdf8",
        }
    else:
        return {
            "label": "Excellent",
            "message": "Strong ATS-optimized resume 🚀",
            "color": "#22c55e",
        }


def render_score_card(score: int):
    score_placeholder = st.empty()
    feedback = get_score_feedback(score)

    for i in range(score + 1):
        current_feedback = get_score_feedback(i)

        score_placeholder.markdown(
            f"""
            <div class="card score-card">
              <h3>ATS Compatibility Score</h3>

              <!-- BADGE -->
              <div style="
                display:inline-block;
                padding:6px 14px;
                border-radius:999px;
                font-size:13px;
                font-weight:600;
                margin-bottom:10px;
                background:{current_feedback["color"]}20;
                color:{current_feedback["color"]};
              ">
                {current_feedback["label"]}
              </div>

              <!-- SCORE RING -->
              <div class="score-circle"
                   style="background: conic-gradient(
                     {current_feedback["color"]} {i}%,
                     rgba(148,163,184,0.2) 0
                   );">
                <span>{i}%</span>
              </div>

              <!-- MESSAGE -->
              <p class="score-text">
                {current_feedback["message"]}
              </p>
            </div>
            """,
            unsafe_allow_html=True,
        )

        time.sleep(0.015)


def get_file_size_mb(uploaded_file) -> float:
    return len(uploaded_file.getbuffer()) / (1024 * 1024)


def landing_page():
    if "theme" not in st.session_state:
        st.session_state.theme = "dark"

    load_css()

    col_logo, col_nav, col_toggle = st.columns([3, 6, 2])

    with col_logo:
        st.markdown("✨ **AI ATS Resume Analyzer**")

    # with col_nav:
    #     st.markdown(
    #         """
    #     <div class="nav-links">
    #         <span>ATS Analyzer</span>
    #         <span>How it Works</span>
    #         <span>FAQ</span>
    #     </div>
    #     """,
    #         unsafe_allow_html=True,
    #     )
    with col_nav:
        st.markdown(
            """
            <style>
            .nav-links {
                display: flex;
                justify-content: center;
                gap: 28px;
            }
            .nav-links a {
                text-decoration: none;
                font-weight: 500;
                color: #c7d2fe;
                cursor: pointer;
            }
            .nav-links a:hover {
                text-decoration: underline;
                color: #ffffff;
            }
            </style>

            <div class="nav-links">
                <a href="#ats-analyzer">ATS Analyzer</a>
                <a href="#how-it-works">How it Works</a>
                <a href="#faq">FAQ</a>
            </div>
            """,
            unsafe_allow_html=True,
        )

    # with col_toggle:
    #     light = st.toggle("🌗 Light Mode", value=(st.session_state.theme == "light"))

    with col_toggle:
        st.toggle(
            "🌗 Light Mode",
            key="theme_toggle",
            value=(st.session_state.theme == "light"),
        )

    st.session_state.theme = "light" if st.session_state.theme_toggle else "dark"

    apply_theme()

    # ================= HERO =================
    hero_typing_card()

    # ---------------- NAVBAR ----------------
    # st.markdown(
    #     """
    #     <div class="navbar">
    #         <div class="logo">✨ CareerCortex</div>
    #         <div class="nav-links">
    #             <span>ATS Analyzer</span>
    #             <span>How it Works</span>
    #             <span>FAQ</span>
    #         </div>
    #     </div>
    #     """,
    #     unsafe_allow_html=True,
    # )

    # ---------------- UPLOAD ----------------
    st.markdown('<div id="ats-analyzer"></div>', unsafe_allow_html=True)
    st.markdown(
        """
    <div class="card">
        <h3>📄 Upload & Analyze</h3>
    </div>
    """,
        unsafe_allow_html=True,
    )

    theme = get_theme_vars()
    st.markdown(
        f"<p style='font-size:13px;color:{theme['muted']};'>"
        "📄 Only PDF resumes • Max size <b>10 MB</b>"
        "</p>",
        unsafe_allow_html=True,
    )

    resume_file = st.file_uploader(
        "Upload Resume (PDF)", type=["pdf"], key="resume_upload"
    )

    st.text_area(
        "Job Description (Optional)",
        height=120,
        key="job_desc",
        placeholder="Paste or type the job description here (skills, role, requirements…) 👇",
    )

    if st.button("✨ Analyze Resume"):
        st.session_state.analyzed = False
        st.session_state.ats_score = None

        if resume_file is None:
            st.warning("⚠️ Please upload a resume PDF first.")
            st.stop()

        file_size_mb = get_file_size_mb(resume_file)

        if file_size_mb > 10:
            st.error(
                f"❌ File too large ({file_size_mb:.1f} MB).\n\n"
                "Please upload a resume under **10 MB**."
            )
            st.stop()

        with st.spinner("🔍 Analyzing resume..."):
            try:
                raw_resume_text = extract_text_from_pdf(resume_file)

                if not raw_resume_text.strip():
                    st.error("❌ Could not extract text from this PDF.")
                    st.stop()

                cleaned_resume_text = clean_text(raw_resume_text)

                if not is_likely_resume(cleaned_resume_text):
                    st.error("❌ This PDF does not appear to be a resume or CV.")
                    st.stop()

                cleaned_jd_text = clean_text(st.session_state.get("job_desc", ""))
                st.session_state.jd_text = cleaned_jd_text

                score = calculate_ats_score(cleaned_resume_text, cleaned_jd_text)

                st.session_state.resume_text = cleaned_resume_text
                st.session_state.jd_text = cleaned_jd_text
                st.session_state.ats_score = score
                st.session_state.analyzed = True

                missing_keywords = get_missing_keywords(
                    cleaned_resume_text, cleaned_jd_text
                )

                st.session_state.missing_keywords = missing_keywords

                time.sleep(0.5)

                # ===============================
                # EXTRA RESUME ANALYSIS (BACKEND)
                # ===============================

                sections_result = analyze_sections(cleaned_resume_text)

                sections_found = sections_result["found"]
                sections_missing = sections_result["missing"]

                metrics = analyze_resume_length(cleaned_resume_text)

                suggestions = generate_suggestions(
                    sections_result, missing_keywords, metrics  # ✅ FULL DICT
                )

                resume_type = detect_resume_type(cleaned_resume_text)

                st.session_state.sections_found = sections_found
                st.session_state.sections_missing = sections_missing
                st.session_state.metrics = metrics
                st.session_state.suggestions = suggestions
                st.session_state.resume_type = resume_type

            except Exception:
                st.error("❌ Failed to analyze this PDF. Please try another file.")
                st.stop()

    # ---------------- SCORE ----------------
    # if st.session_state.get("analyzed"):
    #     render_score_card(st.session_state.ats_score)
    # ---------------- SCORE ----------------
    if (
        st.session_state.get("analyzed")
        and st.session_state.get("ats_score") is not None
    ):
        render_score_card(st.session_state.ats_score)

    # ===============================
    # DOWNLOAD REPORT
    # ===============================

    # if st.session_state.get("analyzed") and "resume_type" in st.session_state:
    #     report_text = f"""Resume Type: {st.session_state.resume_type}
    # ATS Score: {st.session_state.ats_score}

    # Sections Found:
    # {', '.join(st.session_state.sections)}

    # Missing Keywords:
    # {', '.join(st.session_state.missing_keywords)}

    # Suggestions:
    # {chr(10).join('- ' + s for s in st.session_state.suggestions)}
    # """

    #     st.download_button(
    #         "📥 Download Report",
    #         report_text,
    #         file_name="ResumeIQ_Report.txt",
    #     )

    if st.session_state.get("analyzed") and st.session_state.resume_type is not None:
        pdf_buffer = generate_resume_pdf(
            score=st.session_state.ats_score,
            resume_type=st.session_state.resume_type,
            sections=st.session_state.sections_found,
            missing_keywords=st.session_state.missing_keywords,
            suggestions=st.session_state.suggestions,
        )

        st.download_button(
            "📥 Download ATS Report (PDF)",
            data=pdf_buffer,
            file_name="ATS_Resume_Report.pdf",
            mime="application/pdf",
        )

    # with st.expander("🔍 Debug: Extracted Resume Text"):
    #     st.write(st.session_state.resume_text[:1500])

    # ---------------- INSIGHTS CARDS ----------------
    c1, c2, c3, c4 = st.columns(4)

    with c1:
        st.markdown(
            """
            <div class="info-card success">
                <h4>✅ Strengths</h4>
                <ul>
                    <li>Strong learning mindset</li>
                    <li>AI interest</li>
                </ul>
            </div>
            """,
            unsafe_allow_html=True,
        )

    with c2:
        st.markdown(
            """
            <div class="info-card warning">
                <h4>⚠️ Areas to Improve</h4>
                <ul>
                    <li>Quantify results</li>
                    <li>Better structure</li>
                </ul>
            </div>
            """,
            unsafe_allow_html=True,
        )

    # with c3:
    #     st.markdown(
    #         """
    #         <div class="info-card danger">
    #             <h4>❌ Missing Keywords</h4>
    #             <ul>
    #                 <li>Cloud Computing</li>
    #                 <li>DSA</li>
    #             </ul>
    #         </div>
    #         """,
    #         unsafe_allow_html=True,
    #     )
    with c3:
        missing = st.session_state.get("missing_keywords", [])
        jd_text = st.session_state.get("jd_text", "")

        if not jd_text.strip():
            content = "<li>Add Job Description to see missing keywords</li>"
        elif missing:
            content = "".join(f"<li>{kw}</li>" for kw in missing)
        else:
            content = "<li>No major keywords missing 🎉</li>"

        st.markdown(
            f"""
            <div class="info-card danger">
                <h4>❌ Missing Keywords</h4>
                <ul>
                    {content}
                </ul>
            </div>
            """,
            unsafe_allow_html=True,
        )

    with c4:
        st.markdown(
            """
            <div class="info-card info">
                <h4>💡 Suggestions</h4>
                <ul>
                    <li>Add certifications</li>
                    <li>Align resume with JD</li>
                </ul>
            </div>
            """,
            unsafe_allow_html=True,
        )

    # ---------------- HOW IT WORKS ----------------
    st.markdown('<div id="how-it-works"></div>', unsafe_allow_html=True)

    st.markdown(
        '<div class="card">'
        "<h2>How It Works</h2>"
        '<div class="steps">'
        '<div class="step-card">'
        '<div class="step-number">01</div>'
        '<div class="step-icon">📤</div>'
        '<div class="step-text">Upload Resume</div>'
        '<div class="step-desc">Upload your PDF resume</div>'
        "</div>"
        '<div class="step-card">'
        '<div class="step-number">02</div>'
        '<div class="step-icon">🤖</div>'
        '<div class="step-text">AI Scan</div>'
        '<div class="step-desc">AI analyzes ATS compatibility</div>'
        "</div>"
        '<div class="step-card">'
        '<div class="step-number">03</div>'
        '<div class="step-icon">📊</div>'
        '<div class="step-text">ATS Score</div>'
        '<div class="step-desc">Get detailed ATS score</div>'
        "</div>"
        '<div class="step-card">'
        '<div class="step-number">04</div>'
        '<div class="step-icon">🚀</div>'
        '<div class="step-text">Improve & Apply</div>'
        '<div class="step-desc">Fix gaps & apply confidently</div>'
        "</div>"
        "</div></div>",
        unsafe_allow_html=True,
    )

    # ---------------- FAQ ----------------
    st.markdown('<div id="faq"></div>', unsafe_allow_html=True)

    st.markdown(
        """
        <div class="card">
            <h2>Frequently Asked Questions</h2>
        </div>
        """,
        unsafe_allow_html=True,
    )

    with st.expander("How does the AI resume analyzer work?"):
        st.write(
            "It mimics ATS systems by scanning keywords, structure and formatting."
        )

    with st.expander("Is my resume data secure?"):
        st.write("Yes. Files are processed locally and never stored.")

    with st.expander("What formats are supported?"):
        st.write("Only PDF resumes up to 10MB.")

    with st.expander("Do I need an account?"):
        st.write("No signup required.")

    # ================= FOOTER =================
    st.markdown(
        """
        <div class="footer">
            © 2026 AI ATS Resume Analyzer · Developed by Tanmay Atul Dhoot 🚀
        </div>
        """,
        unsafe_allow_html=True,
    )
