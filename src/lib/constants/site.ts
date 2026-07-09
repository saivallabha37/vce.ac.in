export const siteConfig = {
  name: "Vasavi College of Engineering",
  shortName: "VCE",
  tagline: "Striving for a symbiosis of technological excellence and human values",
  description:
    "Private un-aided non-minority autonomous engineering institution in Hyderabad, Telangana.",
  address: "9-5-81, Ibrahimbagh, Hyderabad - 500 031, Telangana, India",
  phone: "+91 40 23146122",
  email: "principal@staff.vce.ac.in",
  affiliation: "Affiliated to Osmania University | Approved by AICTE",
  accreditations: ["NAAC A++", "All UG programmes accredited by NBA", "NIRF 2024 Band 201-300"]
};

export type NavbarLink = {
  label: string;
  href: string;
};

export type NavbarSection = {
  label: string;
  href: string;
  columns: {
    title: string;
    links: NavbarLink[];
  }[];
};

export const navbarSections: NavbarSection[] = [
  {
    label: "About",
    href: "/about",
    columns: [
      {
        title: "Overview",
        links: [
          { label: "About VCE", href: "/about" },
          { label: "Home", href: "/" },
          { label: "Announcements", href: "/#announcements" }
        ]
      },
      {
        title: "Campus",
        links: [
          { label: "Departments", href: "/#departments" },
          { label: "Gallery", href: "/#gallery" },
          { label: "Placement Highlights", href: "/#placements" }
        ]
      }
    ]
  },
  {
    label: "Academics",
    href: "/#departments",
    columns: [
      {
        title: "Academic Focus",
        links: [
          { label: "Featured Departments", href: "/#departments" },
          { label: "Departments Page", href: "/departments" },
          { label: "Search", href: "/search" }
        ]
      },
      {
        title: "Student Info",
        links: [
          { label: "News & Stories", href: "/news" },
          { label: "Upcoming Events", href: "/events" },
          { label: "About", href: "/about" }
        ]
      }
    ]
  },
  {
    label: "Admissions",
    href: "/#announcements",
    columns: [
      {
        title: "Admissions",
        links: [
          { label: "Latest Updates", href: "/#announcements" },
          { label: "Announcements", href: "/news" },
          { label: "Search", href: "/search" }
        ]
      },
      {
        title: "Quick Access",
        links: [
          { label: "Departments", href: "/departments" },
          { label: "Events", href: "/events" },
          { label: "Contact Info", href: "mailto:principal@staff.vce.ac.in" }
        ]
      }
    ]
  },
  {
    label: "Departments",
    href: "/departments",
    columns: [
      {
        title: "Featured",
        links: [
          { label: "All Departments", href: "/departments" },
          { label: "Computer Science & Engineering", href: "/departments/computer-science-engineering" },
          { label: "CSE - AI & ML", href: "/departments/cse-artificial-intelligence-machine-learning" }
        ]
      },
      {
        title: "More",
        links: [
          { label: "Electronics & Communication Engineering", href: "/departments/electronics-communication-engineering" },
          { label: "Electrical & Electronics Engineering", href: "/departments/electrical-electronics-engineering" },
          { label: "Mechanical Engineering", href: "/departments/mechanical-engineering" }
        ]
      }
    ]
  },
  {
    label: "Research & Industry",
    href: "/news",
    columns: [
      {
        title: "Research",
        links: [
          { label: "News & Stories", href: "/news" },
          { label: "Events", href: "/events" },
          { label: "Computer Science & Engineering", href: "/departments/computer-science-engineering" }
        ]
      },
      {
        title: "Industry",
        links: [
          { label: "Placements", href: "/#placements" },
          { label: "Recruiters", href: "/#placements" },
          { label: "Search", href: "/search" }
        ]
      }
    ]
  },
  {
    label: "Campus Life",
    href: "/#gallery",
    columns: [
      {
        title: "Campus",
        links: [
          { label: "Gallery", href: "/#gallery" },
          { label: "Upcoming Events", href: "/events" },
          { label: "Home", href: "/" }
        ]
      },
      {
        title: "Highlights",
        links: [
          { label: "Placement Highlights", href: "/#placements" },
          { label: "Announcements", href: "/#announcements" },
          { label: "Search", href: "/search" }
        ]
      }
    ]
  },
  {
    label: "Contact Us",
    href: "mailto:principal@staff.vce.ac.in",
    columns: [
      {
        title: "Reach Us",
        links: [
          { label: "Phone", href: "tel:+914023146122" },
          { label: "Email", href: "mailto:principal@staff.vce.ac.in" },
          { label: "Home", href: "/" }
        ]
      },
      {
        title: "Support",
        links: [
          { label: "Search", href: "/search" },
          { label: "About", href: "/about" },
          { label: "Departments", href: "/departments" }
        ]
      }
    ]
  }
];

export const primaryNavigation = navbarSections.map((section) => ({
  label: section.label,
  href: section.href
}));
