import fitz
import os

def create_resume_pdf():
    doc = fitz.open()
    page_w = 595.28  # A4 width
    page_h = 841.89  # A4 height
    
    # Palette
    c_primary = (15/255, 23/255, 42/255)      # Slate 900
    c_blue = (29/255, 78/255, 216/255)        # Blue 700
    c_dark_blue = (30/255, 58/255, 138/255)   # Blue 900
    c_text = (30/255, 41/255, 59/255)         # Slate 800
    c_muted = (100/255, 116/255, 139/255)     # Slate 500
    c_line = (226/255, 232/255, 240/255)      # Slate 200
    c_bg_box = (248/255, 250/255, 252/255)    # Slate 50
    
    margin_l = 42
    margin_r = 553
    content_w = margin_r - margin_l
    
    # ================= PAGE 1 =================
    p1 = doc.new_page(width=page_w, height=page_h)
    y1 = 36
    
    # Header: Name
    p1.insert_text((margin_l, y1 + 20), 'VISHWA J', fontsize=24, fontname='helv', color=c_primary)
    y1 += 28
    
    # Subtitle / Contact Info
    contact_str = '8220958900   |   vishwaj17112005@gmail.com   |   Salem, Tamil Nadu   |   linkedin.com/in/vishwa-j05'
    p1.insert_text((margin_l, y1 + 8), contact_str, fontsize=8.8, fontname='helv', color=c_muted)
    y1 += 14
    p1.draw_line(fitz.Point(margin_l, y1), fitz.Point(margin_r, y1), color=c_blue, width=1.5)
    y1 += 8
    
    def section_p1(title):
        nonlocal y1
        y1 += 6
        p1.insert_text((margin_l, y1 + 9), title.upper(), fontsize=10, fontname='helv', color=c_blue)
        y1 += 12
        p1.draw_line(fitz.Point(margin_l, y1), fitz.Point(margin_r, y1), color=c_line, width=0.7)
        y1 += 8
        
    # 1. Professional Summary
    section_p1('Professional Summary')
    summary_lines = [
        'Computer Science Engineering student with a strong foundation in Java, Python, full-stack web development, and',
        'database management. Experienced in developing web applications using React, Node.js, Express.js, and MySQL,',
        'with a focus on problem solving and practical software development.'
    ]
    for line in summary_lines:
        p1.insert_text((margin_l, y1 + 8), line, fontsize=9.2, fontname='helv', color=c_text)
        y1 += 13.5
    y1 += 4
    
    # 2. Education
    section_p1('Education')
    edu_items = [
        ('Sona College of Technology — B.E. Computer Science and Engineering', '2023 – 2027', 'CGPA: 7.42/10 (Till 6th Semester)', 'Salem, Tamil Nadu'),
        ('Holy Cross Matriculation Higher Secondary School, Salem — HSC', '2022 – 2023', 'Score: 80%', 'Salem, Tamil Nadu'),
        ('Holy Cross Matriculation Higher Secondary School, Salem — SSLC', '2020 – 2021', 'Secondary School Education', 'Salem, Tamil Nadu')
    ]
    for title, period, score, loc in edu_items:
        p1.insert_text((margin_l, y1 + 9), title, fontsize=9.5, fontname='helv', color=c_primary)
        p1.insert_text((margin_r - 60, y1 + 9), period, fontsize=8.8, fontname='helv', color=c_muted)
        y1 += 13
        detail = f'{score}   •   {loc}'
        p1.insert_text((margin_l + 10, y1 + 8), detail, fontsize=8.6, fontname='helv', color=c_muted)
        y1 += 15
    y1 += 2
    
    # 3. Technical Skills
    section_p1('Technical Skills')
    skills = [
        ('Programming', 'Java, Python'),
        ('Web Technologies', 'HTML, CSS, JavaScript, React, Node.js, Express.js'),
        ('Database', 'MySQL')
    ]
    for lbl, val in skills:
        p1.insert_text((margin_l, y1 + 9), f'{lbl}:', fontsize=9.2, fontname='helv', color=c_primary)
        p1.insert_text((margin_l + 115, y1 + 9), val, fontsize=9.2, fontname='helv', color=c_text)
        y1 += 15
    y1 += 2
    
    # 4. Area of Interest
    section_p1('Area of Interest')
    p1.insert_text((margin_l, y1 + 9), 'Data Structures & Algorithms (Basic)   |   Object-Oriented Programming   |   Operating Systems   |   Cloud computing', fontsize=8.8, fontname='helv', color=c_text)
    y1 += 18
    
    # 5. Featured Project 1
    section_p1('Key Projects & Engineering Work')
    p1.insert_text((margin_l, y1 + 9), 'AI Smart Classroom & Timetable Scheduling System', fontsize=10.5, fontname='helv', color=c_primary)
    y1 += 13
    p1.insert_text((margin_l, y1 + 8), 'Tech Stack: React | Node.js | Express.js | MySQL | Google OR-Tools CP-SAT', fontsize=8.6, fontname='helv', color=c_dark_blue)
    y1 += 14
    
    p1_bullets = [
        ('Developing a web-based system to generate conflict-free academic timetables using faculty availability,',
         'classroom capacity, subject requirements, and scheduling constraints.'),
        ('Implemented modules for faculty, subjects, classrooms, and timetable management to support centralized',
         'academic scheduling.'),
        ('Designed classroom and lab allocation based on availability, capacity, and department requirements.', None),
        ('Working on constraint-based scheduling to reduce faculty and classroom conflicts and improve timetable generation',
         'efficiency.')
    ]
    for b_l1, b_l2 in p1_bullets:
        p1.draw_circle(fitz.Point(margin_l + 6, y1 + 5), 1.6, color=c_blue, fill=c_blue)
        p1.insert_text((margin_l + 14, y1 + 7), b_l1, fontsize=8.6, fontname='helv', color=c_text)
        y1 += 12
        if b_l2:
            p1.insert_text((margin_l + 14, y1 + 7), b_l2, fontsize=8.6, fontname='helv', color=c_text)
            y1 += 12
        y1 += 2
        
    p1.draw_line(fitz.Point(margin_l, page_h - 32), fitz.Point(margin_r, page_h - 32), color=c_line, width=0.5)
    p1.insert_text((page_w / 2 - 75, page_h - 20), 'Vishwa J — Curriculum Vitae   |   Page 1 of 2', fontsize=8, fontname='helv', color=c_muted)
    
    # ================= PAGE 2 =================
    p2 = doc.new_page(width=page_w, height=page_h)
    y2 = 36
    
    # Page 2 Mini Header
    p2.insert_text((margin_l, y2 + 10), 'VISHWA J — Curriculum Vitae (Continued)', fontsize=11, fontname='helv', color=c_primary)
    p2.insert_text((margin_r - 120, y2 + 10), 'vishwaj17112005@gmail.com', fontsize=8.5, fontname='helv', color=c_muted)
    y2 += 16
    p2.draw_line(fitz.Point(margin_l, y2), fitz.Point(margin_r, y2), color=c_line, width=0.8)
    y2 += 10
    
    def section_p2(title):
        nonlocal y2
        y2 += 6
        p2.insert_text((margin_l, y2 + 9), title.upper(), fontsize=10, fontname='helv', color=c_blue)
        y2 += 12
        p2.draw_line(fitz.Point(margin_l, y2), fitz.Point(margin_r, y2), color=c_line, width=0.7)
        y2 += 8

    # Project 2
    section_p2('Additional Software Engineering Projects')
    p2.insert_text((margin_l, y2 + 9), 'Student OD Request & Approval System', fontsize=10.5, fontname='helv', color=c_primary)
    y2 += 13
    p2.insert_text((margin_l, y2 + 8), 'Tech Stack: React | JavaScript | MySQL | SendGrid', fontsize=8.6, fontname='helv', color=c_dark_blue)
    y2 += 14
    
    p2_bullets = [
        ('Developed a web-based system to streamline student OD requests and approval through the Class Coordinator',
         'and Head of Department (HOD).'),
        ('Implemented a structured multi-tier approval workflow to track requests transparently through different stages.', None),
        ('Integrated SendGrid automated email notifications to communicate real-time request submission and approval status.', None)
    ]
    for b_l1, b_l2 in p2_bullets:
        p2.draw_circle(fitz.Point(margin_l + 6, y2 + 5), 1.6, color=c_blue, fill=c_blue)
        p2.insert_text((margin_l + 14, y2 + 7), b_l1, fontsize=8.6, fontname='helv', color=c_text)
        y2 += 12
        if b_l2:
            p2.insert_text((margin_l + 14, y2 + 7), b_l2, fontsize=8.6, fontname='helv', color=c_text)
            y2 += 12
        y2 += 2
    y2 += 8
    
    # Project 3
    p2.insert_text((margin_l, y2 + 9), 'College Event Management Platform', fontsize=10.5, fontname='helv', color=c_primary)
    y2 += 13
    p2.insert_text((margin_l, y2 + 8), 'Tech Stack: HTML | CSS | JavaScript | Database', fontsize=8.6, fontname='helv', color=c_dark_blue)
    y2 += 14
    
    p3_bullets = [
        ('Developing a web-based platform for event discovery, registration, event feeds, and schedule management for',
         'college students across institutions.'),
        ('Implemented event registration functionality for streamlined student participation in college symposiums and competitions.', None),
        ('Integrated relational database functionality for reliably storing, querying, and managing event-related information.', None)
    ]
    for b_l1, b_l2 in p3_bullets:
        p2.draw_circle(fitz.Point(margin_l + 6, y2 + 5), 1.6, color=c_blue, fill=c_blue)
        p2.insert_text((margin_l + 14, y2 + 7), b_l1, fontsize=8.6, fontname='helv', color=c_text)
        y2 += 12
        if b_l2:
            p2.insert_text((margin_l + 14, y2 + 7), b_l2, fontsize=8.6, fontname='helv', color=c_text)
            y2 += 12
        y2 += 2
    y2 += 8
    
    # Certifications
    section_p2('Certifications')
    cert_items = [
        ('Programming Using JAVA', 'Infosys Springboard', 'Core Java OOP concepts, exceptions, multithreading, and collections framework.'),
        ('Python Foundation Certification', 'Infosys Springboard', 'Foundational Python syntax, control structures, functions, and structured data handling.'),
        ('NPTEL Domain Certification', 'NPTEL (IIT/IISc)', 'Completed six foundational NPTEL domain courses:'),
        ('• Programming, Data Structures and Algorithms Using Python', 'NPTEL', 'Algorithmic problem-solving, computational complexity, and sorting/searching routines.'),
        ('• Cloud Computing', 'NPTEL', 'Cloud virtualization, service architectures, distributed systems, and storage models.'),
        ('• Programming in Modern C++', 'NPTEL', 'Modern C++ paradigms, memory safety, STL containers, and object-oriented architectures.'),
        ('• Database Management Systems', 'NPTEL', 'Relational data modeling, SQL query optimization, indexing, and transactional integrity.'),
        ('• Introduction to Machine Learning', 'NPTEL', 'Statistical learning foundations, regression, classification, and model evaluations.'),
        ('• Programming Using JAVA', 'NPTEL', 'Advanced Java systems, packages, I/O streams, and interface programming.'),
        ('Python Full Stack Development', 'Edunet Foundation', 'Full stack web development architecture combining Python backends with modern web UI.')
    ]
    
    for c_title, c_iss, c_note in cert_items:
        is_sub = c_title.startswith('•')
        indent = margin_l + 20 if is_sub else margin_l + 14
        if not is_sub:
            p2.draw_circle(fitz.Point(margin_l + 6, y2 + 5), 1.6, color=c_blue, fill=c_blue)
            p2.insert_text((indent, y2 + 7), f'{c_title} — {c_iss}', fontsize=8.8, fontname='helv', color=c_primary)
            y2 += 11.5
            p2.insert_text((indent, y2 + 7), c_note, fontsize=8.2, fontname='helv', color=c_muted)
            y2 += 13
        else:
            p2.insert_text((indent, y2 + 7), f'{c_title} ({c_iss}): {c_note}', fontsize=8.2, fontname='helv', color=c_text)
            y2 += 12
    y2 += 6
    
    # Achievements & Extracurricular Activities
    section_p2('Achievements & Extracurricular Activities')
    achievements = [
        ('NASSCOM Hackathon 2025', 'Team selected for the 2nd round.'),
        ('Aptithon 2025', 'Secured 2nd place among second-year students at the college level.'),
        ('Chess (Sports & Leadership)', 'Chess Coach; participated in international tournaments.')
    ]
    for ach_title, ach_desc in achievements:
        p2.draw_circle(fitz.Point(margin_l + 6, y2 + 5), 1.6, color=c_blue, fill=c_blue)
        p2.insert_text((margin_l + 14, y2 + 7), f'{ach_title}: {ach_desc}', fontsize=8.6, fontname='helv', color=c_text)
        y2 += 13
    y2 += 4
    
    # Coding Profiles
    section_p2('Competitive Coding & Profiles')
    profiles = 'GitHub: github.com/Vishwa1Vip   |   LeetCode: leetcode.com/u/VishwaVip/   |   CodeChef: codechef.com/users/sona_23102195'
    p2.insert_text((margin_l, y2 + 8), profiles, fontsize=8.5, fontname='helv', color=c_muted)
    
    p2.draw_line(fitz.Point(margin_l, page_h - 32), fitz.Point(margin_r, page_h - 32), color=c_line, width=0.5)
    p2.insert_text((page_w / 2 - 75, page_h - 20), 'Vishwa J — Curriculum Vitae   |   Page 2 of 2', fontsize=8, fontname='helv', color=c_muted)
    
    target_path = 'C:/Users/Vishwa VIP/Desktop/Portfolio1.1/public/assets/Vishwa_J_Resume.pdf'
    doc.save(target_path)
    print(f'Done! Successfully saved 2-page resume to {target_path} (Size: {os.path.getsize(target_path)} bytes)')

if __name__ == '__main__':
    create_resume_pdf()
