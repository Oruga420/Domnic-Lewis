import DownloadPdfButton from "./components/DownloadPdfButton";
import WebGLBackdrop from "./components/WebGLBackdrop";

const skillGroups = [
  {
    title: "AI & ML",
    items: [
      "Generative AI (OpenAI, Anthropic, Gemini)",
      "RAG",
      "Agentic Workflows",
      "NLP",
      "Predictive Models",
    ],
  },
  {
    title: "Development",
    items: [
      "Python",
      "Next.js",
      "Vercel",
      "Google Cloud Platform (GCP)",
      "AWS",
    ],
  },
  {
    title: "Platforms",
    items: ["Salesforce (Certified AI Associate/Admin)", "Zapier", "MCP Tools"],
  },
  {
    title: "Languages",
    items: ["English (Native/Bilingual)", "Spanish (Full Professional)"],
  },
];

const experiences = [
  {
    title: "AI Solutions Architect | Assent",
    meta: "February 2025 - Present | Canada",
    bullets: [
      "Architected and deployed GenAI systems using OpenAI, Anthropic, and Gemini on GCP and AWS, saving the company over 20,000 man-hours in one year.",
      "Drove internal AI adoption from 47% to 97% by implementing user-friendly agentic workflows and custom Model Context Protocol (MCP) servers.",
      "Developed secure, auditable RAG architectures for regulated compliance data, mirroring the rigor required for personalization models in EdTech.",
      "Replaced repetitive operational tasks with autonomous agents, achieving over $1 million in savings through productivity gains.",
    ],
  },
  {
    title: "AI Solutions Architect & Founder | Sesh | Ai Solutions",
    meta: "November 2021 - Present | Toronto, Ontario",
    bullets: [
      "Designed over 120 GenAI applications and 90+ chatbots for 30+ clients, specifically focusing on helping small businesses and learners adopt AI tools.",
      "Lead a community of 100+ members, conducting webinars and tutorials for groups like Latinas in Tech and Somos Latinos in Tech, directly aligning with EdTech goals of digital learning.",
      "Built AI-ready websites and learning hubs using Next.js and Vercel, integrating chatbots and data capture for immediate user conversion.",
      "Operated at the intersection of teaching and building, translating complex AI concepts into practical, production-ready workflows.",
    ],
  },
  {
    title: "Salesforce Consultant | Online Business Systems",
    meta: "June 2024 - November 2024 | Toronto, Ontario",
    bullets: [
      "Configured AI assistants and Copilot experiences using Salesforce Agentforce, defining prompts and actions to fit existing user workflows.",
      "Implemented end-to-end automation and scoring models, ensuring data consistency across sales and marketing teams.",
    ],
  },
  {
    title: "Salesforce Manager | Globalization Partners",
    meta: "November 2018 - November 2023 | Ontario, Canada",
    bullets: [
      "Pioneered early GenAI initiatives, building the company's first internal chatbot (GIA) and AI-assisted development tools.",
      "Managed a large-scale Salesforce org with 1,000+ licenses, integrating multiple systems to support business-critical operations.",
    ],
  },
];

const certifications = [
  "Salesforce Certifications: Certified AI Associate, Certified Administrator (SCA).",
  "Community Leadership: Run a 100+ person community exploring AI through free classes and open office hours.",
  "Production Portfolio: Over 120 GenAI applications currently live in production across various industries.",
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <WebGLBackdrop />
        <div className="hero-grid">
          <div>
            <h1 className="name">Alejandro De La Mora</h1>
            <p className="role">AI Solutions Architect</p>
            <div className="summary">
              <h2>Professional Summary</h2>
              <p>
                AI Solutions Architect with over 5 years of experience designing
                scalable AI architectures and digital learning tools, bridging
                the gap between EdTech and production-grade GenAI. Expert in
                deploying LLM workflows, recommendation engines, and agentic
                systems using Python, GCP, AWS, and Vercel. Proven track record
                of driving AI adoption from 47% to 97% and saving over 20,000
                man-hours annually through automation. Passionate community
                educator and leader in the Latinx tech space.
              </p>
            </div>
            <DownloadPdfButton />
          </div>
          <div className="contact-card">
            <div className="contact-list">
              <a href="mailto:alex@seshwithfriends.org">
                alex@seshwithfriends.org
              </a>
              <span>+1 437 243 3693</span>
              <a href="https://www.linkedin.com/in/amorac/">LinkedIn</a>
              <a href="https://www.eloruga.com/about/index.html">Website</a>
              <a href="https://github.com/Oruga420">GitHub</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-card">
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="key-projects">
          <h3>Key Projects & Certifications</h3>
          <ul>
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Professional Experience</h2>
        {experiences.map((experience) => (
          <article key={experience.title} className="experience">
            <h3>{experience.title}</h3>
            <p className="experience-meta">{experience.meta}</p>
            <ul>
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Education</h2>
        <div className="education-card">
          <h3>Ingenieria en Sistemas (Systems Engineering)</h3>
          <p>Universidad Marista de MAcrida | 2004 - 2007</p>
        </div>
      </section>
    </main>
  );
}
