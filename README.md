# 📄 AI ATS Resume Builder & Fitment Analyzer

[![Streamlit](https://img.shields.io/badge/Streamlit-1.32-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)](https://streamlit.io/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![PyPDF](https://img.shields.io/badge/PyPDF-4.2-blue?style=for-the-badge)](https://pypdf.readthedocs.io/)
[![ReportLab](https://img.shields.io/badge/ReportLab-4.1-orange?style=for-the-badge)](https://www.reportlab.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

An enterprise-grade, privacy-first AI resume analyzer that evaluates resumes against modern ATS (Applicant Tracking System) rules. It generates ATS compatibility scores, section-by-section structural evaluations, missing keyword gap comparisons (Job Description vs Resume), intelligent feedback, and visual PDF reports.

---

## 🏗️ ATS Parsing & Scoring Pipeline

```mermaid
flowchart TD
    A[📄 Upload PDF Resume] --> B[PyPDF Local Text Extraction & Normalization]
    B --> C[Section Detection Engine: Summary, Skills, Exp, Edu]
    C --> D[Tokenization & Lemmatization]
    
    E[📋 Optional Job Description] --> F[Keyword Categorizer & Industry TF-IDF Filter]
    
    D & F --> G[Missing Keyword Gap Analysis Engine]
    D & F --> H[Multi-Factor ATS Scoring Matrix]
    
    G & H --> I[Smart Improvement Engine: Tailored Action Items]
    I --> J[ReportLab Dynamic PDF Report Generator]
    J --> K[📊 Downloadable ATS Report with Conic Score Ring]
```

---

## 📊 ATS Scoring Weight Breakdown

The engine implements a multi-parameter evaluation matrix calibrated against Tier-1 ATS algorithms (Workday, Greenhouse, Taleo):

| Evaluation Dimension | Weight | Target Criteria |
| :--- | :---: | :--- |
| **Keyword Density & Hard Skills** | **35%** | Direct JD keyword alignment, domain terminology, and skill matches. |
| **Section Architecture** | **25%** | Standard headers: Summary, Work Experience, Education, Projects, Skills. |
| **Action Verbs & Impact Metrics**| **20%** | Measurable metrics (e.g. percentages, scale, revenue) and strong verbs. |
| **Formatting & Length Compliance**| **20%** | Single/two-page density, font structure, and parsing readability. |

---

## 🚀 Key Features

- **Local & Private**: Resumes are processed in transient memory; 0 cloud storage, zero tracking.
- **Section Detection**: Automatic identification of standard resume sections with presence scoring.
- **Missing Keyword Highlighting**: Direct side-by-side gap analysis comparing candidate credentials with JD.
- **Dynamic Feedback**: Context-aware recommendations for increasing interview callback rates.
- **Visual PDF Generation**: One-click professional vector PDF audit report generation using ReportLab.
- **Theme Switching**: Dark / Light mode toggle with responsive glassmorphism UI.

---

## 📁 Project Structure

```text
ai-resume-builder/
│
├── app.py                         # Application entrypoint & page configuration
├── README.md                      # Project documentation
├── requirements.txt               # Dependencies
│
├── assets/
│   └── styles.css                 # Custom glassmorphism UI stylesheets
│
├── backend/
│   ├── ats_score.py               # ATS scoring weight calculation
│   ├── keyword_analysis.py        # Keyword extraction & set difference
│   ├── keyword_categorizer.py     # Hard vs soft skills categorizer
│   ├── pdf_report.py              # ReportLab dynamic PDF report generation
│   ├── report_builder.py          # Summary report assembler
│   ├── resume_metrics.py          # Length, word count & density checks
│   ├── resume_type.py             # Entry-level vs Senior format detection
│   ├── resume_validator.py        # Valid resume verification checks
│   ├── section_analysis.py        # Section boundary parser
│   ├── suggestions_engine.py      # Dynamic recommendations generator
│   └── text_utils.py              # PyPDF extraction & sanitization
│
├── ui/
│   ├── __init__.py
│   └── landing.py                 # Streamlit UI layouts & reactive components
│
└── venv/
```

---

## ⚙️ Installation & Local Setup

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

## 👤 Author

**Tanmay Atul Dhoot**  
- **Program:** B.Tech in Artificial Intelligence & Machine Learning (AIML)  
- **Institution:** SVKM's NMIMS Shirpur  
- **GitHub:** [@mylifeastanmay-hub](https://github.com/mylifeastanmay-hub)