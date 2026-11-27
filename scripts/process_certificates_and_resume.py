import os
import shutil
import fitz

def process():
    cert_dir = 'C:/Users/Vishwa VIP/Desktop/CLG/Certificates'
    out_cert_dir = 'C:/Users/Vishwa VIP/Desktop/Portfolio1.1/public/assets/certificates'
    os.makedirs(out_cert_dir, exist_ok=True)
    
    mapping = {
        'Programming using JAVA.pdf': 'cert-java-infosys.jpg',
        'Python Foundation Certificate.pdf': 'cert-python-infosys.jpg',
        'NOC26CS109S167400140 (1).pdf': 'cert-python-dsa-nptel.jpg',
        'NOC26CS117S367400175 (1).pdf': 'cert-dbms-nptel.jpg',
        'Introduction to Machine Learning.pdf': 'cert-ml-nptel.jpg',
        'Programming In Java.pdf': 'cert-java-nptel.jpg',
        'Design Thinking - A Primer.pdf': 'cert-design-thinking.jpg',
        'Design & Implementation of Human-Computer Interfaces.pdf': 'cert-hci-nptel.jpg',
        'Full Stack Web development with AI tools.pdf': 'cert-python-edunet.jpg',
        'AWS CLOUD.pdf': 'cert-aws-cloud.jpg',
        'Cisco.pdf': 'cert-packet-tracer.jpg',
        'Digital 101 – 30 Hours - NASSCOM.pdf': 'cert-digital-101.jpg',
        'FSPData Processing and Visualisation - NASSCOM.pdf': 'cert-fsp-data-vis.jpg',
        'Course_Completion_Certificate.pdf': 'cert-network-security.jpg',
        'Learning Basic ABAP Programming- SAP.pdf': 'cert-sap-abap.jpg'
    }
    
    print('--- Rendering Certificates to JPG ---')
    for src_pdf, dest_jpg in mapping.items():
        src_path = os.path.join(cert_dir, src_pdf)
        if os.path.exists(src_path):
            doc = fitz.open(src_path)
            # Render first page at 150 dpi
            pix = doc[0].get_pixmap(dpi=150)
            dest_path = os.path.join(out_cert_dir, dest_jpg)
            pix.save(dest_path)
            print(f'Rendered: {src_pdf} -> {dest_jpg} ({os.path.getsize(dest_path)} bytes)')
        else:
            print(f'Source missing: {src_pdf}')
            
    # Copy user uploaded Word document resume
    docx_src = 'C:/Users/Vishwa VIP/Desktop/VIP/VISHWA J.docx'
    assets_dir = 'C:/Users/Vishwa VIP/Desktop/Portfolio1.1/public/assets'
    if os.path.exists(docx_src):
        docx_dest1 = os.path.join(assets_dir, 'Vishwa_J_Resume.docx')
        docx_dest2 = os.path.join(assets_dir, 'VISHWA J.docx')
        shutil.copy2(docx_src, docx_dest1)
        shutil.copy2(docx_src, docx_dest2)
        print(f'Copied Word resume to {docx_dest1} ({os.path.getsize(docx_dest1)} bytes)')
        print(f'Copied Word resume to {docx_dest2} ({os.path.getsize(docx_dest2)} bytes)')
    else:
        print(f'Word document source missing at {docx_src}')
        
if __name__ == '__main__':
    process()
