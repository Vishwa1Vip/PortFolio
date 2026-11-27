export const personalInfo = {
  name: "VISHWA J",
  title: "Software Developer | Full-Stack Developer",
  tagline: "Computer Science Engineering student passionate about building efficient, secure, and scalable software applications.",
  location: "Salem, Tamil Nadu, India",
  email: "vishwaj17112005@gmail.com",
  phone: "8220958900",
  resumeUrl: "/assets/Vishwa_J_Resume.pdf",
  resumeDocxUrl: "/assets/Vishwa_J_Resume.docx",
  resumePdfUrl: "/assets/Vishwa_J_Resume.pdf",
  links: {
    github: "https://github.com/Vishwa1Vip",
    linkedin: "https://linkedin.com/in/vishwa-j05",
    leetcode: "https://leetcode.com/u/VishwaVip/",
    codechef: "https://www.codechef.com/users/sona_23102195",
  },
  about: {
    lead: "Computer Science Engineering student with a strong foundation in Java, Python, full-stack web development, and database management.",
    description: "Experienced in developing web applications using React, Node.js, Express.js, and MySQL, with a focus on problem solving and practical software development. Dedicated to applying core software engineering principles, structured algorithms, and constraint-based system design to build reliable and scalable digital solutions.",
    quickFacts: [
      { label: "Education", value: "B.E. Computer Science and Engineering" },
      { label: "Institution", value: "Sona College of Technology" },
      { label: "Primary Development", value: "Full-Stack Web (React, Node.js)" },
      { label: "Programming", value: "Java, Python" },
      { label: "Database", value: "MySQL" },
      { label: "Current CGPA", value: "7.42 / 10 (Till 6th Semester)" },
    ]
  }
};

export const skillsData = {
  categories: [
    {
      id: "programming",
      name: "Programming",
      description: "Core languages for object-oriented programming, data structures, and algorithmic problem-solving.",
      skills: ["Java", "Python"]
    },
    {
      id: "web",
      name: "Web Technologies",
      description: "Technologies used for creating interactive user interfaces, scalable server-side logic, and RESTful APIs.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js"]
    },
    {
      id: "database",
      name: "Database",
      description: "Relational database design, query optimization, and structured data storage management.",
      skills: ["MySQL"]
    },
    {
      id: "interest",
      name: "Area of Interest",
      description: "Core computer science fundamentals, system design, and algorithmic problem-solving domains.",
      skills: [
        "Data Structures & Algorithms (Basic)",
        "Object-Oriented Programming",
        "Operating Systems",
        "Cloud computing"
      ]
    }
  ]
};

export const projectsData = [
  {
    id: "smart-classroom-timetable",
    title: "AI Smart Classroom & Timetable Scheduling System",
    shortTitle: "AI Smart Classroom & Timetable Scheduler",
    tagline: "Conflict-free academic timetable generation leveraging faculty availability, classroom capacities, and Google OR-Tools constraint optimization.",
    description: "Developing a web-based system to generate conflict-free academic timetables using faculty availability, classroom capacity, subject requirements, and scheduling constraints.",
    category: "Full-Stack Web Application",
    technologies: ["React", "Node.js", "Express.js", "MySQL", "Google OR-Tools CP-SAT"],
    featured: true,
    accentColor: "blue",
    caseStudy: {
      overview: "An automated academic scheduling platform designed to eliminate scheduling conflicts across academic departments, instructors, and physical classroom facilities. The system processes complex institutional rules to output reliable, conflict-free weekly timetables.",
      problem: "Traditional academic timetable creation relies on laborious manual coordination. It is highly vulnerable to scheduling collisions, instructor double-booking, classroom capacity overruns, and uneven subject hour distribution across working days.",
      objective: "Develop a centralized, web-based scheduling application that evaluates real-time faculty availability, classroom dimensions, and curriculum credit requirements to generate optimized, clash-free schedules.",
      coreFeatures: [
        {
          title: "Constraint-Based Timetable Generation",
          desc: "Developing a web-based system to generate conflict-free academic timetables using faculty availability, classroom capacity, subject requirements, and scheduling constraints."
        },
        {
          title: "Academic Resource Modules",
          desc: "Implemented modules for faculty, subjects, classrooms, and timetable management to support centralized academic scheduling."
        },
        {
          title: "Classroom & Lab Allocation",
          desc: "Designed classroom and lab allocation based on availability, capacity, and departmental requirements."
        },
        {
          title: "Conflict Reduction Optimization",
          desc: "Working on constraint-based scheduling to reduce faculty and classroom conflicts and improve timetable generation efficiency."
        }
      ],
      systemWorkflow: [
        {
          step: "01",
          title: "Input Configuration",
          desc: "Admin inputs faculty workloads, classroom capacities, subject hours, and time preferences into the system."
        },
        {
          step: "02",
          title: "Constraint Evaluation",
          desc: "OR-Tools CP-SAT routines and backend validation evaluate permutations against hard and soft institutional scheduling rules."
        },
        {
          step: "03",
          title: "Schedule Matrix Assembly",
          desc: "The generation engine constructs a synchronized weekly matrix mapping faculties to rooms and student batches."
        },
        {
          step: "04",
          title: "Relational Persistence",
          desc: "Validated conflict-free schedule records are committed to the MySQL relational database schema."
        },
        {
          step: "05",
          title: "Interactive UI Rendering",
          desc: "React frontend displays clean, filterable timetable views by department, faculty member, semester, or room."
        }
      ],
      techStackDetails: {
        frontend: "React (Component-based interactive schedule grid, dynamic filtering, responsive modal dialogues)",
        backend: "Node.js & Express.js (REST API architecture, constraint evaluation routines, business logic validation)",
        optimization: "Google OR-Tools CP-SAT (Constraint programming and satisfaction engine for optimal scheduling)",
        database: "MySQL (Relational tables for faculties, courses, rooms, time slots, and generated timetable schedules)"
      },
      challenges: [
        "Resolving high-density scheduling slots where faculty availability and specialized lab requirements overlap.",
        "Designing relational schema constraints to ensure transactional integrity across multi-department schedules.",
        "Building an intuitive, readable frontend timetable grid capable of rendering dense information on varied screen sizes."
      ],
      futureImprovements: [
        "Implementation of heuristic optimization routines for instant automated schedule generation.",
        "One-click export capabilities to PDF and Excel spreadsheets for departmental distribution.",
        "Automated notifications to faculty members regarding room changes or schedule adjustments."
      ]
    }
  },
  {
    id: "od-attendance-system",
    title: "Student OD Request & Approval System",
    shortTitle: "Student OD Request & Approval System",
    tagline: "Streamlined hierarchical On-Duty approval workflow connecting Class Coordinators and HOD with automated email notifications.",
    description: "Developed a web-based system to streamline student OD requests and approval through the Class Coordinator and HOD, with integrated email notifications.",
    category: "Workflow Automation & Web Portal",
    technologies: ["React", "JavaScript", "MySQL", "SendGrid"],
    featured: true,
    accentColor: "indigo",
    caseStudy: {
      overview: "A streamlined web platform that digitizes the entire student On-Duty (OD) application and approval lifecycle, replacing paper forms with a structured multi-tier verification process and automated status notifications.",
      problem: "Manual paper-based OD processing requires physical document movement between faculty coordinators and department heads. This results in lost applications, lack of auditability, delayed approvals, and unnotified student absences.",
      objective: "Build an auditable, transparent digital workflow that routes OD requests through Class Coordinators and Head of Department (HOD) with automated email feedback for students.",
      coreFeatures: [
        {
          title: "Streamlined Request Filing",
          desc: "Developed a web-based system to streamline student OD requests and approval through the Class Coordinator and HOD."
        },
        {
          title: "Multi-Stage Approval Workflow",
          desc: "Implemented an approval workflow to track requests through different stages from submission to institutional sign-off."
        },
        {
          title: "Email Notifications",
          desc: "Integrated SendGrid automated transactional email notifications to communicate request submission and real-time approval status."
        }
      ],
      systemWorkflow: [
        {
          step: "01",
          title: "Application Filing",
          desc: "Student submits On-Duty request with event details and date ranges via the React interface."
        },
        {
          step: "02",
          title: "Coordinator Verification",
          desc: "Class Coordinator evaluates request details, checks eligibility criteria, and forwards for HOD review."
        },
        {
          step: "03",
          title: "HOD Authorization",
          desc: "HOD reviews pending recommended requests and grants official institutional approval."
        },
        {
          step: "04",
          title: "Notification Dispatch",
          desc: "SendGrid API sends formatted status email update directly to the applicant's registered email."
        },
        {
          step: "05",
          title: "Audit & Record Update",
          desc: "Approval status is persisted in the MySQL database and reflected in official attendance records."
        }
      ],
      techStackDetails: {
        frontend: "React & JavaScript (Role-based dashboards for Students, Class Coordinators, and HOD)",
        database: "MySQL (Relational storage for user roles, OD applications, approval history logs, and status states)",
        notification: "SendGrid (Automated transactional email notifications for approval milestones)"
      },
      challenges: [
        "Managing multi-stage approval states reliably with accurate state rollback if a request is rejected.",
        "Integrating third-party email API handlers to ensure immediate delivery without blocking user interface threads.",
        "Maintaining distinct role-based access permissions across Student, Coordinator, and HOD views."
      ],
      futureImprovements: [
        "SMS and mobile push alerts for instantaneous mobile notifications.",
        "Analytical reporting dashboards showing department-wide OD statistics per semester.",
        "Direct synchronization with central biometric college attendance databases."
      ]
    }
  },
  {
    id: "tn-college-events",
    title: "College Event Management Platform",
    shortTitle: "College Event Management Platform",
    tagline: "Web-based platform for event discovery, student registration, event feeds, and schedule management.",
    description: "Developing a web-based platform for event discovery, registration, event feeds, and schedule management for college students.",
    category: "Web Portal & Event Discovery",
    technologies: ["HTML", "CSS", "JavaScript", "Database"],
    featured: true,
    accentColor: "emerald",
    caseStudy: {
      overview: "A comprehensive event aggregation platform tailored for college students, facilitating easy discovery of inter-college symposiums, hackathons, workshops, and cultural fests alongside streamlined registration and personal scheduling.",
      problem: "College events are fragmented across informal social media posts, scattered physical banners, and isolated institution websites, preventing students from discovering valuable opportunities in a timely manner.",
      objective: "Unify inter-college event listings into a single, intuitive web directory featuring search, real-time feeds, registration management, and personal event schedules.",
      coreFeatures: [
        {
          title: "Event Discovery & Feeds",
          desc: "Developing a web-based platform for event discovery, registration, event feeds, and schedule management for college students."
        },
        {
          title: "Student Event Registration",
          desc: "Implemented event registration functionality for student participation in college symposiums, workshops, and competitions."
        },
        {
          title: "Database Management",
          desc: "Integrated database functionality for storing and managing event-related information, participant records, and schedule timelines."
        }
      ],
      systemWorkflow: [
        {
          step: "01",
          title: "Event Listing",
          desc: "Event organizers submit event dates, categories, venue guidelines, and registration parameters."
        },
        {
          step: "02",
          title: "Student Exploration",
          desc: "Students search, filter, and discover relevant events based on category, date, and hosting institution."
        },
        {
          step: "03",
          title: "Online Registration",
          desc: "Students fill out streamlined registration forms to secure individual or team participation slots."
        },
        {
          step: "04",
          title: "Schedule Sync",
          desc: "Registered events are automatically appended to the user's personal calendar timeline."
        }
      ],
      techStackDetails: {
        frontend: "HTML, CSS, JavaScript (Responsive layout, search filter algorithms, interactive event cards)",
        database: "Database (Structured tables for event metadata, category tags, user profiles, and registration records)"
      },
      challenges: [
        "Crafting intuitive category filtering algorithms to handle multiple event types without degrading page speed.",
        "Structuring responsive layouts that look clean and readable across both desktop and mobile screens.",
        "Designing a persistent schedule timeline view for students managing multiple registrations."
      ],
      futureImprovements: [
        "QR-code e-pass generation for seamless check-in at event venue gates.",
        "Integration of secure online payment gateways for paid workshops and symposiums.",
        "Department-based personalized recommendations for upcoming competitions and workshops."
      ]
    }
  }
];

export const educationData = [
  {
    institution: "Sona College of Technology",
    degree: "B.E. Computer Science and Engineering",
    score: "CGPA: 7.42/10 (Till 6th Semester)",
    period: "2023–2027",
    location: "Salem, Tamil Nadu",
    highlights: [
      "Core Foundations: Object-Oriented Programming (Java), Python, Data Structures & Algorithms, Database Management Systems (MySQL), Full-Stack Web Development.",
      "Practical engineering projects including AI Smart Classroom & Timetable Scheduling System and Student OD Request & Approval System."
    ]
  },
  {
    institution: "Holy Cross Matriculation Higher Secondary School, Salem",
    degree: "HSC (Higher Secondary Certificate)",
    score: "80%",
    period: "2022–2023",
    location: "Salem, Tamil Nadu",
    highlights: [
      "Higher secondary education with strong analytical focus in Mathematics, Physics, Chemistry, and Computer Science."
    ]
  },
  {
    institution: "Holy Cross Matriculation Higher Secondary School, Salem",
    degree: "SSLC (Secondary School Leaving Certificate)",
    score: "Completed",
    period: "2020–2021",
    location: "Salem, Tamil Nadu",
    highlights: [
      "Secondary school education establishing core scientific and mathematical foundations."
    ]
  }
];

export const certificationsData = [
  {
    id: "cert-cloud-nptel",
    title: "Cloud Computing",
    issuer: "NPTEL (IIT Kharagpur)",
    category: "Cloud",
    tag: "NPTEL Elite (76%)",
    highlight: "Elite Certification (Consolidated Score: 76%, Assignments: 25/25, Exam: 51/75). Virtualization, distributed architectures, storage models, and cloud resource management."
  },
  {
    id: "cert-cpp-nptel",
    title: "Programming in Modern C++",
    issuer: "NPTEL (IIT Kharagpur)",
    category: "Programming",
    tag: "Modern C++ (54%)",
    highlight: "Coursework & Evaluation (Score: 54%, Assignments: 23.78/25, Exam: 30/75). Modern C++ syntax, memory safety, STL containers, OOP, and generic templates."
  },
  {
    id: "cert-python-dsa-nptel",
    title: "Programming, Data Structures and Algorithms Using Python",
    issuer: "NPTEL",
    category: "Programming",
    tag: "Python & DSA",
    highlight: "Score: 55% (Elite). Algorithm design, time and space complexity, sorting, searching, and advanced data structures in Python."
  },
  {
    id: "cert-dbms-nptel",
    title: "Data Base Management Systems",
    issuer: "NPTEL",
    category: "Database",
    tag: "DBMS",
    highlight: "Score: 55% (Elite). Relational data modeling, SQL queries, normalization, indexing, and transactional integrity."
  },
  {
    id: "cert-java-nptel",
    title: "Programming in JAVA",
    issuer: "NPTEL",
    category: "Programming",
    tag: "Java",
    highlight: "Advanced Java concepts, object-oriented design, multithreading, packages, I/O streams, and applets."
  },
  {
    id: "cert-ml-nptel",
    title: "Introduction to Machine Learning",
    issuer: "NPTEL",
    category: "AI & ML",
    tag: "Machine Learning",
    highlight: "Supervised and unsupervised learning principles, algorithmic models, regression, classification, and statistical evaluation."
  },
  {
    id: "cert-design-thinking",
    title: "Design Thinking - A Primer",
    issuer: "NPTEL",
    category: "Design & UX",
    tag: "Design Thinking",
    highlight: "User-centric problem formulation, prototyping, empathy mapping, iterative testing, and human-centered design."
  },
  {
    id: "cert-hci-nptel",
    title: "Design & Implementation of Human-Computer Interfaces",
    issuer: "NPTEL",
    category: "Design & UX",
    tag: "HCI & UI/UX",
    highlight: "Interface design guidelines, cognitive modeling, user evaluation, interaction principles, and usability assessment."
  },
  {
    id: "cert-java-infosys",
    title: "Programming using Java",
    issuer: "Infosys Springboard",
    category: "Programming",
    tag: "Java",
    highlight: "Core Java programming principles, OOP concepts, exceptions, multithreading, and collections framework."
  },
  {
    id: "cert-python-infosys",
    title: "Python Foundation Certification",
    issuer: "Infosys Springboard",
    category: "Programming",
    tag: "Python",
    highlight: "Foundational Python syntax, control structures, functions, and structured data handling."
  },
  {
    id: "cert-python-edunet",
    title: "Full Stack Web Development with AI Tools",
    issuer: "Edunet Foundation",
    category: "Web Development",
    tag: "Full-Stack",
    highlight: "Next Gen Employability Program: End-to-end full stack web architecture combining Python backends with modern web UI."
  },
  {
    id: "cert-aws-cloud",
    title: "AWS Academy Graduate - Cloud Foundations",
    issuer: "AWS Academy",
    category: "Cloud",
    tag: "Cloud",
    highlight: "Cloud infrastructure concepts, AWS core services, security compliance, architecture, and cloud deployment models."
  },
  {
    id: "cert-packet-tracer",
    title: "Introduction to Packet Tracer Exam",
    issuer: "Cisco Networking Academy",
    category: "Networking & Security",
    tag: "Networking",
    highlight: "Network topology simulation, packet tracing, protocol analysis, routing concepts, and device configurations."
  },
  {
    id: "cert-digital-101",
    title: "Digital 101 – 30 Hours",
    issuer: "NASSCOM FutureSkills Prime",
    category: "Emerging Tech",
    tag: "Digital Tech",
    highlight: "Industry-aligned digital competencies, emerging technology architectures, and modern digital ecosystems."
  },
  {
    id: "cert-fsp-data-vis",
    title: "Data Processing and Visualisation",
    issuer: "Accenture & NASSCOM",
    category: "Data",
    tag: "Data Vis",
    highlight: "Data structuring, cleaning, analysis pipelines, business intelligence, and visual data representations."
  },
  {
    id: "cert-network-security",
    title: "Bootcamp on Software & Network Security Fundamentals",
    issuer: "C-DAC & NASSCOM",
    category: "Networking & Security",
    tag: "Cybersecurity",
    highlight: "Security fundamentals, software vulnerability identification, network security layers, and defense protocols."
  },
  {
    id: "cert-sap-abap",
    title: "Learning Basic ABAP Programming",
    issuer: "SAP Learning",
    category: "Enterprise Systems",
    tag: "SAP ABAP",
    highlight: "Course Completion - Beginner Level: Core ABAP syntax, data dictionary, and enterprise application workflows."
  }
];

export const achievementsData = [
  {
    id: "achieve-nasscom",
    title: "NASSCOM Hackathon 2025",
    description: "Team selected for the 2nd round in the prestigious NASSCOM Hackathon.",
    badge: "Selected for 2nd Round",
    category: "Hackathon"
  },
  {
    id: "achieve-aptithon",
    title: "Aptithon 2025",
    description: "Secured 2nd place among second-year students at the college level.",
    badge: "2nd Place (College Level)",
    category: "Competition"
  },
  {
    id: "achieve-chess",
    title: "Chess (Sports & Leadership)",
    description: "Chess Coach; participated in international tournaments.",
    badge: "Chess Coach & International Player",
    category: "Leadership & Sports"
  }
];

export const codingProfilesData = [
  {
    name: "GitHub",
    username: "Vishwa1Vip",
    url: "https://github.com/Vishwa1Vip",
    description: "Source code repositories, full-stack web applications, and software engineering projects.",
    badge: "Verified Profile"
  },
  {
    name: "LeetCode",
    username: "VishwaVip",
    url: "https://leetcode.com/u/VishwaVip/",
    description: "Data structures, algorithmic problem solving, and computational problem solving in Java.",
    badge: "Verified Profile"
  },
  {
    name: "CodeChef",
    username: "sona_23102195",
    url: "https://www.codechef.com/users/sona_23102195",
    description: "Competitive programming contests, algorithm design, and structured problem solving.",
    badge: "Verified Profile"
  }
];
