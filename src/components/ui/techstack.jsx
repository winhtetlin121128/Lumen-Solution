
const Tech = ["React", "Next.js", "TailwindCss", "JavaScript", "TypeScript", "HTML5", "CSS3", "C++", ".Net", "Node.js", "C#", "Express", "Java", "Python", "C", "Laravel", "Ruby", "Dart", "PHP", "Spring", "Vercel", "Railway", "Neon", "MiniO", "Uploadthing", "Netlify", "SQL", "PostgreSQL", "MongoDB", "MSSQL", "Firebase", "Supabase", "Prisma", "Docker", "AWS", "Azure", "Linux", "GitHub", "Git", "Figma"];

export default function Techstack() {
    return (
        <div className="w-full h-30 flex-col flex justiy-center mt-20 mask-x-from-85% mask-x-to-98% overflow-hidden border border-[#000000]/20">
            <ul className="project-vertical-scroll-techone flex items-center justify-center h-full w-full lg:w-320">
                {
                    [...Tech, ...Tech].map((data, index) => {
                        return (
                            <li key={index} className="border-r border-l border-[#000000]/20 pl-5 pr-5 flex items-center justify-center font-[LilitaOne] text-[#000000]/50 text-[15px]">{data}</li>
                        )
                    })
                }
            </ul>

            <div className="w-full h-0.5 bg-[#000000]/20"></div>

            <ul className="project-vertical-scroll-tech flex items-center justify-center h-full w-full lg:w-320">
                {
                    [...Tech, ...Tech].map((data, index) => {
                        return (
                            <li key={index} className="border-r border-l border-[#000000]/20 pl-5 pr-5 flex items-center justify-center font-[LilitaOne] text-[#000000]/50 text-[15px]">{data}</li>
                        )
                    })
                }
            </ul>
        </div>
    )
}