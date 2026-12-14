import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    java,
    html,
    css,
    reactjs,
    python,
    MySql,
    mongodb,
    git,
    flutter,
    django,
    springboot,
    hibernate,
    docker,
    aws,
    githubActions,
    linux,
    maven,
    restApi,
    postman,
    intellij,
    xangars,
    otu,
    carrent,
    jobit,
    tripguide,
    photoshop,
} from "../assets";

const CAREER_START_YEAR = 2020;
const CAREER_START_MONTH = 7; // July 2020 (IST)

const getYearsOfExperience = () => {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "numeric",
    }).formatToParts(new Date());
    const currentYear = Number(parts.find((p) => p.type === "year")?.value);
    const currentMonth = Number(parts.find((p) => p.type === "month")?.value);
    const totalMonths = (currentYear - CAREER_START_YEAR) * 12 + (currentMonth - CAREER_START_MONTH);
    const years = Math.floor(totalMonths / 12);
    return `${years}+`;
};

export const pageTitles = {
    "/": "Sahil Rajput | Java Backend Developer",
    "/about": "About | Sahil Rajput",
    "/work": "Work Experience | Sahil Rajput",
    "/tech": "Tech Stack | Sahil Rajput",
    "/blogs": "Blogs | Sahil Rajput",
    "/contact": "Contact | Sahil Rajput",
};

export const navLinks = [
    {
        id: "/",
        title: "Home",
    },
    {
        id: "/about",
        title: "About",
    },
    {
        id: "/work",
        title: "Work",
    },
    {
        id: "/tech",
        title: "Tech",
    },
    {
        id: "/blogs",
        title: "Blogs",
    },
    {
        id: "/contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Backend Developer",
        description: "Designing scalable Java, Spring Boot & enterprise REST APIs.",
        icon: web,
    },
    {
        title: "Cloud & Deployment",
        description: "Managing Docker, AWS, Linux & production server releases.",
        icon: backend,
    },
    {
        title: "Technical Blogger",
        description: "Writing and sharing development insights on Hashnode.",
        icon: creator,
    },
    {
        title: "Continuous Learner",
        description: "Actively exploring AI/ML, React, and Flutter.",
        icon: mobile,
    },
];

const techStatuses = [
    {
        name: "Core",
        badgeClass: "text-[#c4b5fd] bg-[#915eff]/15 border-[#915eff]/30",
    },
    {
        name: "Working Knowledge",
        badgeClass: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
    },
    {
        name: "Learning",
        badgeClass: "text-sky-300 bg-sky-500/10 border-sky-400/30",
    },
];

const technologies = [
    // Backend
    {
        name: "Java",
        icon: java,
        category: "Backend",
        status: "Core",
    },
    {
        name: "Spring Boot",
        icon: springboot,
        category: "Backend",
        status: "Core",
    },
    {
        name: "Hibernate",
        icon: hibernate,
        category: "Backend",
        status: "Core",
    },
    {
        name: "REST APIs",
        icon: restApi,
        category: "Backend",
        status: "Core",
    },
    {
        name: "Maven",
        icon: maven,
        category: "Backend",
        status: "Core",
    },
    {
        name: "Python",
        icon: python,
        category: "Backend",
        status: "Core",
    },
    {
        name: "Django",
        icon: django,
        category: "Backend",
        status: "Learning",
    },
    // Databases
    {
        name: "MySQL",
        icon: MySql,
        category: "Databases",
        status: "Core",
    },
    {
        name: "MongoDB",
        icon: mongodb,
        category: "Databases",
        status: "Learning",
    },
    // Cloud & DevOps
    {
        name: "Linux",
        icon: linux,
        category: "Cloud & DevOps",
        status: "Core",
    },
    {
        name: "Docker",
        icon: docker,
        category: "Cloud & DevOps",
        status: "Working Knowledge",
    },
    {
        name: "AWS",
        icon: aws,
        category: "Cloud & DevOps",
        status: "Working Knowledge",
    },
    {
        name: "GitHub Actions",
        icon: githubActions,
        category: "Cloud & DevOps",
        status: "Working Knowledge",
    },
    // Tools & Design
    {
        name: "Git",
        icon: git,
        category: "Tools & Design",
        status: "Core",
    },
    {
        name: "IntelliJ IDEA",
        icon: intellij,
        category: "Tools & Design",
        status: "Core",
    },
    {
        name: "Postman",
        icon: postman,
        category: "Tools & Design",
        status: "Core",
    },
    {
        name: "Photoshop",
        icon: photoshop,
        category: "Tools & Design",
        status: "Core",
    },
    // Frontend & Mobile
    {
        name: "JavaScript",
        icon: javascript,
        category: "Frontend & Mobile",
        status: "Core",
    },
    {
        name: "HTML 5",
        icon: html,
        category: "Frontend & Mobile",
        status: "Core",
    },
    {
        name: "CSS 3",
        icon: css,
        category: "Frontend & Mobile",
        status: "Core",
    },
    {
        name: "React JS",
        icon: reactjs,
        category: "Frontend & Mobile",
        status: "Learning",
    },
    {
        name: "Flutter",
        icon: flutter,
        category: "Frontend & Mobile",
        status: "Learning",
    },
];

const aboutContent = {
    subtitle: "Introduction",
    title: "Overview.",
    bio: [
        `${getYearsOfExperience()} years experienced Java Backend Developer with a strong foundation in enterprise-level application development. Proficient in Java, Spring Framework, Spring Boot, Hibernate, and Python, with hands-on experience in Agile and Scrum workflows.`,
        "Passionate about writing clean, reliable, and scalable backend systems while continuously exploring emerging technologies including Artificial Intelligence, Machine Learning, React, and Flutter.",
    ],
    highlights: [
        {
            value: `${getYearsOfExperience()} Years`,
            label: "Backend Experience",
        },
        {
            value: "Java & Spring",
            label: "Enterprise APIs",
        },
        {
            value: "Cloud & CI/CD",
            label: "Docker · AWS · Linux",
        },
    ],
    interestsTitle: "Beyond Coding",
    interests: [
        {
            id: "blogging",
            title: "Blogging",
            description: "Writing and sharing engineering ideas and tech articles on",
            linkText: "Hashnode",
            href: "https://sahilrajput.hashnode.dev",
        },
        {
            id: "photoshop",
            title: "Photoshop",
            description: "Skilled in image editing, manipulation, and creating clean visual designs.",
        },
        {
            id: "gaming",
            title: "Gaming",
            description: "Avid gamer across single-player and multiplayer platforms.",
        },
    ],
    ctaLinks: [
        {
            label: "Explore Tech Stack",
            to: "/tech",
        },
        {
            label: "View Experience",
            to: "/work",
        },
        {
            label: "Read My Blogs",
            to: "/blogs",
        },
    ],
};

const experiences = [
    {
        title: "Java Developer",
        company_name: "OTU",
        icon: otu,
        iconBg: "#E6DEDD",
        date: "Dec 2021 - Present",
        points: [
            "Requirement Gathering",
            "Technical Discussion",
            "Ensure development conform with business goals",
            "Java APIs Development",
            "Identify and resolve any technical issues arising",
            "Conducting software analysis, programming, testing, and debugging",
            "Managing JAVA, Docker, AWS things",
            "Managing Stage/ Production Server Deployments",
            "Provide after production support as required"
        ],
    },
    {
        title: "Java Developer",
        company_name: "Xangars Infratech",
        icon: xangars,
        iconBg: "#383E56",
        date: "Feb 2021 - Dec 2021",
        points: [
            "Understanding of requirement",
            "Estimating efforts",
            "Designing architecture, development, unit testing of Java APIs",
            "Guiding quality testing team",
            "Releasing for User Acceptance testing",
            "supporting for UAT testing and finally making live"
        ],
    },
    {
        title: "Java Developer",
        company_name: "Xangars Solutions",
        icon: xangars,
        iconBg: "#E6DEDD",
        date: "July 2020 - Jan 2021",
        points: [
            "Understanding of requirement",
            "Estimating efforts",
            "Designing architecture, development, unit testing of Java APIs",
            "Guiding quality testing team",
            "Releasing for User Acceptance testing",
            "supporting for UAT testing and finally making live"
        ],
    },
];

const testimonials = [
    {
        testimonial:
            "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
        name: "Sara Lee",
        designation: "CFO",
        company: "Acme Co",
        image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
        testimonial:
            "I've never met a web developer who truly cares about their clients' success like Rick does.",
        name: "Chris Brown",
        designation: "COO",
        company: "DEF Corp",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
        testimonial:
            "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
        name: "Lisa Wang",
        designation: "CTO",
        company: "456 Enterprises",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
];

const projects = [
    {
        name: "Car Rent",
        description:
            "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "mongodb",
                color: "green-text-gradient",
            },
            {
                name: "tailwind",
                color: "pink-text-gradient",
            },
        ],
        image: carrent,
        source_code_link: "https://github.com/",
    },
    {
        name: "Job IT",
        description:
            "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "restapi",
                color: "green-text-gradient",
            },
            {
                name: "scss",
                color: "pink-text-gradient",
            },
        ],
        image: jobit,
        source_code_link: "https://github.com/",
    },
    {
        name: "Trip Guide",
        description:
            "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "supabase",
                color: "green-text-gradient",
            },
            {
                name: "css",
                color: "pink-text-gradient",
            },
        ],
        image: tripguide,
        source_code_link: "https://github.com/",
    },
];

const contactLinks = [
    {
        id: "email",
        label: "Email",
        value: "rajputsahil.2204@gmail.com",
        href: "mailto:rajputsahil.2204@gmail.com",
    },
    {
        id: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/rajputsahil",
        href: "https://www.linkedin.com/in/rajputsahil",
    },
    {
        id: "github",
        label: "GitHub",
        value: "github.com/sahilrajput-codes",
        href: "https://github.com/sahilrajput-codes",
    },
    {
        id: "hashnode",
        label: "Hashnode",
        value: "sahilrajput.hashnode.dev",
        href: "https://sahilrajput.hashnode.dev",
    },
    {
        id: "phone",
        label: "Phone",
        value: "+91 73598 80845",
        href: "tel:+917359880845",
    },
];

const blogConfig = {
    subtitle: "My Writing",
    title: "Blogs.",
    description:
        "Deep dives into backend development, Java, Spring Boot, APIs, databases, and scalable systems — live from Sahil's Terminal on Hashnode.",
    rssUrl: "https://sahilrajput.hashnode.dev/rss.xml",
    hashnodeHost: "sahilrajput.hashnode.dev",
    blogUrl: "https://sahilrajput.hashnode.dev",
};

export { services, aboutContent, blogConfig, technologies, techStatuses, experiences, testimonials, projects, contactLinks, getYearsOfExperience };