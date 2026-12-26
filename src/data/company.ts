export interface NavItem {
  label: string;
  href: string;
}

export interface BusinessCategory {
  title: string;
  tag: string;
  description: string;
}

export interface DirectorProfile {
  name: string;
  role: string;
  company: string;
  phone: string;
  phoneRaw: string;
  email: string;
  image: string;
  designation: string;
  headline: string;
  bio: string[];
  badges: string[];
}

export const COMPANY_DETAILS = {
  name: "New Link Technologies Bangalore Pvt. Ltd.",
  shortName: "New Link Technologies",
  tagline: "Connecting Values.",
  leadership: {
    director: "M.G. Girish",
    role: "Director",
    directors: [
      {
        name: "M.G. Girish",
        role: "Director",
        company: "New Link Technologies Bangalore Pvt. Ltd.",
        phone: "+91 95353 14141",
        phoneRaw: "+919535314141",
        email: "girish.mg@newlinktec.com",
        image: "/leadership/director-mg-girish.jpg",
        designation: "Director - Enterprise Solutions & Strategic Operations",
        headline: "Driven by Precision, Value, and Enduring Integrity",
        bio: [
          "M.G. Girish brings more than 15 years of industry leadership and hands-on engineering expertise in enterprise IT systems, modular data centre integration, campus optical fiber networks, and public-sector EPC execution.",
          "As the founding Director of New Link Technologies Bangalore Pvt. Ltd., he leads technological strategy, strategic OEM partnerships, and end-to-end turnkey project delivery across Karnataka and nationwide.",
        ],
        badges: [
          "15+ Years Enterprise IT & EPC Leadership",
          "Modular Data Centres & Turnkey Infrastructure",
        ],
      },
      {
        name: "Divya D K",
        role: "Director",
        company: "New Link Technologies Bangalore Pvt. Ltd.",
        phone: "+91 96118 54426",
        phoneRaw: "+919611854426",
        email: "divya.dk@newlinktec.com",
        image: "/leadership/director-divya-dk.jpg",
        designation: "Director - Administration, HR & Operational Governance",
        headline: "Operations, Governance & Organizational Leadership",
        bio: [
          "D.K. Divya brings more than 9 years of experience in administration, human resource support, organizational operations and business coordination.",
          "As a key member of the company's leadership team, she has contributed to the development of the organization's business framework and operational processes.",
        ],
        badges: [
          "9+ Years Operations & HR Experience",
          "Business Framework & Process Governance",
        ],
      },
    ] as DirectorProfile[],
  },
  description:
    "New Link Technologies Bangalore Pvt. Ltd. is an integrated technology solutions provider delivering enterprise IT systems, hardware, software, digital infrastructure, and technology consulting for modern businesses, universities, and government bodies.",
  contact: {
    phone: "+919535314141",
    phoneDisplay: "+91 95353 14141",
    phones: [
      { display: "+91 95359 63131", raw: "+919535963131" },
      { display: "+91 95353 14141", raw: "+919535314141" },
      { display: "+91 95356 31616", raw: "+919535631616" },
    ],
    email: "girish.mg@newlinktec.com",
    emails: [
      "girish.mg@newlinktec.com",
      "sales-support@newlinktec.com",
    ],
    address: {
      line1: "No. 12/1, 1st Floor,",
      line2: "11th 'B' Main Road, 36th Cross,",
      line3: "2nd Block, Rajajinagar,",
      city: "Bangalore",
      postalCode: "560010",
      full: "No. 12/1, 1st Floor, 11th 'B' Main Road, 36th Cross, 2nd Block, Rajajinagar, Bangalore - 560010.",
    },
  },
  social: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/newlinktechnologies2026?utm_source=qr&lqvp=ZGQ2ZnNqZWJudW96",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1CmNq1ynsX/",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/mg-girish-438a0438?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    },
  ],
  categories: [
    {
      title: "IT",
      tag: "Enterprise IT",
      description:
        "Comprehensive information technology solutions, active networking, wireless infrastructure, and smart campus deployments.",
    },
    {
      title: "Hardware",
      tag: "Computing & Network Gear",
      description:
        "Procurement, installation, and lifecycle maintenance of servers, enterprise racks, industrial switches, and endpoint workstations.",
    },
    {
      title: "Software",
      tag: "Enterprise Systems",
      description:
        "Specialized system integration, digital conference platform software, smart room automation, and enterprise application deployments.",
    },
    {
      title: "Infrastructure",
      tag: "Physical & Network Foundation",
      description:
        "Modular data centres, high-density structured cabling, multi-building campus optical fiber backbones, and smart building acoustics.",
    },
    {
      title: "Consulting",
      tag: "Advisory & Project Execution",
      description:
        "End-to-end technology advisory, structured SLA maintenance contracts, tender project execution, and enterprise architecture planning.",
    },
  ] as BusinessCategory[],
  verifiedCapabilities: [
    {
      title: "Modular Data Centres",
      desc: "Turnkey planning, supply, rack integration, cooling, power, and operational commissioning for institutional and enterprise data centres.",
    },
    {
      title: "Campus Optical Fiber & Switching",
      desc: "High-throughput fiber optic cable distribution connecting multiple academic, administrative, and clinical buildings with redundant switching.",
    },
    {
      title: "Professional Structured Cabling",
      desc: "Standards-compliant patch cord management, vertical/horizontal cable dressing, rack organization, and certified termination.",
    },
    {
      title: "Auditorium & Boardroom Solutions",
      desc: "Wall paneling, acoustic engineering, false ceilings, digital audio-video conference systems, smart interactive displays, and room automation.",
    },
    {
      title: "CCTV & Security Surveillance",
      desc: "Integrated IP surveillance, centralized monitoring, access control, and campus perimeter security systems.",
    },
    {
      title: "Clean Energy Infrastructure",
      desc: "Executed high-capacity rooftop solar projects (e.g. 220 kWp solar rooftop power plant executed through ITI Limited for NAAC).",
    },
  ],
  verifiedClientsAndPartners: [
    "Rural Development & Panchayat Raj (RDPR)",
    "ITI Limited (Govt. of India Undertaking)",
    "Broadcast Engineering Consultants India Limited (BECIL)",
    "KEONICS (Karnataka State Electronics Development Corporation Limited)",
    "University of Agricultural Sciences (UAS), Raichur",
    "Krishna Bhagya Jala Nigam Ltd (KBJNL)",
    "National Health Mission (NHM)",
    "Indira Gandhi Institute of Child Health (IGICH)",
    "Science Gallery Bengaluru",
    "Department of Cooperation, Govt. of Karnataka (Sahakara Sindhu)",
    "Tumkur University",
    "Bangalore Development Authority (BDA)",
    "Koppal Institute of Medical Sciences (KIMS Koppal)",
    "Centre for e-Governance (CeG), Govt. of Karnataka",
    "SJB Institute of Technology (SJBIT)",
    "National Assessment and Accreditation Council (NAAC)",
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Clients", href: "/clients" },
    { label: "Events", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    { label: "Career", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  serviceLinks: [
    { label: "Structured Cabling & Networking", href: "/services#networking" },
    { label: "Enterprise IT Infrastructure", href: "/services#infrastructure" },
    { label: "Data Center & Server Systems", href: "/services#datacenter" },
    { label: "Cloud & Virtualization", href: "/services#cloud" },
    { label: "CCTV & Security Surveillance", href: "/services#security" },
    { label: "Corporate IT Consulting", href: "/services#consulting" },
  ] as NavItem[],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Clients", href: "/clients" },
    { label: "Events", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    { label: "Career", href: "/careers" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ] as NavItem[],
} as const;
