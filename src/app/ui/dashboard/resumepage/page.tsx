import type { ReactNode } from "react";
import { Source_Sans_3 } from "next/font/google";

const font = Source_Sans_3({ subsets: ["latin"] });

interface Education {
  _id: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Project {
  _id: string;
  title: string;
  description: string;
  tachStack: string[];
}

interface ResumeData {
  _id: string;
  userId: string;
  profile: { name: string; email: string; gitHub: string; linkedIn: string };
  summery: string;
  language: { skills: string[] };
  education: Education[];
  projects: Project[];
  __v: number;
}

// Sample data: baad mein API response se badal dena
const data: ResumeData = {
  _id: "6b33e6fcde2350aa570cd246",
  userId: "6b32315592f83adfabd19bd1",
  __v: 0,
  profile: { name: "json", email: "json@email.com", gitHub: "github/josn", linkedIn: "" },
  summery: "i'm a mern stack developer with know about gen ai",
  language: { skills: ["html ", "css ", "js"] },
  projects: [
    {
      _id: "6b33e91cde2350aa570cd248",
      title: "rsume builder",
      description: "esa hi hian ji ",
      tachStack: ["java script", "next js"],
    },
  ],
  education: [
    {
      _id: "6b33e8cfde2350aa570cd247",
      degree: "b tech",
      startDate: "2028-06-12",
      endDate: "",
      description: "esa hi hain ji ",
    },
  ],
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-[52px]">
      <h2 className="mb-4 border-b-[1.5px] border-[#8e9bb0] pb-1.5 text-[23px] font-bold uppercase text-[#6b3359]">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  const { profile, summery, language, projects, education } = data;
  const contacts = [profile.email, profile.gitHub, profile.linkedIn].filter(Boolean);

  return (
    <main className={`${font.className} min-h-screen bg-white`}>
      <article className="mx-auto max-w-[816px] break-words bg-white px-5 py-8 text-[17px] leading-relaxed text-[#14141c] sm:px-[50px] sm:pb-14 sm:pt-[88px]">
        <header>
          <h1 className="text-[40px] font-bold leading-tight text-[#7a4868] sm:text-[56px]">
            {profile.name}
          </h1>
          <p className="whitespace-pre-wrap">{contacts.join("  |  ")}</p>
        </header>

        {summery && (
          <Section title="Summary">
            <p>{summery}</p>
          </Section>
        )}

        {language.skills.length > 0 && (
          <Section title="Skills">
            <p>{language.skills.map((s) => s.trim()).join(", ")}</p>
          </Section>
        )}

        {projects.length > 0 && (
          <Section title="Projects">
            <ul className="list-disc space-y-2 pl-[30px] marker:text-[#7a4868]">
              {projects.map((p) => (
                <li key={p._id} className="pl-1.5">
                  <strong>{p.title}</strong>
                  {p.tachStack.length > 0 && ` | ${p.tachStack.join(", ")}`}
                  <div>{p.description}</div>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {education.length > 0 && (
          <Section title="Education">
            {education.map((e) => (
              <div key={e._id} className="mb-2">
                <p>
                  <strong>{e.degree}</strong>
                  {e.startDate &&
                    ` | ${[e.startDate, e.endDate].filter(Boolean).map((d) => d.slice(0, 4)).join(" – ")}`}
                </p>
                <p>{e.description}</p>
              </div>
            ))}
          </Section>
        )}
      </article>
    </main>
  );
}