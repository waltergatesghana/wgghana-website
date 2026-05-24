export interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
}

export interface TeamSection {
  title: string;
  members: TeamMember[];
}

export const teamSections: TeamSection[] = [
  {
    title: "CHIEF EXECUTIVE OFFICER",
    members: [
      {
        name: "MR. SOLOMON K. ANDOH",
        role: "CEO",
        image: "/andoh2.png",
        description: "Visionary leader with over 15 years of experience in technology and business transformation, driving innovation and strategic growth.",
        linkedin: "https://www.linkedin.com/in/solomon-andoh-36348a29",
        twitter: "https://twitter.com/solomonandoh",
        email: "solomon.andoh@company.com",
      },
    ],
  },
  {
    title: "Management Team",
    members: [
      {
        name: "MR. KAKRA KWABI ADISI",
        role: "Head of Business Development",
        image: "/Kakra.png",
        description: "Strategic operations expert with proven track record in streamlining processes and optimizing business efficiency across multiple sectors.",
        linkedin: "https://www.linkedin.com/in/kakra-adisi-88901737/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BvjlrCNQDQPWqnFvvsJDv1A%3D%3D",
        twitter: "https://twitter.com/kakraadisi",
        email: "kakra.adisi@company.com",
      },
      {
        name: "MR. RAYMOND HARRY OKITY",
        role: "Head of Human Resources & Administration",
        image: "/Okity.png",
        description: "Seasoned finance professional with expertise in financial planning, risk management, and administrative excellence.",
        linkedin: "https://www.linkedin.com/in/raymond-okity-a55367108/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B0JcwhN%2FiQfO4TOz8rHCnWQ%3D%3D",
        twitter: "https://twitter.com/raymondokity",
        email: "raymond.okity@company.com",
      },
      {
        name: "MR. EUNAS KOFI ESHUN",
        role: "HEAD, LEGAL AFFAIRS",
        image: "/unas.png",
        description: "Accomplished legal counsel specializing in corporate law, compliance, and regulatory frameworks with deep industry knowledge.",
        linkedin: "https://www.linkedin.com/in/eunas-eshun-522b46137",
        twitter: "https://twitter.com/eunaseshun",
        email: "eunas.eshun@company.com",
      },
      {
        name: "MR. SIDNEY ASHONG",
        role: "Head of Business Operations",
        image: "/sydney.png",
        description: "Business Operations Consultant with over 10 years of cross-industry experience in operations, supply chain, technical sales, and business development. Skilled in supporting startups, growth-stage, and turnaround businesses by implementing systems that improve efficiency, control, and long-term performance. Known for a hands-on approach to stabilizing operations, optimizing processes, and aligning execution with strategic goals.",
        linkedin: "https://www.linkedin.com/in/sidneyashong/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BJljJuKJmSNiCvqJFk%2FA3yA%3D%3D",
      },
      {
        name: "MR. ISAAC BOAKYE-MANU",
        role: "Head of I.T",
        image: "/isaac.png",
        description: "Software engineer passionate about building impactful digital solutions and leading technology-driven change. With experience in full-stack development and a strong foundation in IT, he is focused on bridging technical execution with strategic leadership. Through his work and community initiatives, he is committed to driving innovation and empowering digital transformation in Ghana.",
        linkedin: "https://www.linkedin.com/in/i-bm/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BwC3vj7dDSz6BQFynb7uOGg%3D%3D",
      },
    ],
  },

  // {
  //   title: "Business Management",
  //   members: [
  //     {
  //       name: "MR. KAKRA KWABI ADISI",
  //       role: "CHIEF OPERATIONS OFFICER",
  //       image: "/kakra.jpg",
  //       description: "Strategic operations expert with proven track record in streamlining processes and optimizing business efficiency across multiple sectors.",
  //       linkedin: "https://linkedin.com/in/kakraadisi",
  //       twitter: "https://twitter.com/kakraadisi",
  //       email: "kakra.adisi@company.com",
  //     },
  //     {
  //       name: "MS. REJOICE EMEFA TENU",
  //       role: "BUSINESS DEVELOPMENT OFFICER",
  //       image: "/blog_admin.jpg",
  //       description: "Dynamic business developer focused on identifying growth opportunities and building strategic partnerships to expand market reach.",
  //       linkedin: "https://linkedin.com/in/rejoicetenu",
  //       twitter: "https://twitter.com/rejoicetenu",
  //       email: "rejoice.tenu@company.com",
  //     },
  //   ],
  // },

  // {
  //   title: "Technical Team",
  //   members: [
  //     {
  //       name: "Chris Werner",
  //       role: "Software Engineer",
  //       image: "/team3.jpeg",
  //       description: "Innovative software engineer passionate about building scalable solutions and implementing cutting-edge technologies.",
  //       linkedin: "https://linkedin.com/in/chriswerner",
  //       twitter: "https://twitter.com/chriswerner",
  //       email: "chris.werner@company.com",
  //     },
  //     {
  //       name: "Amanda Welsh",
  //       role: "Web Designer",
  //       image: "/team1.jpeg",
  //       description: "Creative web designer with an eye for aesthetics and user experience, crafting beautiful and functional digital experiences.",
  //       linkedin: "https://linkedin.com/in/amandawelsh",
  //       twitter: "https://twitter.com/amandawelsh",
  //       email: "amanda.welsh@company.com",
  //     },
  //   ],
  // },
  
  // {
  //   title: "Human Resources",
  //   members: [
  //     {
  //       name: "MS. RAMATU ISSAH",
  //       role: "EXECUTIVE ASSISTANT",
  //       image: "/rama.png",
  //       description: "Highly organized executive assistant with exceptional multitasking abilities, ensuring smooth operations and effective leadership support.",
  //       linkedin: "https://linkedin.com/in/ramatuissah",
  //       twitter: "https://twitter.com/ramatuissah",
  //       email: "ramatu.issah@company.com",
  //     },
  //   ],
  // },
];