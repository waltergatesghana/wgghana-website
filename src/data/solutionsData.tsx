export interface Solution {
  id?: number;
  name: string;
  description: string;
  link: string;
  image: string;
  category?: string;
  longDescription?: string;
  features?: string[];
  benefits?: string[];
  tryLink?: string;
}

export const solutionsSections = [
  {
    title: "Our Featured products and Solutions",
    solutions: [
      {
        id: 1,
        name: "Falcon Pay",
        description: "A secure, user-friendly digital payment platform with seamless bank and wallet integration.",
        category: "Digital Payments",
        longDescription: "Falcon Pay is a comprehensive digital payment platform designed to deliver secure, efficient, and seamless transactions. With seamless bank and wallet integration, we power financial transactions with cutting-edge technology.",
        link: "https://falconpayglobal.com/",
        tryLink: "https://falconpayglobal.com/",
        image: "/falconpay.png",
        features: [
          "Seamless Bank Integration",
          "Multi-wallet Support",
          "Real-time Transaction Processing",
          "Advanced Security Features",
          "Mobile & Web Platforms",
          "API Integration Solutions",
          "Transaction Monitoring Dashboard"
        ],
        benefits: [
          "Secure and reliable transactions",
          "Reduced payment processing time",
          "Enhanced customer experience",
          "Increased transaction volume",
          "Fraud prevention systems",
          "24/7 customer support"
        ]
      },
      {
        id: 2,
        name: "Falcon Connect",
        description: "Seamless global payment integration for businesses with payment cards, USSD, mobile money, and instant settlements.",
        category: "Payment Gateway",
        longDescription: "Falcon Connect is a flagship innovation enabling individuals, SMEs, and enterprises to accept payments from anywhere in the world. Whether through cards (local, regional, or international), USSD Short Codes, mobile money, or other digital payment channels, we simplify the way you receive funds. Experience speed, reliability, and convenience, all through one unified platform designed to scale with your business. Our mission is to bridge the gap between businesses and customers through secure, instant, and accessible digital payment systems.",
        link: "https://falconpayglobal.com/",
        tryLink: "https://falconpayglobal.com/",
        image: "/falconconnect.png",
        features: [
          "Payment Integration for Cards, Mobile Money, and Wallets",
          "Bulk SMS Solutions for Customer Engagement",
          "USSD Short Code Solutions (e.g. *716#)",
          "Global Payment Acceptance",
          "Unified Platform Management",
          "Instant Settlement",
          "24/7 Expert Support"
        ],
        benefits: [
          "Global reach for international payments",
          "Unified platform for all payment channels",
          "Instant and secure fund settlement",
          "Empowers SMEs and digital startups",
          "Advanced encryption and compliance standards",
          "Seamless API and plugin integration"
        ]
      },
      {
        id: 3,
        name: "FlexiPhones",
        description: "Digital marketplace simplifying smartphone access through hire-purchase arrangements with trusted vendors.",
        category: "E-Commerce",
        longDescription: "FlexiPhones is a digital platform designed to simplify access to smartphones through hire-purchase arrangements. The platform connects customers with trusted vendors offering flexible payment plans on top smartphone brands. It provides a seamless and transparent system for browsing vendors and exploring available phones. FlexiPhones bridges the gap between individuals who need smartphones but cannot pay upfront and vendors struggling to reach hire-purchase customers, transforming smartphone accessibility through a trusted digital marketplace.",
        link: "https://portal.flexiphones.app",
        tryLink: "https://portal.flexiphones.app",
        image: "/flexi.png",
        features: [
          "Vendor Directory with Verified Sellers",
          "Comprehensive Phone Catalogue",
          "Advanced Search & Filter Tools",
          "Easy Vendor Contact Access",
          "Favorites and Saved Items",
          "Flexible Payment Plans",
          "User-friendly Interface"
        ],
        benefits: [
          "Access to trusted vendors",
          "Wide variety of phone options",
          "Convenient marketplace experience",
          "Transparent pricing and offers",
          "Flexible payment arrangements",
          "Seamless browsing and comparison"
        ]
      },
      {
        id: 4,
        name: "WG COMMODITIES",
        description: "A hire-purchase platform that gives informal sector businesses access to home appliances and consumer goods on credit.",
        category: "Hire Purchase",
        longDescription: "WG Commodities leverages technology to provide consumer credit to self-employed businesses in the informal sector, beginning in the Greater Accra region of Ghana. The project is designed to meet the high demand for home appliances among petty traders and self-employed individuals by giving them the opportunity to purchase essential items on credit. Customers receive the product immediately and then repay daily or weekly over a chosen period, helping them support both business operations and quality of life.\n\nOur market survey and operational analysis show that software-driven registration, Know Your Customer (KYC) checks, and field sales coordination are essential to managing consumer credit efficiently. WG Commodities is built to formalize and streamline this process through a mobile app and USSD short code, enabling order management, cashless payment collection, and supplier collaboration.\n\nThe market is split into formal sector consumer credit, where salaries are deducted directly through employer agreements, and informal sector consumer credit, where businesses often wait until full repayment before receiving products. WG Commodities addresses this gap by serving the informal sector with a more practical, structured, and accessible credit model.",
        link: "#",
        tryLink: "#",
        image: "/wg-commodities.jpg",
        features: [
          "Mobile App and USSD Access",
          "Customer Registration and KYC Checks",
          "Order Management for Appliances and Goods",
          "Cashless Payment Collection",
          "Supplier Collaboration and Delivery Coordination",
          "Daily and Weekly Repayment Options",
          "Field Sales Agent Support"
        ],
        benefits: [
          "Gives customers immediate access to needed products",
          "Supports business growth for petty traders and self-employed buyers",
          "Reduces the burden of large upfront payments",
          "Formalizes consumer credit in the informal sector",
          "Improves payment security through cashless collections",
          "Creates a scalable credit process for Greater Accra and beyond"
        ]
      },
      {
        id: 5,
        name: "MY EASYDONATE",
        description: "Donation collection platform for individuals and organizations to raise funds securely.",
        category: "Crowdfunding",
        longDescription: "My EasyDonate is a donation collection platform designed to help individuals, communities, and organizations raise funds for personal causes, projects, and charitable initiatives. It simplifies giving and receiving funds through a user-friendly experience, enabling transparent fundraising, contribution tracking, and easy campaign sharing. The platform is built to support secure fundraising at both local and broader community levels.",
        link: "#",
        tryLink: "#",
        image: "/myeasydonate.png",
        features: [
          "Donation Campaign Creation",
          "Secure Fund Collection",
          "Contribution Tracking",
          "Campaign Sharing Tools",
          "Transparent Donation Records",
          "Support for Individuals and Organizations",
          "Simple User Experience"
        ],
        benefits: [
          "Makes fundraising easier",
          "Supports personal and organizational causes",
          "Improves transparency in collections",
          "Helps track contributions in real time",
          "Encourages wider donor participation",
          "Reduces fundraising complexity"
        ]
      },
      {
        id: 6,
        name: "The Informal Sector Empowerment Platform (ISEP)",
        description: "Innovative system for registration and management of informal sector associations with integrated cooperative services.",
        category: "Enterprise Management",
        longDescription: "The Informal Sector Empowerment Platform (ISEP) is an innovative software solution designed to streamline the registration and management of members within informal sector associations. This platform not only provides a unified database but also integrates cooperative services that ensure members can access welfare benefits such as pensions, insurance, loans, and business support services. Each registered member receives an RFID smart ID card linked to their cooperative account, enabling seamless contributions, transactions, and access to financial inclusion opportunities.",
        link: "https://isepafrica.com/",
        tryLink: "https://isepafrica.com/",
        image: "/isdbms.png",
        features: [
          "Centralized Member Data Management",
          "Co-operative Services and Shareholder Access",
          "Welfare Solutions (Pensions, Insurance, Health Coverage)",
          "RFID Smart ID Cards",
          "Digital Payment Solutions",
          "Microfinance and Savings (Susu) Accounts",
          "Business Development Services and Training"
        ],
        benefits: [
          "Financial inclusion for informal sector members",
          "Streamlined dues and contribution collection",
          "Access to welfare and insurance benefits",
          "Seamless digital transactions",
          "Reduced administrative overhead",
          "Enhanced business capacity through training"
        ]
      },
      {
        id: 7,
        name: "TailorLink",
        description: "Comprehensive management solution for tailors and fashion designers to streamline operations and boost productivity.",
        category: "Business Management",
        longDescription: "TailorLink is a comprehensive management solution designed for tailors, dressmakers, and fashion designers to streamline business operations by combining order management, customer tracking, and reporting into one easy-to-use platform. The TailorLink system is built to simplify workflow, enhance productivity, and improve customer service, serving both individual tailors and large fashion studios with tools that help teams stay organized and efficient.",
        link: "https://tailorlink.app",
        tryLink: "https://tailorlink.app",
        image: "/tailorlinks.png",
        features: [
          "Centralized Order Management Dashboard",
          "Customer Management with Profiles",
          "Measurement Records and History Tracking",
          "Garment Details and Due Date Management",
          "Business Performance Reporting",
          "Sales and Order Statistics",
          "Customer Analytics and Insights"
        ],
        benefits: [
          "Streamlined workflow and operations",
          "Enhanced team productivity",
          "Improved customer satisfaction",
          "Better business visibility",
          "Time-saving automation",
          "Scalable for individual tailors and studios"
        ]
      }
    ]
  }
];