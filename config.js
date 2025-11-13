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
    experiences: [
        {
            position: "Web Developer",
            company: "Freelance",
            period: "2022 - Present",
            location: "Ahmedabad, Gujarat, India",
            description: "Developing modern, responsive web applications with focus on user experience and performance. Working with cutting-edge technologies to build scalable web solutions for various clients.",
            responsibilities: [
                "Building responsive and interactive web applications using HTML5, CSS3, and JavaScript",
                "Developing backend systems using Django, PHP, and .NET frameworks",
                "Implementing database solutions with MySQL, SQLite3, and Firebase",
                "Creating e-commerce platforms, chatbots, and data analysis applications"
            ],
            technologies: ["Django", "Python", "PHP", "C#", "JavaScript", "MySQL", "SQLite3"]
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