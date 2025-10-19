/**
 * Portfolio Data Structure
 * Centralized data for all portfolio projects
 */

// Make portfolioData globally accessible
console.log('Loading portfolio data...');
window.portfolioData = {
    'data-c': {
        id: 'data-c',
        title: 'DATA C Internal Platform & Website',
        category: 'Platform',
        filter: 'filter-platform',
        technologies: 'Vue.js, Nuxt.js, PostgreSQL, Docker',
        projectDate: 'Sep 2023 - Present',
        role: 'Lead Developer',
        teamSize: '7 Developers',
        company: 'DATA C',
        website: 'https://www.datac.com',
        description: 'A comprehensive internal platform and public website built for DATA C, featuring modern web technologies and scalable architecture. This project showcases expertise in full-stack development, team leadership, and modern deployment practices.',
        features: [
            'Frontend: Built with Vue.js and Nuxt.js for optimal performance and SEO',
            'Backend: Robust API development with PostgreSQL database integration',
            'DevOps: Docker containerization and CI/CD pipeline implementation',
            'Team Leadership: Managing a team of 7 developers using Agile methodologies',
            'Cloud Deployment: Professional cloud deployment with automated workflows'
        ],
        technologies: [
            'Vue.js & Nuxt.js',
            'PostgreSQL',
            'Docker',
            'JavaScript',
            'REST API',
            'CI/CD Pipelines',
            'Cloud Deployment',
            'Agile Methodologies'
        ],
        impact: 'This platform serves as the central hub for DATA C\'s internal operations, streamlining workflows and improving team productivity. The project demonstrates expertise in leading development teams, implementing modern web technologies, and delivering scalable solutions.',
        recognition: 'DATA C was honored by "قافلة حياة" (Hayah Caravan) from Ain Shams University Medical School in their 54th edition for our contribution to supporting humanitarian efforts in remote villages.',
        linkedinPost: 'https://www.linkedin.com/posts/abdallahawwad_aeqaepaepaesaerabraevaeyaepaer-datac-activity-7261104283159302144-k9rA',
        images: [
            'assets/img/portfolio/data-c/datacenturies_logo.jpeg',
            'assets/img/portfolio/data-c/custom-web-develop.jpeg',
            'assets/img/portfolio/data-c/empowering_brands.jpeg',
            'assets/img/portfolio/data-c/strugle.png'
        ],
        altTexts: [
            'DATA C Platform API',
            'DATA C Platform Dashboard',
            'DATA C Platform Workflow',
            'DATA C Platform Workflow'
        ]
    },
    'timetable-ai': {
        id: 'timetable-ai',
        title: 'Timetable AI Generator (SaaS)',
        category: 'AI Projects',
        filter: 'filter-ai',
        technologies: 'JavaScript, OpenAI, SQLite',
        projectDate: '2023',
        role: 'Full-Stack Developer',
        teamSize: 'Solo Project',
        company: 'Personal Project',
        website: 'https://ontimebot.com/',
        description: 'An innovative SaaS application that leverages artificial intelligence to automatically generate optimized timetables for educational institutions, businesses, and organizations.',
        features: [
            'AI-Powered Generation: Uses OpenAI API to create intelligent timetable solutions',
            'Constraint Handling: Automatically resolves scheduling conflicts and preferences',
            'User-Friendly Interface: Intuitive dashboard for easy timetable management',
            'Export Options: Multiple format support for generated timetables',
            'Real-time Updates: Dynamic adjustments based on changing requirements'
        ],
        technologies: [
            'JavaScript (ES6+)',
            'OpenAI API',
            'SQLite Database',
            'RESTful APIs',
            'AI/ML Integration',
            'SaaS Architecture',
            'Cloud Deployment',
            'User Management'
        ],
        impact: 'This SaaS solution revolutionizes timetable creation by eliminating manual scheduling work and providing intelligent, conflict-free solutions. The AI integration demonstrates expertise in modern machine learning APIs and scalable SaaS architecture.',
        images: [
            'assets/img/portfolio/timetable-ai/logo.webp'
        ],
        altTexts: [
            'Timetable AI Interface'
        ]
    },
    'match-ai': {
        id: 'match-ai',
        title: 'Match AI',
        category: 'AI Projects',
        filter: 'filter-ai',
        technologies: 'AI-powered matching system',
        projectDate: '2023',
        role: 'Full-Stack Developer',
        teamSize: 'Solo Project',
        company: 'Personal Project',
        website: '#',
        description: 'An AI-powered matching system that uses machine learning algorithms to connect users based on preferences, interests, and compatibility factors.',
        features: [
            'AI-Powered Matching: Advanced algorithms for intelligent user matching',
            'Preference Learning: System learns from user interactions and feedback',
            'Real-time Matching: Instant compatibility scoring and recommendations',
            'User Interface: Clean and intuitive design for seamless user experience',
            'Scalable Architecture: Built to handle large user bases efficiently'
        ],
        technologies: [
            'Machine Learning',
            'JavaScript',
            'AI Algorithms',
            'User Interface Design',
            'Data Processing',
            'API Integration'
        ],
        impact: 'This AI matching system demonstrates expertise in machine learning integration and user experience design, providing intelligent solutions for user connection and engagement.',
        images: [
            'assets/img/portfolio/branding-1.jpg'
        ],
        altTexts: [
            'Match AI Interface'
        ]
    },
    'macrocare': {
        id: 'macrocare',
        title: 'Macrocare Platform (Healthcare)',
        category: 'Healthcare',
        filter: 'filter-healthcare',
        technologies: 'Healthcare management system',
        projectDate: '2023',
        role: 'Full-Stack Developer',
        teamSize: 'Team Project',
        company: 'Macrocare',
        website: '#',
        description: 'A comprehensive healthcare management platform designed to streamline medical operations, patient care, and administrative processes.',
        features: [
            'Patient Management: Complete patient records and medical history tracking',
            'Medical Services: Comprehensive healthcare service management',
            'Medical Records: Digital medical records with secure access',
            'Medical Tourism: Specialized services for international patients',
            'Health Journey Navigation: Guided patient care pathways'
        ],
        technologies: [
            'Healthcare Systems',
            'Medical Records Management',
            'Patient Portal',
            'Database Design',
            'Security Implementation',
            'API Development'
        ],
        impact: 'This healthcare platform improves patient care delivery and administrative efficiency, demonstrating expertise in healthcare technology and secure system design.',
        images: [
            'assets/img/portfolio/macrocare/logo.png',
            'assets/img/portfolio/macrocare/home-services.webp',
            'assets/img/portfolio/macrocare/medical-help.webp',
            'assets/img/portfolio/macrocare/medical-records.webp',
            'assets/img/portfolio/macrocare/medical-tourism.webp',
            'assets/img/portfolio/macrocare/navigating-health-joruney.webp',
            'assets/img/portfolio/macrocare/new-platform.jpg'
        ],
        altTexts: [
            'Macrocare Platform Logo',
            'Home Services',
            'Medical Help',
            'Medical Records',
            'Medical Tourism',
            'Health Journey Navigation',
            'New Platform Interface'
        ]
    },
    'logistics-erp': {
        id: 'logistics-erp',
        title: 'Logistics Management Platform (ERP)',
        category: 'Logistics',
        filter: 'filter-logistics',
        technologies: 'Enterprise resource planning system',
        projectDate: '2023',
        role: 'Full-Stack Developer',
        teamSize: 'Team Project',
        company: 'Light Logistics',
        website: '#',
        description: 'A comprehensive enterprise resource planning system designed specifically for logistics companies to manage operations, inventory, and supply chain processes.',
        features: [
            'Freight Services: Complete freight management and tracking',
            'Import/Export Management: Streamlined international trade processes',
            'Multimodal Transport: Support for various transportation methods',
            'Trusted Partnerships: Integration with trusted logistics partners',
            'Stock Management: Advanced inventory and warehouse management'
        ],
        technologies: [
            'ERP Systems',
            'Supply Chain Management',
            'Inventory Management',
            'Transportation Logistics',
            'Database Design',
            'API Integration'
        ],
        impact: 'This ERP system optimizes logistics operations and improves supply chain efficiency, demonstrating expertise in enterprise software development and logistics management.',
        images: [
            'assets/img/portfolio/light-logistics/logo.png',
            'assets/img/portfolio/light-logistics/freight-services.jpg',
            'assets/img/portfolio/light-logistics/import-and-export.jpg',
            'assets/img/portfolio/light-logistics/multimodal-transport.jpg',
            'assets/img/portfolio/light-logistics/trusted-by-2.jpg',
            'assets/img/portfolio/light-logistics/trusted-by.jpg',
            'assets/img/portfolio/light-logistics/why-choose-us.jpg',
            'assets/img/portfolio/light-logistics/your-all-in-one.jpg',
            'assets/img/portfolio/light-logistics/your-stock-our-priority.jpg'
        ],
        altTexts: [
            'Light Logistics Logo',
            'Freight Services',
            'Import and Export',
            'Multimodal Transport',
            'Trusted Partners',
            'Trusted By',
            'Why Choose Us',
            'All-in-One Solution',
            'Stock Management Priority'
        ]
    },
    'hayah-caravan': {
        id: 'hayah-caravan',
        title: 'Hayah Caravan Healthcare Information System (HIS)',
        category: 'Healthcare',
        filter: 'filter-healthcare',
        technologies: 'Healthcare information management',
        projectDate: '2023',
        role: 'Full-Stack Developer',
        teamSize: 'Team Project',
        company: 'Hayah Caravan',
        website: '#',
        description: 'A specialized healthcare information system designed for mobile medical units and remote healthcare delivery, supporting humanitarian medical missions.',
        features: [
            'Mobile Healthcare: Support for mobile medical units and remote clinics',
            'Patient Records: Comprehensive patient information management',
            'Medical Missions: Specialized tools for humanitarian medical missions',
            'Data Sponsorship: Integration with DATA C sponsorship programs',
            'Honor Recognition: System for tracking and recognizing medical contributions'
        ],
        technologies: [
            'Healthcare Information Systems',
            'Mobile Healthcare',
            'Patient Management',
            'Medical Records',
            'Data Integration',
            'Humanitarian Systems'
        ],
        impact: 'This HIS system supports critical healthcare delivery in remote areas and humanitarian missions, demonstrating expertise in healthcare technology and social impact solutions.',
        images: [
            'assets/img/portfolio/hayah-caravan/logo.jpg',
            'assets/img/portfolio/hayah-caravan/cover.jpg',
            'assets/img/portfolio/hayah-caravan/datac-as-sponsor.jpg',
            'assets/img/portfolio/hayah-caravan/honor.jpeg'
        ],
        altTexts: [
            'Hayah Caravan Logo',
            'Hayah Caravan Cover',
            'DATA C as Sponsor',
            'Honor Recognition'
        ]
    },
    'i2-operators': {
        id: 'i2-operators',
        title: 'i2 Operators Website',
        category: 'Platform',
        filter: 'filter-platform',
        technologies: 'Webflow CMS, Bootstrap, jQuery',
        projectDate: '2023',
        role: 'Frontend Developer',
        teamSize: 'Team Project',
        company: 'i2 Operators',
        website: '#',
        description: 'A modern business website built for i2 Operators, showcasing their services and expertise in business operations and consulting.',
        features: [
            'Modern Design: Clean and professional website design',
            'CMS Integration: Webflow CMS for easy content management',
            'Responsive Layout: Mobile-first responsive design',
            'Service Showcase: Comprehensive service and expertise presentation',
            'Startup Advice: Specialized content for startup guidance'
        ],
        technologies: [
            'Webflow CMS',
            'Bootstrap',
            'jQuery',
            'Responsive Design',
            'Content Management',
            'Frontend Development'
        ],
        impact: 'This website effectively showcases i2 Operators\' services and expertise, demonstrating skills in modern web development and content management systems.',
        images: [
            'assets/img/portfolio/i2-operators/i2-logo.avif',
            'assets/img/portfolio/i2-operators/startup-advice.jpeg'
        ],
        altTexts: [
            'i2 Operators Logo',
            'Startup Advice Content'
        ]
    },
    'pikaboom': {
        id: 'pikaboom',
        title: 'PikaBoom',
        category: 'Platform',
        filter: 'filter-platform',
        technologies: 'Innovative web platform',
        projectDate: '2023',
        role: 'Full-Stack Developer',
        teamSize: 'Team Project',
        company: 'PikaBoom',
        website: '#',
        description: 'An innovative web platform featuring modern design and functionality, showcasing creative web development and user experience design.',
        features: [
            'Innovative Design: Creative and modern user interface',
            'Gallery System: Advanced image and content gallery',
            'User Experience: Optimized for user engagement and interaction',
            'Modern Technologies: Built with cutting-edge web technologies',
            'Scalable Architecture: Designed for growth and expansion'
        ],
        technologies: [
            'Modern Web Development',
            'User Interface Design',
            'Gallery Systems',
            'User Experience',
            'Frontend Technologies',
            'Responsive Design'
        ],
        impact: 'This platform demonstrates expertise in creative web development and modern user experience design, showcasing innovative approaches to web application development.',
        images: [
            'assets/img/portfolio/pikaboom/logo.jpeg',
            'assets/img/portfolio/pikaboom/gallery.jpg'
        ],
        altTexts: [
            'PikaBoom Logo',
            'PikaBoom Gallery'
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}

console.log('Portfolio data loaded successfully:', Object.keys(window.portfolioData));
