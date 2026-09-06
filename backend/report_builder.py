def build_report(score, sections, missing_keywords, suggestions):
    report = f"""
ATS SCORE: {score}%

Missing Sections:
{', '.join(sections['missing']) or 'None'}

Missing Keywords:
{', '.join(missing_keywords) or 'None'}

Suggestions:
"""
    for s in suggestions:
        report += f"- {s}\n"

    return report.strip()
