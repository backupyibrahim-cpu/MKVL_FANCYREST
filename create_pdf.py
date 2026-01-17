from fpdf import FPDF
import json
import os

pdf = FPDF()
pdf.set_auto_page_break(auto=True, margin=15)
pdf.set_font("Arial", size=12)

files = ["metadata.json", "package.json", "tsconfig.json"]

for filename in files:
    if os.path.exists(filename):
        pdf.add_page()
        pdf.set_font("Arial", style="B", size=16)
        pdf.cell(200, 10, txt=filename, ln=True, align='L')
        pdf.ln(10)
        
        pdf.set_font("Courier", size=10)
        try:
            with open(filename, "r") as f:
                content = f.read()
                # Indent json for better readability
                try:
                    parsed = json.loads(content)
                    content = json.dumps(parsed, indent=4)
                except:
                    pass # Keep original if not valid json or other issue
                
                pdf.multi_cell(0, 5, content)
        except Exception as e:
            pdf.multi_cell(0, 5, f"Error reading file: {e}")
    else:
        print(f"Warning: {filename} not found.")

pdf.output("json_files.pdf")
print("PDF generated: json_files.pdf")
