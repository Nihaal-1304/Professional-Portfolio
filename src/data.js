// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the whole portfolio.
//  Leave any `url` as '' and that button is hidden automatically.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Mohammed Nihaal S M',
  initials: 'MN',
  role: 'Java Full Stack Developer',
  location: 'Erode, Tamil Nadu, India',
  relocate: 'Open to relocate across India',
  email: 'mohammednihaal436@gmail.com',
  phone: '+91 95977 25060',
  phoneHref: '+919597725060',
  // Paste your real links here 👇
  github: '',
  linkedin: '',
  resume: '', // e.g. '/Mohammed-Nihaal-Resume.pdf' (put the PDF in /public)
  headline: 'Java full-stack developer who ships secure, reliable web apps.',
  intro:
    'Entry-level developer with a B.Sc. in Computer Science (2025). I build full-stack applications with Java, Spring Boot, React and MySQL — with JWT authentication, role-based access control, payment integration and transaction-safe database design.',
  about: [
    'I enjoy the parts of software that have to be right: who is allowed to do what, whether a payment went through exactly once, and whether two people withdrawing at the same moment can break the books.',
    'My projects cover the full path from a React interface to a Spring Boot or ASP.NET Core API and a relational database, deployed to the cloud. I’m looking for a junior developer role where I can contribute to real-world projects and grow quickly.',
  ],
}

export const stats = [
  { value: '4', label: 'Projects built' },
  { value: '2', label: 'Live deployments' },
  { value: '2025', label: 'B.Sc. Computer Science' },
]

export const skills = [
  { group: 'Languages', icon: 'code', items: ['Java', 'JavaScript', 'SQL'] },
  { group: 'Frontend', icon: 'layers', items: ['React.js', 'HTML', 'CSS'] },
  {
    group: 'Backend',
    icon: 'server',
    items: ['Spring Boot', 'Spring Security', 'Web API', 'JDBC', 'Hibernate'],
  },
  {
    group: 'Database & ORM',
    icon: 'database',
    items: ['MySQL', 'SQL Server', 'Entity Framework Core'],
  },
  {
    group: 'Tools & Deployment',
    icon: 'tool',
    items: ['Git', 'GitHub', 'VS Code', 'TiDB Cloud', 'Render', 'Vercel', 'Postman'],
  },
  {
    group: 'Concepts',
    icon: 'shield',
    items: ['OOP', 'DBMS', 'REST APIs', 'JWT Authentication', 'Role-Based Access Control'],
  },
]

export const projects = [
  {
    title: 'Foodie Hub',
    subtitle: 'Online Food Ordering Platform',
    kind: 'Full-stack · Live',
    summary:
      'Customer and admin ordering platform with secure auth, Razorpay payments and end-to-end order tracking.',
    points: [
      'Built a full-stack food ordering platform with customer and admin interfaces, including food and category management.',
      'Implemented JWT authentication, role-based access control (customer and admin) and REST APIs for food management, cart, checkout and order tracking.',
      'Integrated Razorpay payments with persistent cart and order management; deployed on Render with a cloud-hosted database.',
    ],
    stack: ['React', 'Java', 'Spring Boot', 'Spring Security', 'MySQL', 'REST API'],
    links: [{ label: 'Live project', url: 'https://foodiehub-frontend-uk4j.onrender.com/' }],
    featured: true,
  },
  {
    title: 'SSA',
    subtitle: 'Academy Management & Student Portal',
    kind: 'Full-stack · Live',
    summary:
      'Admin and student portals covering students, staff, courses, branches and fee tracking.',
    points: [
      'Developed Admin and Student portals with student, staff, course and branch management.',
      'Implemented REST APIs, JWT authentication and OTP-based student activation.',
      'Built fee tracking, payment history and Razorpay payment integration (in progress).',
      'Automated student ID generation and enrollment notifications.',
    ],
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'JWT', 'Razorpay'],
    links: [{ label: 'Live project', url: 'https://ssa-admin-frontend.onrender.com/' }],
    links: [{ label: 'Live project', url: 'https://ssa-student-frontend.onrender.com/' }],
  },
  {
    title: 'Digital Bank Account Ledger',
    subtitle: 'Transaction-safe banking API',
    kind: 'Full-stack · Open source',
    summary:
      'An immutable-ledger banking app that stays correct under concurrent withdrawals.',
    points: [
      'Built a full-stack banking ledger with ASP.NET Core Web API and SQL Server, using an immutable transaction model and dynamically calculated balances.',
      'Implemented overdraft prevention with serializable database transactions to avoid race conditions during concurrent withdrawals.',
      'Added input sanitization, FluentValidation and centralized exception-handling middleware for data integrity and reliable error handling.',
    ],
    stack: ['ASP.NET Core', 'C#', 'Entity Framework Core', 'SQL Server', 'JavaScript'],
    links: [{ label: 'View on GitHub', url: 'https://github.com/Nihaal-1304/digital-bank-ledger', icon: 'github' }],
  },
  {
    title: 'Laser-Based Intrusion Detection',
    subtitle: 'with GSM SMS Alert',
    kind: 'Hardware · Embedded',
    summary:
      'An Arduino security system that texts you the moment a laser beam is broken.',
    points: [
      'Built a security system that detects laser-beam interruptions with an LDR sensor and sends SMS alerts through a GSM module.',
      'Handled sensor calibration, serial communication and hardware interfacing, with buzzer, LED and I2C LCD status display.',
    ],
    stack: ['Arduino UNO', 'LDR Sensor', 'GSM 900A', 'I2C LCD'],
    links: [],
    wide: true,
  },
]

export const education = [
  {
    title: 'B.Sc. Computer Science',
    place: 'Kongu Arts and Science College, Erode',
    score: 'CGPA 7.53',
    period: 'Jul 2022 – May 2025',
  },
  {
    title: 'Higher Secondary (Class XII)',
    place: 'Al Ameen Matriculation Higher Secondary School, Erode',
    score: '74%',
    period: 'Jun 2021 – May 2022',
  },
  {
    title: 'SSLC (Class X)',
    place: 'Al Ameen Matriculation Higher Secondary School, Erode',
    score: '89.6%',
    period: 'May 2019 – Mar 2020',
  },
]

export const activities = [
  { title: 'TCS National Qualifier Test (NQT)', detail: 'Score 57.84%' },
  { title: 'Cloud Computing', detail: 'Value Added Course' },
  { title: 'NCC – C Certificate', detail: 'Grade A (2025)' },
  { title: 'NSS Volunteer', detail: 'Service Management' },
  { title: 'English Typewriting', detail: 'Junior Level' },
]
