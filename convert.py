import fitz
import glob
import os
import shutil

os.makedirs('public/certificates', exist_ok=True)

if os.path.exists('srdt.jpg'):
    shutil.copy('srdt.jpg', 'public/certificates/srdt.jpg')

for pdf in glob.glob("*.pdf"):
    try:
        doc = fitz.open(pdf)
        page = doc.load_page(0)
        text = page.get_text("text").lower()
        
        name = "unknown_" + os.path.basename(pdf).replace('.pdf', '')
        if "jpmorgan" in text or "j.p. morgan" in text or "software engineering" in text:
            name = "jpmorgan"
        elif "tata" in text or "genai" in text:
            name = "tata"
        elif "cyber" in text and "deloitte" in text:
            name = "deloitte-cyber"
        elif "data analytics" in text and "deloitte" in text:
            name = "deloitte-data"
        elif "nasscom" in text or "exploratory data analysis" in text:
            name = "nasscom"
        elif "british airways" in text:
            name = "british-airways"
            
        print(f"Matched {pdf} -> {name}")
        
        pix = page.get_pixmap(dpi=150)
        jpg_path = f"public/certificates/{name}.jpg"
        pix.save(jpg_path)
        
        doc.close()
        shutil.move(pdf, f"public/certificates/{name}.pdf")
    except Exception as e:
        print(f"Error processing {pdf}: {e}")
        try:
            doc.close()
        except:
            pass
    
print("Conversion complete.")
