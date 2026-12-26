export const PROFILE = {
  name: "Chiranjeevi Karthik Chopperla",
  displayName: "Chiranjeevi Karthik",
  title: "AI/ML & Full-Stack Engineer | Web, App & Custom Software Development",
  location: "Eluru, Andhra Pradesh, India",
  email: "karthikchopperla007@gmail.com",
  linkedin: "https://www.linkedin.com/in/chiranjeevikarthik-chopperla-176834347/",
  youtube: "https://youtube.com/@growwise-i1i",
  youtubeName: "Growwise",
  youtubeViews: "113,700+",
  github: "",
  telegram: "",
  resume: "",
  summary:
    "Chiranjeevi Karthik Chopperla is an AI/ML and Full-Stack Engineer based in Eluru, Andhra Pradesh, India. He specializes in building AI-powered solutions, automating workflows with n8n, and developing end-to-end web applications, mobile apps, and custom software.",
};

// Top navigation shortcuts. target = planet id, or "home" to return to the full solar system.
export const QUICK_LINKS = [
  { label: "Explore Universe", target: "home" },
  { label: "About", target: "uranus" },
  { label: "Skills", target: "mercury" },
  { label: "Projects", target: "earth" },
  { label: "Experience", target: "mars" },
  { label: "Contact", target: "neptune" },
];

const skills = [
  "AI Agents", "Node.js", "React.js", "Artificial Intelligence", "Machine Learning",
  "Deep Learning", "Generative AI",
  "PyTorch", "TensorFlow", "LLM Evaluation",
  "Python", "JavaScript", "HTML", "CSS",
  "Next.js", "PostgreSQL", "MySQL", "MongoDB", "n8n",
];

const certifications = [
  "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional — Oracle",
  "Oracle Fusion AI Agent Studio Certified Foundations Associate — Oracle",
  "AI Agents Fundamentals — Hugging Face",
  "Artificial Intelligence Fundamentals — IBM SkillsBuild",
  "Introduction to Internet of Things — NPTEL (Score: 79%)",
  "Generative AI for All — Infosys Springboard",
  "Generative AI Capabilities and Potential Security Risks — Skillsoft",
];

export const ACHIEVEMENTS = [
  {
    title: "Startup Pitch Arena",
    detail: "National Level Competition Participation",
    organization: "National Institute of Technology Kurukshetra",
  },
  {
    title: "VEGACODE 2K25",
    detail: "National Level 24-Hour Hackathon Participation",
    organization: "Brainovision Solutions India Pvt. Ltd.",
  },
];

// Technical categories — Mercury and Uranus ke liye
export const TECH_CATEGORIES = [
  {
    name: "Programming",
    items: ["Python", "JavaScript", "HTML", "CSS"],
  },
  {
    name: "Frontend",
    items: ["React.js", "Next.js"],
  },
  {
    name: "Backend",
    items: ["REST APIs"],
  },
  {
    name: "AI and Machine Learning",
    items: ["PyTorch", "TensorFlow", "LLM Evaluation"],
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    name: "Automation",
    items: ["n8n"],
  },
  {
    name: "Core Concepts",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "End-to-End Software Development",
    ],
  },
];

// Extra Curricular Activities — Saturn ke liye
const extracurricularActivities = [
  {
    name: "Content & Technology",
    items: [
      "Growwise YouTube Channel",
      "AI and Technology Content",
      "Geopolitics Content",
    ],
  },
  {
    name: "Leadership",
    items: [
      "Google Student Ambassador",
      "E-Cell IIT Bombay Campus Ambassador",
      "Internshala Student Ambassador",
    ],
  },
  {
    name: "Entrepreneurship",
    items: [
      "Startup and Innovation Outreach",
      "Custom Software for Businesses",
      "Independent Project Delivery",
    ],
  },
  {
    name: "Operations",
    items: [
      "Inventory and Store Operations",
      "Billing and Supplier Coordination",
    ],
  },
];
export const PLANET_INFO = {
  mercury: {
    title: "Technical Skills",
    subtitle: "Languages, frameworks, databases and tools",
    teaser: `${skills.length} technologies stored here`,
    skills,
  },
  venus: {
    title: "Education",
    subtitle: "Engineering and academic background",
    teaser: "B.Tech AI & ML and school education",
    cgpa: null,
    entries: [
      { level: "Bachelor of Technology – Artificial Intelligence and Machine Learning", place: "Ramachandra College of Engineering (RCEE)", year: "September 2023–June 2027", highlight: "Final-year student" },
      { level: "Intermediate Education", place: "Government Junior College, Kotadibba, Eluru", year: "Passed", highlight: "606 out of 1000", referenceUrl: "https://www.justdial.com/Eluru/Government-J-R-College-Kotadibba-Road/9999P8812-8812-230625202138-M3J5_BZDET" },
      { level: "Class X", place: "Sri Krishna Devaraya Government High School", year: "Passout: 2021", highlight: "484 out of 600", referenceUrl: "https://www.google.com/search?kgmid=%2Fg%2F1pyqf21hv" },
    ],
  },
  earth: {
    title: "Projects",
    subtitle: "AI/ML, automation and custom business software",
    teaser: "AI solutions and business software",
    projects: [
      {
        title: "Neural Network From Scratch",
        subtitle: "Handwritten Digit Recognition",
        description: "A handwritten digit recognition project built using Python and NumPy. It implements a 64 → 32 → 16 → 10 neural network from scratch with forward propagation, ReLU, Softmax, cross-entropy loss, backpropagation and Adam optimization.",
        tech: ["Python", "NumPy", "JavaScript", "HTML5 Canvas", "CSS", "Scikit-learn"],
        live: "",
        github: "https://github.com/karthik-chopperla/Nerual",
        accuracy: "97.78%",
        features: [
          "97.78% test accuracy — 352 correct predictions out of 360 test images",
          "Interactive browser-based digit drawing",
          "Neuron activation, network connection and training progress visualization",
          "Weight changes across 45 recorded training epochs",
          "2,778 trainable parameters: 2,720 weights and 58 biases",
        ],
      },
      {
        title: "Budget Behavior Predictor",
        subtitle: "Web-Based Financial Analysis Application",
        description: "A web-based application developed using Python, Pandas, and Matplotlib to analyze personal spending habits. It processes expense data, visualizes monthly spending trends, and helps users understand their financial behavior through an interactive interface.",
        tech: ["Python", "Pandas", "Matplotlib"],
        live: "https://budget-behavior-predictor-zh2cvkxtwhgs95ayadocm7.streamlit.app/",
      },
      {
        title: "Yoga Pose Generator",
        subtitle: "Wellness and Yoga Recommendation Application",
        description: "A wellness application built with Python, NLP, and rule-based logic. It identifies user-described pain areas and recommends relevant yoga poses with guided instructions. It also supports multiple languages, making yoga recommendations more accessible to users with different language preferences.",
        tech: ["Python", "NLP", "Rule-Based Logic"],
        live: "https://yoga-pose-recommender-8yjfhzcefxubwdfqkkgwjc.streamlit.app/",
      },
      {
        title: "Surya Paints",
        subtitle: "E-Commerce Platform",
        description: "An e-commerce platform developed for a paint distributor using PHP, JavaScript, HTML, CSS, and MySQL. It features a product catalog, paint shade selection, shopping cart, order management, and an administrative dashboard. The platform also includes user authentication and database-backed order tracking, helping digitize the distributor's business operations. It was deployed to production.",
        tech: ["PHP", "JavaScript", "HTML", "CSS", "MySQL"],
        live: "",
      },
      {
        title: "School Management System",
        subtitle: "Full-Stack Web Application",
        description: "A full-stack application built using the MERN stack. It provides dedicated dashboards for administrators, teachers, and students. The system manages student profiles, attendance, academic marks, and fee records, with payment totals calculated from actual transactions. It also uses REST APIs and MongoDB to manage application data.",
        tech: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
        live: "",
      },
      {
        title: "Pharmacy Management System",
        subtitle: "Multi-Portal Pharmacy Application",
        description: "A multi-portal application built with PHP, MySQL, and JavaScript. It provides separate interfaces for administrators, suppliers, and patients, with features including point-of-sale billing, inventory management, batch tracking, purchase orders, and financial records. Security features include password hashing, CSRF protection, login attempt restrictions, session timeouts, and XSS prevention.",
        tech: ["PHP", "MySQL", "JavaScript"],
        live: "",
      },
    ],
  },
  mars: {
    title: "Experience",
    subtitle: "Internships, leadership and professional work",
    teaser: "Experience across AI, automation, technology and community leadership",
    role: "AI/ML & Full-Stack Engineer",
    company: "PROFESSIONAL EXPERIENCE",
    period: "Professional Journey",
    stack: "AI, Full-Stack Development and Automation",
    status: "Professional Journey",
    points: [
      "Google Student Ambassador — November 2026–Present",
      "Growwise Content Creator — October 2024–Present",
      "Assistant — Sri Srinivasa Kirana and General Store — May 2015–Present",
      "E-Cell, IIT Bombay Campus Ambassador — July 2026–November 2026",
      "Internshala Student Ambassador — January 2026–May 2026",
      "Mirai School of Technology Intern — January 2026–February 2026",
    ],
    experiences: [
      {
        role: "Google Student Ambassador",
        organization: "Google",
        period: "November 2026–Present",
        location: "Eluru, Andhra Pradesh, India",
        description: "Selected as a Google Student Ambassador to represent Google initiatives and encourage technology adoption and AI awareness among students. Engaged with the campus community and promoted opportunities to explore Google's technologies.",
      },
      {
        role: "Content Creator",
        organization: "Growwise",
        period: "October 2024–Present",
        detail: "113,700+ YouTube views",
        description: "Built Growwise into a YouTube channel with more than 113,700 views by independently researching, scripting, and publishing content about AI tools, emerging technologies, and geopolitics. Sustained consistent content creation while pursuing an engineering degree and made complex topics more accessible to viewers.",
      },
      {
        role: "Assistant – Store Operations",
        organization: "Sri Srinivasa Kirana and General Store",
        period: "May 2015–Present",
        location: "Eluru, Andhra Pradesh, India",
        description: "Supported the day-to-day operations of a family-run retail business for more than 10 years, managing inventory tracking, billing, and supplier coordination. Developed practical business understanding, analytical thinking, customer-handling abilities, and on-the-spot problem-solving skills.",
      },
      {
        role: "Campus Ambassador",
        organization: "E-Cell, IIT Bombay",
        period: "July 2026–November 2026",
        description: "Represented E-Cell IIT Bombay's entrepreneurship initiatives on campus, promoting startup awareness, innovation programs, and student engagement. Helped connect the student community with entrepreneurship opportunities.",
      },
      {
        role: "Student Ambassador",
        organization: "Internshala",
        period: "January 2026–May 2026",
        description: "Selected as an Internshala Student Ambassador to promote internship opportunities and skill-development programs among college students. Conducted campus outreach, encouraged student participation, and increased awareness of career-building opportunities.",
      },
      {
        role: "Intern",
        organization: "Mirai School of Technology",
        period: "January 2026–February 2026",
        description: "Engineered n8n workflows to automate repetitive cross-team processes, reducing manual effort by 30%. Deployed more than three AI agents integrated with live APIs to improve workflow reliability and reduce manual handoffs. Managed the automation development process from initial scoping through deployment within a two-month timeline.",
      },
    ],
  },
  jupiter: {
    title: "Certifications & Achievements",
    subtitle: "Learning milestones and recognition",
    teaser: `${certifications.length} certifications and achievements`,
    items: certifications,
  },
 saturn: {
  title: "Extra Curricular Activities",
  subtitle: "Social work, creativity, leadership and personal development",
  teaser: "Beyond academics — activities, interests and community contribution",
  categories: extracurricularActivities,
},
 uranus: {
  title: "Summary",
  subtitle: PROFILE.title,
  teaser: "My professional journey",
   summary: `Chiranjeevi Karthik Chopperla is an AI/ML and Full-Stack Engineer based in Eluru, Andhra Pradesh, India. He specializes in building AI-powered solutions, automating workflows with n8n, and developing end-to-end web applications, mobile apps, and custom software.

 On the AI side, I have deployed production-grade agentic AI systems, built LLM evaluation pipelines and engineered n8n automation workflows that cut manual effort by 30 percent.

 I work across multi-agent systems and Generative AI. On the development side, I build end-to-end custom software for businesses, including restaurant management systems, pharmacy software, school management platforms and exam portals with student, teacher and admin roles.

 I take projects from idea to deployment independently. Beyond engineering, I run Growwise, a YouTube channel with more than 113,700 views, covering AI, technology and geopolitics.

 I am currently open to AI/ML roles, as well as internship and full-time opportunities.`,

  facts: [
    // Keep your existing facts here
  ],
},
  neptune: {
    title: "Contact",
    subtitle: "Let's connect",
    teaser: "Email, LinkedIn, YouTube and resume",
  },
};

// The Sun = the Welcome page. Numbers are counted from the data above (nothing invented).
const PLANET_IDS = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];

PLANET_INFO.sun = {
  title: "Welcome",
  subtitle: "Welcome to Chiranjeevi Karthik Chopperla's Solar Universe",
  teaser: "Introduction & profile",
  greeting: "Welcome to Chiranjeevi Karthik Chopperla's Solar Universe.",
  intro: PROFILE.summary.split(/(?<=\.)\s/)[0],
  stats: [
    { value: PLANET_INFO.earth.projects.length, label: "Live projects" },
    { value: skills.length, label: "Technologies" },
    { value: certifications.length, label: "Certifications" },
    { value: 2027, label: "Expected graduation" },
  ],
 legend: PLANET_IDS.map((id) => ({
  id,
  name: id.charAt(0).toUpperCase() + id.slice(1),
  stores: PLANET_INFO[id].title,
  description: PLANET_INFO[id].teaser,
})),
};