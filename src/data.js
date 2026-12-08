export const profile = {
  name: "Kunal Mittal",
  title: "Software Engineer — Full-Stack, Cloud & AI/ML",
  subtitle: "B.E. Computer Science & Engineering, Chandigarh University (Batch of 2028)",
  email: "kunalmittal0124j@gmail.com",
  phone: "+91 62397 01223",
  location: "Chandigarh, India",
  linkedin: "https://www.linkedin.com/in/kunal-mittal-734794273/",
  github: "https://github.com/Kunal039",
  resume: "/Kunal_Mittal_Resume.pdf",
  photo: "/profile.jpeg",
  summary: [
    "I'm a Computer Science Engineering student at Chandigarh University with hands-on experience designing, building, deploying and monitoring full-stack, mobile and machine learning applications. My work includes an app published on the Google Play Store, an IEEE-published research paper and three published patents.",
    "I work mostly with Python, Java, JavaScript, React, Node.js, SQL and MongoDB, and I use CI/CD, Docker and cloud deployment to ship what I build. I'm looking for software engineering internships and entry-level roles in full-stack development, data and machine learning.",
  ],
};

export const education = [
  {
    degree: "B.E. Computer Science & Engineering",
    school: "Chandigarh University, Mohali, Punjab",
    period: "08/2024 – Present",
  },
  {
    degree: "Class XII",
    school: "Govt. Senior Secondary School, Gulabewala",
    period: "2024",
  },
  {
    degree: "Class X",
    school: "Little Flower Convent School, Muktsar",
    period: "2022",
  },
];

export const skills = [
  ["Programming languages", "Python, Java, JavaScript, C++, SQL"],
  [
    "Web & mobile",
    "React, React Native (Expo), Node.js, Express, Flask, FastAPI, REST APIs, JWT authentication",
  ],
  ["Databases", "MySQL, MongoDB Atlas, Supabase, Database Management Systems (DBMS)"],
  ["Data & AI/ML", "Machine Learning, Data Analytics, scikit-learn, Pandas"],
  [
    "DevOps & tools",
    "Git, GitHub, GitHub Actions (CI/CD), Docker, MLflow, DVC, Vercel, Prometheus, Grafana",
  ],
  [
    "Core CS",
    "Data Structures & Algorithms (LeetCode), Object-Oriented Programming, Design & Analysis of Algorithms",
  ],
];

export const projects = [
  {
    title: "WaitLess",
    subtitle: "Hospital & lab appointment and live-queue app",
    meta: "Published on the Google Play Store",
    stack: "React Native (Expo), Supabase, Razorpay",
    points: [
      "Built and published a mobile app that lets patients book doctors and lab tests, pay online, and track a live queue token with an estimated wait time.",
      "Implemented OTP login, role-based panels for patients, reception, lab staff and admins, real-time queue updates, and server-verified payments.",
    ],
  },
  {
    title: "VoltCast",
    subtitle: "MLOps electricity forecasting",
    meta: "Team project, sole developer",
    stack: "Python, Flask, React, MLflow, DVC, Docker",
    link: "https://voltcast-forecast.vercel.app",
    points: [
      "Built an end-to-end MLOps system that forecasts hourly household electricity use 1–48 hours ahead from 2M+ one-minute readings and flags peak-consumption hours.",
      "Deployed a Random Forest model with 22% lower error (MAE) than the baseline; the peak-hour classifier reaches 85.7% accuracy and 0.91 ROC-AUC.",
      "Automated CI/CD with GitHub Actions (DVC pipeline, quality gates, 11 tests, Docker build), deployed to Vercel and Docker Compose, and monitored with Prometheus, Grafana and data-drift detection.",
    ],
  },
  {
    title: "Nazar",
    subtitle: "On-device scam-call warning system",
    meta: "Code Yudh 2026 Hackathon, team lead",
    stack: "Python, FastAPI, WebSocket, Whisper, JavaScript PWA",
    link: "https://nazar-codevators.vercel.app",
    points: [
      "Led a 3-member team to build a tool that transcribes calls on-device with Whisper (~0.7 s per sentence) and warns users in Hindi, Punjabi or English of \"digital arrest\" scams.",
      "Caught 54/54 scripted scam test calls before money was requested and stayed quiet on 57/58 genuine calls; detector and privacy tests run in GitHub Actions on every change.",
    ],
  },
  {
    title: "Enrolla",
    subtitle: "Student management system",
    meta: "",
    stack: "MongoDB, Express, React, Node.js, JWT",
    link: "https://enrolla-app.vercel.app",
    points: [
      "Built a MERN business application with REST APIs, JWT authentication and role-based access (admin/staff), plus search, filtering, pagination and an analytics dashboard.",
      "Deployed on Vercel with Express as a serverless function and MongoDB Atlas, configured through environment variables.",
    ],
  },
];

export const publication = {
  title:
    "Hybrid Optical-ICT Sensor Fusion with Predictive AI for Cost-Effective Water Quality Management",
  authors: "R. Gupta, K. Mittal, S. Jain",
  venue: "MRIE-2026 (IEEE Conference)",
  date: "Published in IEEE Xplore, Nov 2026",
  link: "https://ieeexplore.ieee.org/document/11795345",
};

export const patents = [
  {
    title: "Compact, Foldable Tabletop Air Cooler with Dual Power Support",
    date: "05/09/2025",
  },
  {
    title:
      "Compact Hook-Based Self-Defense Device with Smart Tracking and Safety Features",
    date: "01/08/2025",
  },
  {
    title: "GPS Helmet for Two-Wheeler Riders",
    date: "14/03/2025",
  },
];

export const achievements = [
  {
    title: "Third Prize, Innovation Fair, Chandigarh University",
    when: "2025",
  },
  {
    title: "Bharti Airtel Scholarship, for academic excellence",
    when: "Oct 2024",
  },
];
