
const Tech = ["React", "Next.js", "TailwindCss", "JavaScript", "TypeScript", "HTML5", "CSS3", "C++", ".Net", "Node.js", "C#", "Express", "Java", "Python", "Spring", "Vercel", "Railway", "Neon", "MiniO", "Uploadthing", "Netlify", "SQL", "PostgreSQL", "MongoDB", "Firebase", "Supabase", "Prisma", "Docker", "AWS", "Azure", "Linux", "GitHub", "Git", "Figma"];

export default function Techstack() {
    return (
        <div className="w-full h-10 flex items-center justiy-center mt-20 mask-x-from-85% mask-x-to-98%">
            <ul className="flex gap-15 justify-center w-full overflow-hidden lg:w-320">
                {
                    Tech.slice(0, 13).map((data, index) => {
                        return (
                            <li key={index} className="font-[Inter] font-bold text-[#000000]/50 text-[15px]">{data}</li>
                        )
                    })
                }
            </ul>
        </div>
    )
}