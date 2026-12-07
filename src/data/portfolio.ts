export type NavHref = `#${string}` | `http://${string}` | `https://${string}`;

export interface NavItem {
  label: string;
  href: NavHref;
  variant?: "default" | "highlight";
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  grade: string;
  activities?: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface MissionPillar {
  title: string;
  description: string;
}

export interface PlatformAbout {
  title: string;
  foundedDate: string;
  intro: string;
  missionHeading: string;
  pillars: MissionPillar[];
  vision: string;
  motto: string;
  attribution: string;
}

export interface PortfolioData {
  brandPrimary: string;
  brandAccent: string;
  eyebrow: string;
  heroTitlePrimary: string;
  heroTitleAccent: string;
  tagline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  siteUrl: string;
  location: string;
  email: string;
  navItems: NavItem[];
  socials: SocialLink[];
  about: {
    fullName: string;
    headline: string;
    paragraphs: string[];
    platform: PlatformAbout;
    education: EducationItem[];
  };
  projects: ProjectItem[];
}

/**
 * Central content configuration for the Pushkar Project Hub single-page portfolio.
 */
export const portfolioData: PortfolioData = {
  brandPrimary: "PUSHKAR",
  brandAccent: "PROJECT HUB",
  eyebrow: "DATA ANALYST",
  heroTitlePrimary: "PROJECT",
  heroTitleAccent: "HUB",
  tagline:
    "A personal portfolio showcasing data analysis, database solutions and hands-on projects in SQL Server, Power BI, Advanced Excel, VBA and Python.",
  primaryCtaLabel: "LET'S TALK",
  secondaryCtaLabel: "VIEW PROJECTS",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://pushkarprojecthub.vercel.app",
  location: "India",
  email: "Pushkarsinghbisht02@gmail.com",
  navItems: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    {
      label: "PLUS-IS",
      href: "https://www.plus-is.com/",
      variant: "highlight",
    },
    { label: "Advertisement", href: "#advertisement" },
    { label: "Directory", href: "#business-directory" },
    { label: "Collaboration", href: "#collaboration" },
    { label: "Disclaimer", href: "#disclaimer" },
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pushkar-singh-bisht-7326b73b3?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/pushkar_project_hub?gwpx=MWx0a2FtYjMzajRwZA%3D%3D&utm_source=qr",
    },
    {
      label: "Telegram",
      href: "https://t.me/Pushkar_Project_Hub",
    },
  ],
  about: {
    fullName: "PUSHKAR SINGH BISHT",
    headline:
      "Data Analyst | MIS Reporting & Dashboard Development | Power BI | SQL Server | Advanced Excel | VBA Macros | Process Automation | Data Visualization | Python | Google Sheet | MS Word | PowerPoint | Outlook",
    paragraphs: [
      "Data Analyst, with knowledge of SQL Server, Power BI, Advanced Excel, VBA, Python, MS Word, Google Sheet, PowerPoint, MIS Reporting, Process Automation and Data Visualization.",
      "I am passionate about understanding business problems, exploring data, and discovering insights that can help improve decision-making. I value accuracy, logical thinking, and attention to detail when working with information.",
      "I enjoy taking on new challenges, developing practical solutions, and continuously improving my analytical abilities. My aim is to turn complex information into clear, meaningful insights and contribute to business growth through data-driven thinking.",
    ],
    platform: {
      title: "About Pushkar_Project_Hub",
      foundedDate: "7 December 2026",
      intro:
        "Founded on 7 December 2026, Pushkar_Project_Hub is an independent digital platform created to showcase technology projects, practical learning, professional development and career opportunities.",
      missionHeading:
        "Our mission is to connect learning with practical implementation through:",
      pillars: [
        {
          title: "Technology Projects",
          description:
            "SQL Server, database management, data analytics and other practical projects.",
        },
        {
          title: "Project Documentation",
          description:
            "Project guides, PDFs and learning resources for students.",
        },
        {
          title: "Career Opportunities",
          description: "Sharing job updates and professional opportunities.",
        },
        {
          title: "Business & Services Directory",
          description:
            "A platform for independent businesses and service providers to promote their services.",
        },
        {
          title: "Learning & Development",
          description:
            "Encouraging students and aspiring professionals to build practical skills.",
        },
      ],
      vision:
        "Pushkar_Project_Hub aims to create a space where students, learners, professionals, recruiters and independent businesses can discover opportunities and grow.",
      motto: "Learn. Build. Showcase. Grow.",
      attribution:
        "Founded and managed independently by Pushkar Singh Bisht.",
    },
    education: [
      {
        institution: "Indira Gandhi National Open University (IGNOU), Delhi",
        degree:
          "Bachelor of Arts (General), Liberal Arts and Sciences, General Studies and Humanities",
        period: "Jul 2017 – Dec 2021",
        grade: "Second Division | 5 CGPA | 54.57 %",
        description:
          "Completed Bachelor of Arts (B.A.) from Indira Gandhi National Open University (IGNOU), gaining knowledge of humanities and social sciences while developing communication, research, critical thinking, and analytical skills.",
      },
      {
        institution: "Andhra Education Society",
        degree:
          "Senior/ Higher Secondary Certificate (HSC), Business/Commerce, General",
        period: "Mar 2013 – May 2015",
        grade: "Second Division | 6 CGPA | 55.8 %",
        activities: "Kho-Kho, Volleyball, Cricket and Badminton.",
        description:
          "Completed Senior Secondary Education (Class 12) with Commerce stream, studying subjects related to Accountancy, Business Studies, Economics, and financial concepts. Developed a foundation in business, finance, and analytical thinking.",
      },
      {
        institution: "Andhra Education Society",
        degree: "Secondary School Certificate (SSC)",
        period: "Apr 2011 – Mar 2013",
        grade: "First Division | 7 CGPA | 66.5 %",
        activities: "Kho-Kho, Volleyball, Cricket and Badminton",
        description:
          "Completed Secondary Education (Class 10), building a strong foundation in core academic subjects and developing essential communication, analytical, and problem-solving skills.",
      },
    ],
  },
  projects: [],
};
