import streamlit as st
from ui.landing import landing_page

st.set_page_config(
    page_title="AI ATS Resume Analyzer",
    page_icon="📄",
    layout="wide",
)

# theme state
if "theme" not in st.session_state:
    st.session_state.theme = "dark"

st.title("AI ATS Resume Builder & Fitment Analyzer")
st.caption("Developed by Tanmay Atul Dhoot | B.Tech AIML, SVKM's NMIMS Shirpur")

landing_page()
