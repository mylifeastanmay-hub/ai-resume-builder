def generate_suggestions(section_data, missing_keywords, metrics):
    suggestions = []

    if section_data["missing"]:
        suggestions.append(
            f"Add missing sections: {', '.join(section_data['missing'])}"
        )

    if missing_keywords:
        suggestions.append("Include missing job description keywords")

    if metrics["too_short"]:
        suggestions.append("Resume is too short, add more details")

    if metrics["too_long"]:
        suggestions.append("Resume is too long, keep it concise")

    return suggestions
