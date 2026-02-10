export const clubInfo = {
  name: "Mobile Application Development Club (MADC)",
  college: "Kongu Engineering College",
  location: "Perundurai 638 052",
  established: "2020",
  description: "Empowering students to build innovative mobile applications and foster technological excellence in mobile development.",
  mission: "To provide a platform for students to learn, innovate, and excel in mobile application development through workshops, hackathons, and collaborative projects.",
  vision: "To become a leading student club in mobile application development, producing industry-ready developers and innovative solutions."
};

export const staff = {
  incharge: [
    {
      name: "Mr. A.P. Ponselvakumar",
      designation: "Assistant Professor (SLG)",
      department: "Information Technology",
      email: "ponselvakumar@kongu.edu",
      phone: "04294-220555",
      image: "https://via.placeholder.com/200"
    },
    {
      name: "Mrs. P. Vanitha",
      designation: "Assistant Professor",
      department: "Information Technology",
      email: "vanitha@kongu.edu",
      phone: "04294-220555",
      image: "https://via.placeholder.com/200"
    }
  ],
  patron: {
    name: "Dr. R. Parameshwaran",
    designation: "Principal",
    qualification: "M.E., Ph.D.",
    email: "principal@kongu.edu"
  },
  president: {
    name: "Dr. S. Anandamurugan",
    designation: "HOD / IT",
    qualification: "M.E., Ph.D.",
    email: "hod.it@kongu.edu"
  }
};

export const studentTeam = {
  secretary: {
    name: "Ms. M. Madhuvarshini",
    year: "IV",
    department: "CSE",
    email: "madhuvarshini@kongu.edu",
    phone: "9876543210",
    image: "https://via.placeholder.com/150"
  },
  jointSecretaries: [
    {
      name: "Mr. S. Mukil",
      year: "IV",
      department: "IT",
      email: "mukil@kongu.edu",
      phone: "9876543211",
      image: "https://via.placeholder.com/150"
    },
    {
      name: "Mr. N. Harish Kannan",
      year: "III",
      department: "CSE",
      email: "harish@kongu.edu",
      phone: "9876543212",
      image: "https://via.placeholder.com/150"
    }
  ],
  treasurer: {
    name: "Mr. R. Naveenkumar",
    year: "IV",
    department: "IT",
    email: "naveen@kongu.edu",
    phone: "9876543213",
    image: "https://via.placeholder.com/150"
  },
  jointTreasurers: [
    {
      name: "Ms. E. Swathi",
      year: "IV",
      department: "CSE",
      email: "swathi@kongu.edu"
    },
    {
      name: "Mr. G. Soorya",
      year: "III",
      department: "AIDS",
      email: "soorya@kongu.edu"
    }
  ],
  additionalSecretaries: [
    {
      name: "Ms. Harshitha Kannan",
      year: "IV",
      department: "CSE"
    },
    {
      name: "Mr. P. Yaswanth",
      year: "IV",
      department: "IT"
    },
    {
      name: "Ms. C. Subaharini",
      year: "III",
      department: "CSE"
    }
  ]
};

export const events = [
  {
    id: 1,
    name: "MADATHON 2K25",
    category: "Hackathon",
    date: "December 26-27, 2025",
    image: "https://via.placeholder.com/400x250",
    shortDescription: "24-hour Mobile App Development Hackathon",
    description: "MADATHON is our flagship 24-hour hackathon where students showcase their mobile app development skills. Teams compete to build innovative solutions addressing real-world problems.",
    participants2025: 150,
    participants2024: 120,
    participants2023: 95,
    chiefGuests2025: [
      {
        name: "Dr. Rajesh Kumar",
        designation: "CTO, TechVision Solutions",
        company: "TechVision Solutions"
      },
      {
        name: "Ms. Priya Sharma",
        designation: "Senior Developer Advocate",
        company: "Google India"
      }
    ],
    chiefGuests2024: [
      {
        name: "Mr. Arun Krishnan",
        designation: "VP Engineering",
        company: "Zoho Corporation"
      }
    ],
    chiefGuests2023: [
      {
        name: "Dr. Lakshmi Narayanan",
        designation: "Dean of Technology",
        company: "Anna University"
      }
    ],
    winners2025: [],
    winners2024: [
      {
        position: "1st Place",
        teamName: "CodeCrafters",
        members: ["Arun S", "Divya R", "Karthik M"],
        project: "HealthTrack - AI-powered Health Monitoring App",
        prize: "₹50,000"
      },
      {
        position: "2nd Place",
        teamName: "InnoTech",
        members: ["Priya K", "Rahul V", "Sneha P"],
        project: "EduConnect - Student Collaboration Platform",
        prize: "₹30,000"
      },
      {
        position: "3rd Place",
        teamName: "Tech Titans",
        members: ["Vijay L", "Meera S"],
        project: "GreenCity - Environmental Awareness App",
        prize: "₹20,000"
      }
    ],
    winners2023: [
      {
        position: "1st Place",
        teamName: "App Wizards",
        members: ["Suresh B", "Kavitha N", "Raj K"],
        project: "SmartFarm - Agriculture Management System",
        prize: "₹40,000"
      },
      {
        position: "2nd Place",
        teamName: "DevSquad",
        members: ["Anitha R", "Ganesh P"],
        project: "SafeRide - Women Safety App",
        prize: "₹25,000"
      }
    ]
  },
  {
    id: 2,
    name: "Gen-AI Workshop",
    category: "Workshop",
    date: "February 7, 2026",
    image: "https://via.placeholder.com/400x250",
    shortDescription: "Hands-on workshop on Generative AI in Mobile Apps",
    description: "An intensive workshop focusing on integrating Generative AI technologies into mobile applications. Learn about AI/ML models, APIs, and practical implementation.",
    participants2025: 0,
    participants2024: 85,
    participants2023: 60,
    chiefGuests2024: [
      {
        name: "Dr. Venkat Subramaniam",
        designation: "AI Research Scientist",
        company: "Microsoft Research India"
      }
    ],
    chiefGuests2023: [
      {
        name: "Prof. Ramesh Babu",
        designation: "Professor of AI",
        company: "IIT Madras"
      }
    ],
    winners2024: [
      {
        position: "Best Project",
        teamName: "AI Innovators",
        members: ["Harini S", "Prasad M"],
        project: "ChatBot Integration for E-commerce",
        prize: "Certificate of Excellence"
      }
    ],
    winners2023: []
  },
  {
    id: 3,
    name: "App-a-thon 2024",
    category: "Competition",
    date: "September 15-16, 2024",
    image: "https://via.placeholder.com/400x250",
    shortDescription: "Mobile App Design & Development Competition",
    description: "A competitive event focused on UI/UX design and rapid app development. Students create functional prototypes within 24 hours.",
    participants2024: 100,
    participants2023: 75,
    participants2022: 50,
    chiefGuests2024: [
      {
        name: "Mr. Karthik Subramanian",
        designation: "Lead Designer",
        company: "Flipkart"
      }
    ],
    chiefGuests2023: [
      {
        name: "Ms. Deepa Ramesh",
        designation: "UX Director",
        company: "PhonePe"
      }
    ],
    winners2024: [
      {
        position: "1st Place",
        teamName: "Design Masters",
        members: ["Lakshmi P", "Arjun K", "Nithya S"],
        project: "ShopEasy - AR Shopping Experience",
        prize: "₹35,000"
      },
      {
        position: "2nd Place",
        teamName: "UI Warriors",
        members: ["Manoj R", "Sowmya L"],
        project: "FitLife - Personalized Fitness App",
        prize: "₹20,000"
      }
    ],
    winners2023: [
      {
        position: "1st Place",
        teamName: "Creative Coders",
        members: ["Ravi T", "Pooja M"],
        project: "TravelMate - Trip Planning App",
        prize: "₹30,000"
      }
    ]
  },
  {
    id: 4,
    name: "Flutter Bootcamp",
    category: "Bootcamp",
    date: "July 10-12, 2024",
    image: "https://via.placeholder.com/400x250",
    shortDescription: "3-Day Intensive Flutter Development Training",
    description: "A comprehensive bootcamp covering Flutter framework from basics to advanced concepts. Participants build real-world applications.",
    participants2024: 120,
    participants2023: 90,
    chiefGuests2024: [
      {
        name: "Mr. Sanjay Patel",
        designation: "Flutter GDE",
        company: "Google Developer Expert"
      }
    ],
    winners2024: [
      {
        position: "Best App",
        teamName: "Flutter Fanatics",
        members: ["Akhil V", "Varsha K"],
        project: "QuizMaster - Interactive Learning App",
        prize: "Certificate & Goodies"
      }
    ]
  },
  {
    id: 5,
    name: "iOS Development Summit",
    category: "Summit",
    date: "March 20, 2024",
    image: "https://via.placeholder.com/400x250",
    shortDescription: "One-day summit on iOS app development with Swift",
    description: "Explore iOS app development using Swift and SwiftUI. Learn from industry experts about best practices and latest iOS features.",
    participants2024: 65,
    participants2023: 45,
    chiefGuests2024: [
      {
        name: "Mr. Arvind Krishnan",
        designation: "iOS Lead Developer",
        company: "Apple India"
      }
    ],
    winners2024: []
  }
];

export const contactInfo = {
  email: "Madcofficial2022@gmail.com",
  phone: "04294-220555",
  fax: "04294-220087",
  website: "www.kongu.ac.in",
  address: "Kongu Engineering College, Perundurai, Erode District, Tamil Nadu - 638 052",
  socialMedia: {
    instagram: "https://instagram.com/madc_kec",
    linkedin: "https://linkedin.com/company/madc-kec",
    twitter: "https://twitter.com/madc_kec",
    github: "https://github.com/madc-kec"
  }
};

export const achievements = [
  {
    year: "2024",
    title: "Best Student Club Award",
    description: "Recognized as the Best Technical Club by Anna University"
  },
  {
    year: "2023",
    title: "National Hackathon Winners",
    description: "Our team won 1st place at Smart India Hackathon"
  },
  {
    year: "2023",
    title: "Industry Collaboration",
    description: "Partnered with Google and Microsoft for training programs"
  }
];