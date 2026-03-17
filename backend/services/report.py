import pandas as pd
from fpdf import FPDF

# Report generation utilities
def generate_pdf_report(data: pd.DataFrame, filename: str = 'executive_report.pdf'):
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font('Arial', 'B', 16)
    pdf.cell(40, 10, 'Reporte Ejecutivo Hospitalario')
    pdf.ln(20)
    pdf.set_font('Arial', '', 12)
    pdf.cell(0, 10, f'Registros: {len(data)}', ln=True)
    pdf.cell(0, 10, f'Variables: {len(data.columns)}', ln=True)
    # Add more insights and charts here
    pdf.output(filename)
    return filename

def generate_excel_report(data: pd.DataFrame, filename: str = 'executive_report.xlsx'):
    data.to_excel(filename, index=False)
    return filename
