'use client'
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { Source_Sans_3 } from "next/font/google";
import { useParams } from "next/navigation";
import axios from "axios";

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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-[52px] print:mt-8">
      <h2 className="break-after-avoid mb-4 border-b-[1.5px] border-[#8e9bb0] pb-1.5 text-[23px] font-bold uppercase text-[#6b3359]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ResumeContent() {
  const params = useParams();
  const resumeId = params.resumeId

  const [data, setData] = useState<ResumeData | null>(null)

  useEffect(() => {
    async function fatchedData() {
      const response = await axios.get(`https://resumepilot-pgi3.onrender.com/api/resume/resumeFatch/${resumeId}`)
      setData(response.data.data)
    }

    fatchedData()
  }, [resumeId])

  if (data === null) {
    return <main>Loading...</main>
  }

  const { profile, summery, language, projects, education } = data
  const contacts = [profile.email, profile.gitHub, profile.linkedIn].filter(Boolean);

  // Print dialog khulta hai, wahan "Save as PDF" chuno
  function downloadPdf() {
    const oldTitle = document.title
    document.title = `${profile.name} - Resume` // PDF ka file name
    window.print()
    document.title = oldTitle
  }

  return (
    <main className={`${font.className} min-h-screen bg-white`}>
      <style>{`@media print { @page { size: A4; margin: 0; } }`}</style>

      <div className="mx-auto flex max-w-[816px] justify-end px-5 pt-6 sm:px-[50px] print:hidden">
        <button type="button" onClick={downloadPdf} className="rounded-lg bg-black px-5 py-2.5 font-semibold text-white hover:cursor-pointer hover:bg-neutral-800 active:scale-95">
          Download PDF
        </button>
      </div>

      <article className="print:pt-12 mx-auto max-w-[816px] break-words bg-white px-5 py-8 text-[17px] leading-relaxed text-[#14141c] sm:px-[50px] sm:pb-14 sm:pt-[88px]">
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
                <li key={p._id} className="break-inside-avoid pl-1.5">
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
              <div key={e._id} className="mb-2 break-inside-avoid">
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

export default function ResumePage() {
  return (
    <Suspense fallback={<main>Loading...</main>}>
      <ResumeContent />
    </Suspense>
  );
}