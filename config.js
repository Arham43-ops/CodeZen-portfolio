import { FaDiscord, FaGithub, FaMapPin } from "react-icons/fa";
import { HiCode, HiCube, HiDatabase, HiMail, HiBriefcase } from "react-icons/hi";

export const config = {
    developer: {
        name: "Arham",
    },
    social: {
        github: "Arham43-ops",
        discord: "#"
    },
    NAV_ITEMS: [
        { href: '/projects', label: 'Projects' },
        { href: '/services', label: 'Services' },
        { href: '/contact', label: 'Contact' }
    ],
    recentTracks: true, // Enable/disable Spotify recent tracks
    projects: [
        {
            id: 1,
            title: "A.I.V.A Chatbot",
            description: "A sophisticated Django-based chatbot application with user authentication, chat session management, admin dashboard, and knowledge base functionality.",
            image: "/projects/project-1.png",
            technologies: ["Django", "Python", "MySQL"],
            github: "http://github.com/Arham43-ops/aiva_chatbot",
            demo: "#"
        },
        {
            id: 2,
            title: "Flipkart Clone",
            description: "A comprehensive e-commerce platform clone with product listings, shopping cart functionality, and user authentication.",
            image: "/projects/project-2.png",
            technologies: ["Django", "Python", "SQLite3"],
            github: "https://github.com/Arham43-ops/Flipkart_Clone",
            demo: "#"
        },
        {
            id: 3,
            title: "StockEasy: Online Stock Trading Platform",
            description: "A comprehensive online stock trading platform with real-time market data through APIs, portfolio management, and trading features, admin dashboard and Stock - Sector Analysis through Streamlit app.",
            image: "/projects/project-3.jpg",
            technologies: ["JavaScript", "Django", "Yfinance API", "Streamlit"],
            github: "#",
            demo: "#"
        },
        {
            id: 4,
            title: "Streamlit QR Code Generator",
            description: "A modern, responsive QR code generator built with Streamlit, allowing users to create and customize QR codes easily.",
            image: "/projects/project-4.png",
            technologies: ["Streamlit", "Python", "SQLite3"],
            github: "https://github.com/Arham43-ops/Qr_Code-Generator",
            demo: "#"
        },
        {
            id: 5,
            title: "NVIDIA Clone",
            description: "A full-stack NVIDIA website clone built using Django, Python, and SQLite. It replicates NVIDIA's homepage, product pages, and dynamic content with responsive design. Includes admin panel, clean routing, and database-driven product management.",
            image: "/projects/project-5.png",
            technologies: ["Django", "SQLite3", "Python"],
            github: "https://github.com/Arham43-ops/NVIDIA_Clone",
            demo: "#"
        },
        {
            id: 6,
            title: "Profile Analyzer",
            description: "A Mini Project that takes user inputs of their education, skills, and experience to analyze and suggest improvements for their professional profiles across various platforms for better visibility and ranks them from F to S rank.",
            image: "/projects/project-6.png",
            technologies: ["Django", "Python", "SQLite3"],
            github: "#",
            demo: "#"
        }
 
    ],
    skills: [
        {
            title: "Frontend Development",
            icon: <HiCode />,
            description: "Modern web interfaces",
            bgClass: "bg-blue-500/10",
            iconClass: "text-blue-500",
            skills: [
                { name: "HTML5", level: "Expert", hot: true },
                { name: "CSS3", level: "Advanced" },
                { name: "JavaScript", level: "Advanced" }
            ]
        },
        {
            title: "Backend Development",
            icon: <HiDatabase />,
            description: "Server & Database",
            bgClass: "bg-emerald-500/10",
            iconClass: "text-emerald-500",
            skills: [
                { name: "PHP", level: "Advanced", hot: true },
                { name: "Python", level: "Advanced" },
                { name: "C#", level: "Advanced" }
            ]
        },
        {
            title: "Database Management",
            icon: <HiDatabase />,
            description: "Data Storage & Management",
            bgClass: "bg-purple-500/10",
            iconClass: "text-purple-500",
            skills: [
                { name: "MySQL", level: "Advanced", hot: true },
                { name: "SQLite3", level: "Intermediate" },
                { name: "Firebase", level: "Intermediate" }
            ]
        },
        {
            title: "Frameworks",
            icon: <HiCube />,
            description: "Development Frameworks",
            bgClass: "bg-orange-500/10",
            iconClass: "text-orange-500",
            skills: [
                { name: "Django", level: "Advanced", hot: true },
                { name: ".NET", level: "Advanced" },
                { name: "Streamlit", level: "Intermediate" }
            ]
        }
    ],
    services: [
        {
            title: "Web Design",
            icon: "HiPaintBrush",
            description: "Creating stunning, user-centric designs that captivate and convert",
            features: [
                "UI/UX Design",
                "Responsive Design",
                "Prototyping & Wireframing",
                "Design Systems",
                "User Research",
                "A/B Testing"
            ],
            color: "bg-purple-500/10",
            iconColor: "text-purple-500"
        },
        {
            title: "Web Development",
            icon: "HiCode",
            description: "Building modern, scalable web applications with cutting-edge technologies",
            features: [
                "Frontend Development",
                "Backend Development",
                "Full-Stack Solutions",
                "API Development",
                "Database Design",
                "Performance Optimization"
            ],
            color: "bg-blue-500/10",
            iconColor: "text-blue-500"
        },
        {
            title: "Graphic Design",
            icon: "HiSparkles",
            description: "Crafting visually compelling graphics that communicate your brand message",
            features: [
                "Logo Design",
                "Brand Identity",
                "Marketing Materials",
                "Social Media Graphics",
                "Print Design",
                "Digital Illustrations"
            ],
            color: "bg-emerald-500/10",
            iconColor: "text-emerald-500"
        },
        {
            title: "MS Office Solutions",
            icon: "HiDocumentText",
            description: "Professional document creation and data management using Microsoft Office",
            features: [
                "Excel spreadsheets & dashboards",
                "Word document formatting",
                "PowerPoint presentations",
                "Data analysis & reporting",
                "Template creation",
                "Document automation"
            ],
            color: "bg-orange-500/10",
            iconColor: "text-orange-500"
        }
    ],
    experiences: [
        {
            position: "Freelance Web Developer",
            company: "Self-employed",
            period: "Nov 2025 - Present",
            location: "India • Remote",
            description: "Developing modern, responsive web applications with focus on user experience and performance. Specializing in full-stack development using cutting-edge technologies to build scalable web solutions for various clients.",
            responsibilities: [
                "Building responsive and interactive web applications using HTML5, CSS3, and JavaScript",
                "Developing modern web applications using React, Next.js, and Node.js",
                "Creating custom web solutions tailored to client requirements",
                "Implementing best practices for web performance and SEO optimization",
                "Collaborating with clients to deliver high-quality digital experiences"
            ],
            technologies: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Node.js", "Web Development"]
        },
        {
            position: "Data Entry Specialist",
            company: "Injala",
            period: "Aug 2025 - Nov 2025",
            location: "India • On-site",
            description: "Managed and processed large volumes of data with high accuracy and efficiency. Worked as a full-time specialist ensuring data integrity and maintaining quality standards for business operations.",
            responsibilities: [
                "Processing and entering large volumes of data with 99%+ accuracy",
                "Maintaining data quality standards and performing regular audits",
                "Collaborating with team members to meet daily and weekly targets",
                "Implementing data validation procedures to ensure consistency",
                "Supporting database management and data migration projects"
            ],
            technologies: ["Data Processing", "Database Management", "Quality Assurance", "Excel", "Data Validation"]
        },
        {
            position: "Project Manager",
            company: "Freelance",
            period: "Dec 2024 - Aug 2025",
            location: "India • Remote",
            description: "Led and coordinated multiple freelance projects simultaneously, ensuring timely delivery and client satisfaction. Managed project timelines, resources, and stakeholder communications for various web development and digital projects.",
            responsibilities: [
                "Managing multiple client projects from initiation to completion",
                "Coordinating with development teams and ensuring project milestones",
                "Maintaining client relationships and handling project communications",
                "Creating project timelines, budgets, and resource allocation plans",
                "Implementing agile methodologies to improve project efficiency"
            ],
            technologies: ["Django", "Python", "Project Management", "Agile Methodologies", "Client Relations"]
        },
        {
            position: "Online Business Manager",
            company: "Genuine bags",
            period: "Nov 2023 - May 2025",
            location: "Ahmedabad, Gujarat, India • Hybrid",
            description: "Managed comprehensive online business operations for an e-commerce company specializing in genuine bags. Oversaw digital marketing strategies, inventory management, and customer service operations to drive business growth.",
            responsibilities: [
                "Managing end-to-end e-commerce operations and online sales channels",
                "Developing and implementing digital marketing strategies",
                "Overseeing inventory management and supply chain coordination",
                "Analyzing sales data and market trends to optimize business performance",
                "Leading customer service initiatives to improve satisfaction rates"
            ],
            technologies: ["E-commerce", "Digital Marketing", "Inventory Management", "Analytics", "Customer Service"]
        },
        {
            position: "Data Manager",
            company: "Spectrum Travel & Tours Inc.",
            period: "Jun 2023 - Nov 2023",
            location: "Ahmedabad, Gujarat, India • On-site",
            description: "Managed comprehensive data systems for a travel and tours company, ensuring accurate customer information, booking data, and operational metrics. Implemented data management best practices to support business decision-making.",
            responsibilities: [
                "Managing customer databases and booking information systems",
                "Implementing data backup and recovery procedures",
                "Creating reports and analytics for business intelligence",
                "Ensuring data compliance with travel industry regulations",
                "Coordinating with different departments for data integration"
            ],
            technologies: ["Database Management", "Data Analytics", "Reporting", "Travel Industry Systems", "Data Compliance"]
        }
    ],
    contactInfo: [
        {
            icon: <FaGithub className="w-5 h-5" />,
            label: "GitHub",
            value: "@Arham43-ops",
            link: `https://github.com/Arham43-ops`
        },
        {
            icon: <HiMail className="w-5 h-5" />,
            label: "Email",
            value: "topiwalaarham@gmail.com",
            link: "mailto:topiwalaarham@gmail.com"
        },
        {
            icon: <FaMapPin className="w-5 h-5" />,
            label: "Location",
            value: "Ahmedabad, Gujarat, India",
            link: null
        }
    ]
}