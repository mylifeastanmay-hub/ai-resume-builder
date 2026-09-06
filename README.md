# 📄 AI ATS Resume Builder & Fitment Analyzer

An AI-powered Streamlit application that evaluates resumes against modern ATS (Applicant Tracking System) rules. It provides an ATS compatibility score, comprehensive section analysis, missing keyword identification (comparing Job Description vs Resume), actionable suggestions, and downloadable PDF reports with visual scoring.

---

## 🚀 Features

- Upload PDF resume (up to 10 MB)
- ATS compatibility scoring
- Resume section detection (Summary, Skills, Experience, Projects, Education)
- Missing keyword analysis (JD vs Resume)
- Smart resume improvement suggestions
- Animated ATS score visualization
- Downloadable ATS PDF report with score ring
- Dark / Light mode UI
- Local processing (no resume data stored)

---

## 🛠️ Tech Stack

- Frontend & UI: Streamlit
- Backend Logic: Python
- PDF Text Extraction: PyPDF
- PDF Report Generation: ReportLab
- Text Analysis: Regex + NLP
- Scoring Logic: Custom ATS algorithms

---

## 📁 Project Structure

```text
ai-resume-builder/
│
├── app.py
├── README.md
├── requirements.txt
│
├── assets/
│   └── styles.css
│
├── backend/
│   ├── ats_score.py
│   ├── keyword_analysis.py
│   ├── keyword_categorizer.py
│   ├── pdf_report.py
│   ├── report_builder.py
│   ├── resume_metrics.py
│   ├── resume_type.py
│   ├── resume_validator.py
│   ├── section_analysis.py
│   ├── suggestions_engine.py
│   └── text_utils.py
│
├── ui/
│   ├── __init__.py
│   └── landing.py
│
└── venv/
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/mylifeastanmay-hub/ai-resume-builder.git
cd ai-resume-builder
```

### 2. Create Virtual Environment

```bash
python -m venv venv
```

**Windows:**
```powershell
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run App

```bash
streamlit run app.py
```

---

## 📖 How to Use

1. Upload PDF resume
2. (Optional) Paste Job Description
3. Click “Analyze Resume”
4. View ATS score, sections, keywords & suggestions
5. Download ATS PDF report

---

## 🔐 Privacy

- Resume processed locally
- No data stored or uploaded

---

## 🎓 Use Cases

- AI & Python projects
- Resume optimization & fitment evaluation
- GitHub portfolio projects

---

## 👤 Author

**Tanmay Atul Dhoot**  
- **Program:** B.Tech in Artificial Intelligence & Machine Learning (AIML)  
- **Institution:** SVKM's NMIMS Shirpur
