// CV, facts strip, ticker and languages.
// Projects live in ./projects.js.

const cvData = {
  facts: [
    { label: "Studying", text: "BSc Software Engineering, UE Berlin" },
    { label: "Building", text: "A new website for Honest & Rare" },
    { label: "Branding", text: "Al Catzone, a vegan pizzeria in Berlin" },
  ],

  // Every 2-3 real skills there's a joke, styled identically on purpose.
  ticker: [
    "Product thinking",
    "User journeys",
    "Asking “but why?” one more time",
    "Requirements & user stories",
    "Agile / Scrum",
    "Closing 40 browser tabs",
    "Node.js & React",
    "Figma",
    "Naming things",
    "Brand identity",
    "Fixing messy processes",
    "Finding the meeting that could’ve been a Slack message",
  ],

  // Newest first. summary is either a paragraph (string) or bullet points (string[]).
  experience: [
    {
      position: "Product & Engineering Intern",
      company: "Honest & Rare",
      year: "Oct 2026 – now",
      summary: [
        "Leading the step from idea to concrete concept, and building it",
        "Mapping how customers, vendors and the internal team move through the platform, to find where journeys break down",
        "Improving key journeys: browsing, checkout and vendor processes",
        "Exploring where AI could help customers and the team",
        "Rebuilding the platform on modern technologies with our own architecture",
      ],
    },
    {
      position: "Service Staff & Brand Development",
      company: "Al Catzone",
      year: "May 2026 – now",
      summary: [
        "Leading the brand identity and digital presence: visual identity, tone of voice and the website",
        "Working front-of-house in a fast-paced service, making quick calls on my own when there's no time to check with anyone",
        "Seeing every day what customers ask for and where service gets stuck",
        "Collecting feedback from the owner and turning it into revised designs",
      ],
    },
    {
      position: "Teaching Volunteer",
      company: "ReDI School",
      year: "Oct 2025 – Jun 2026",
      summary: [
        "Led planning sessions for the volunteer team",
        "Turned hard programming ideas into simple offline explanations for kids aged 10–13",
        "Taught Python through hands-on activities",
      ],
    },
    {
      position: "Volunteer Barista",
      company: "For Everyone",
      year: "Sep 2025 – May 2026",
      summary: [
        "Coordinated shifts with other volunteers",
        "Kept the café running when the coffee machine gave up mid-rush",
      ],
    },
  ],

  education: [
    {
      degree: "BSc Software Engineering",
      institution: "University of Europe for Applied Sciences",
      year: "2024 – 2027 (expected)",
      modules: [
        "Agile Development",
        "GUI Design and Web Optimisation",
        "Big Data & Analytics",
        "Corporate Management",
      ],
    },
    {
      degree: "International Baccalaureate Diploma",
      institution: "Regents International School Pattaya",
      year: "2021 – 2023",
    },
  ],

  // Not shown in the current design; kept for reference.
  skills: [
    "JavaScript",
    "React",
    "Rest APIs",
    "HTML & CSS",
    "Python",
    "Figma",
    "Node.js",
    "Next.js",
    "PostgreSQL",
    "Git & GitHub",
    "Claude Code",
    "Cursor",
  ],

  // Not shown in the current design (it has no About section); kept for reference.
  bio:
    "Hello! I'm Jané, a third-year Software Engineering student at the University of Europe for Applied Sciences in Berlin. I build with JavaScript, React, Node.js and PostgreSQL, and use AI tools like Claude Code and Cursor in my everyday work. What I enjoy most is the product side: understanding how people actually work, finding where a process breaks down, and deciding what's worth building next. Right now I'm helping modernise Honest & Rare's website, and leading the brand and digital presence of Al Catzone, a vegan pizzeria in Berlin.",

  languages: [
    { name: "Afrikaans", level: 6, label: "Native" },
    { name: "English", level: 6, label: "Native" },
    { name: "German", level: 3, label: "B1" },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/jan%C3%A9-booysen-8a0345215/",
    github: "https://github.com/jane2800",
    cv: `${process.env.PUBLIC_URL}/Jane-Booysen-CV.pdf`,
  },
};

export default cvData;
