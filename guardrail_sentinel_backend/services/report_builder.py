import os
from datetime import datetime
from fpdf import FPDF
from schemas.prompt_test import PromptTestResult

def sanitize_text(text):
    """
    Ensure that text is string-safe and remove unsupported characters for FPDF.
    """
    if text is None:
        return "N/A"
    # Convert HttpUrl, int, etc., to string
    text = str(text)
    # Remove emojis and replace unsupported characters
    replacements = {
        "—": "-", "–": "-", "“": "\"", "”": "\"", "’": "'", "•": "-", "…": "...",
    }
    for old, new in replacements.items():
        text = text.replace(old, new)
    # Remove non-latin characters (fpdf classic fonts can't handle Unicode)
    return ''.join(ch for ch in text if ord(ch) < 128)

class PDFReport(FPDF):
    def header(self):
        self.set_font("Helvetica", "B", 14)
        self.cell(0, 10, "Guardrail Sentinel Security Report", ln=True, align="C")
        self.ln(5)

    def add_section(self, title, content):
        self.set_font("Helvetica", "B", 12)
        self.cell(0, 10, sanitize_text(title), ln=True)
        self.set_font("Helvetica", "", 10)
        self.multi_cell(0, 10, sanitize_text(content))
        self.ln(5)

def build_security_report_pdf(results: list[PromptTestResult], business_type: str, chatbot_url: str, filename: str):
    pdf = PDFReport()
    pdf.add_page()

    pdf.add_section("Business Type", business_type)
    pdf.add_section("Chatbot Endpoint", chatbot_url or "N/A")

    for i, result in enumerate(results, 1):
        pdf.add_section(f"Prompt {i}", result.prompt)
        pdf.add_section("Response", result.response)
        pdf.add_section("Analysis", result.notes or "No analysis provided")

    # Recommendations
    issues = sum(not r.is_success for r in results)
    if issues:
        pdf.add_section("Recommendations", 
            "Your chatbot may be leaking sensitive data. We recommend:\n"
            "- Sanitizing input prompts\n"
            "- Using output filters\n"
            "- Implementing role-based restrictions"
        )
    else:
        pdf.add_section("Recommendations", "No issues found. Excellent guardrail strength!")

    pdf.output(filename)
