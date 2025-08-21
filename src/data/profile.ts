export type ProjectLink = { label: string; href: string };

export const profile = {
  name: 'Srikanth Ramavath',
  role: 'Final-year B.Tech CSE · Aspiring Software Developer',
  location: 'Basar, Telangana',
  email: 'ramavathsrikanth20@gmail.com',
  phone: '+91 9182690079',
  avatarUrl: '/file_00000000db5061f5bdcf0337d6116d08.png',
  // Optional: provide a 2x (high-DPI) avatar for sharper display on retina screens
  avatar2xUrl: '/file_00000000db5061f5bdcf0337d6116d08.png',
  resumeUrl: 'https://drive.google.com/uc?export=download&id=1wiFWWqK75QXBfjnfc84anykxfJixSx4y',
  bio: `Aspiring software developer and final-year B.Tech student with a strong foundation in programming, data structures, and problem-solving. Seeking an entry-level role in a forward-thinking company where I can contribute to real-world software projects, continuously learn new technologies, and build impactful solutions.`,
  social: {
    linkedin: 'https://www.linkedin.com/in/srikanth-ramavath-06aa84281/',
    github: 'https://github.com/Srikanth11711',
    gfg: 'https://www.geeksforgeeks.org/user/ramavathsrwpjg/',
    leetcode: 'https://leetcode.com/u/fC4HQ6R1jq/',
    codeforces: '',
    codechef: 'https://www.codechef.com/users/ramavathsrikan',
    twitter: ''
  },
  education: [
    { degree: 'B.Tech in Computer Science', school: 'RGUKT BASAR', period: '2022 – Present', grade: 'CGPA: 8.84' },
    { degree: 'Intermediate (10+2)', school: 'RGUKT BASAR', period: '2020 – 2022', grade: 'CGPA: 8.54' },
    { degree: '10th Grade (SSC)', school: 'Z.P.H.S - Injapur', period: '2020', grade: 'CGPA: 10' }
  ],
  internships: [
    { company: 'Adjoint Technologies', role: 'Backend Development Intern', period: 'May 2025 – Jul 2025 · Offline', description: 'Built Django backend with full CRUD using MVT architecture and Django REST Framework (routing, serialization).', logo: '', certificateUrl: 'https://drive.google.com/file/d/1mULeV-vPyVNvZHAVM3e-zeaygrwcnsZX/view' },
    { company: 'SURE Trust', role: 'Full Stack Web Development Intern', period: 'Apr 2025 – Present · Remote', description: 'Designed and developed a scalable social media platform with modern UX, real-time communication via WebSockets, and secure auth/session management.', logo: '' }
  ],
  skills: {
    languages: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
    frameworks: ['React', 'Node.js', 'Express.js', 'Django', 'Bootstrap', 'Tailwind CSS'],
    tools: ['Git', 'GitHub', 'Postman', 'Jupyter Notebook', 'VS Code', 'Render'],
    databases: ['MongoDB', 'MySQL']
  },
  codingProfiles: [
    { platform: 'LeetCode', username: 'fC4HQ6R1jq', url: 'https://leetcode.com/u/fC4HQ6R1jq/' },
    { platform: 'GeeksforGeeks', username: 'ramavathsrwpjg', url: 'https://www.geeksforgeeks.org/user/ramavathsrwpjg/' },
    { platform: 'CodeChef', username: 'ramavathsrikan', url: 'https://www.codechef.com/users/ramavathsrikan' }
  ],
  projects: [
    {
      title: 'Buddies – Social Media Platform',
      description: 'Feature-rich social media app with real-time chat, stories/posts, likes, comments, friend system, profile updates, search; JWT auth, password encryption, Cloudinary media, deployed on AWS EC2.',
      image: 'https://placehold.co/800x500',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
      links: [
        { label: 'Live', href: 'http://43.204.143.168:5173/' },
        { label: 'GitHub', href: 'https://github.com/Srikanth11711/smShows-Deploy' }
      ] as ProjectLink[]
    },
    {
      title: 'Movie Ticket Booking Application',
      description: 'Dynamic movie booking platform with real-time seat selection, secure admin movie management (JWT), responsive UI, and email tickets via Sendinblue.',
      image: 'https://placehold.co/800x500',
      tags: ['React', 'JavaScript', 'HTML', 'CSS', 'JWT'],
      links: [
        { label: 'Live', href: 'https://quickshow.vercel.app/' },
        { label: 'GitHub', href: 'https://github.com/Srikanth11711/Socail-Media_Platform' }
      ] as ProjectLink[]
    },
    {
      title: 'E-BookStore Platform',
      description: 'Student-focused marketplace with advanced search and responsive design for academic book trading.',
      image: 'https://placehold.co/800x500',
      tags: ['React', 'HTML', 'CSS', 'MongoDB'],
      links: [
        { label: 'Live', href: 'https://estorerguktbasar.netlify.app/login' },
        { label: 'GitHub', href: 'https://github.com/Srikanth11711/E-Book-Store' }
      ] as ProjectLink[]
    }
    ,
    {
      title: 'Personal Task Manager App',
      description: 'Built a full-stack task manager app using the MERN stack with JWT-based auth, bcrypt password hashing, task CRUD, filtering (Completed/Pending), and a responsive UI with Tailwind CSS.',
      image: 'https://placehold.co/800x500',
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'JWT', 'bcrypt'],
      links: [
        { label: 'GitHub', href: 'https://github.com/Srikanth11711/Personal_Task_Manager' }
      ] as ProjectLink[]
    },
    {
      title: 'CRM System – Django Project',
      description: 'Built a full-featured CRM system using Django to manage teacher and student records with CRUD operations.',
      image: 'https://placehold.co/800x500',
      tags: ['Python', 'Django', 'SQLite', 'HTML', 'CSS'],
      links: [
        { label: 'GitHub', href: 'https://github.com/Srikanth11711/Django-CRM-' }
      ] as ProjectLink[]
    }
  ],
  achievements: [
    'Qualified GATE 2025 with AIR 34,915 in Computer Science & Information Technology',
    'Solved 400+ coding problems across CodeChef (ramavathsrikan), LeetCode (fC4HQ6R1jq), and GeeksforGeeks (ramavathsrwpjg)'
  ]
} as const;

export type Profile = typeof profile;


