import { useState } from "react"

const data = [
  {
    senderName: "LinkedIn",
    sub: "Internship Program Application",
    description: "Your application for the Frontend Developer Internship has been successfully submitted. We'll notify you when there's an update.",
    sendedTime: "10:42 AM"
  },
  {
    senderName: "Google",
    sub: "Your Google Account Security Alert",
    description: "We noticed a new sign-in to your Google account. If this was you, no further action is needed.",
    sendedTime: "9:30 AM"
  },
  {
    senderName: "Vercel",
    sub: "Your deployment is ready",
    description: "Your latest portfolio deployment has successfully completed and is now available to the public.",
    sendedTime: "Yesterday"
  },
  {
    senderName: "GitHub",
    sub: "New Pull Request Review",
    description: "A collaborator has requested your review on a pull request. Check the changes and leave your feedback.",
    sendedTime: "Yesterday"
  },
  {
    senderName: "KBZ Bank",
    sub: "Junior Developer Recruitment",
    description: "Thank you for your interest in joining our technology team. Your application is currently under review.",
    sendedTime: "Yesterday"
  },
  {
    senderName: "Figma",
    sub: "You've been invited to a design team",
    description: "You have received an invitation to collaborate on a new design project. Join the workspace to get started.",
    sendedTime: "2 days ago"
  },
  {
    senderName: "Meta",
    sub: "Frontend Engineer Interview Invitation",
    description: "We reviewed your application and would like to invite you to the next stage of our recruitment process.",
    sendedTime: "2 days ago"
  },
  {
    senderName: "Coursera",
    sub: "Your weekly learning progress",
    description: "You're making great progress! Continue learning JavaScript and React to reach your weekly learning goals.",
    sendedTime: "3 days ago"
  },
  {
    senderName: "OpenAI",
    sub: "Introducing new developer features",
    description: "Explore the latest tools and improvements designed to help developers build smarter applications.",
    sendedTime: "3 days ago"
  },
  {
    senderName: "Microsoft",
    sub: "Microsoft Developer Community Update",
    description: "Discover the latest developer announcements, technical resources, and upcoming community events.",
    sendedTime: "4 days ago"
  },
  {
    senderName: "Notion",
    sub: "Your workspace weekly summary",
    description: "Here's a summary of your recent activity, updated tasks, and completed projects in your workspace.",
    sendedTime: "4 days ago"
  },
  {
    senderName: "Spotify",
    sub: "Your Discover Weekly playlist is ready",
    description: "We've created a new playlist based on your listening habits. Discover your next favorite songs.",
    sendedTime: "5 days ago"
  },
  {
    senderName: "Amazon",
    sub: "Your order has been shipped",
    description: "Your recent order is on its way. Track your package to see the latest delivery information.",
    sendedTime: "5 days ago"
  },
  {
    senderName: "FreeCodeCamp",
    sub: "Complete your JavaScript challenge",
    description: "Keep practicing! Your next JavaScript challenge is waiting. Build your skills one project at a time.",
    sendedTime: "6 days ago"
  },
  {
    senderName: "Dev Community",
    sub: "Top programming articles this week",
    description: "Check out this week's trending articles about Next.js, React, TypeScript, and modern web development.",
    sendedTime: "1 week ago"
  },
  {
    senderName: "Hackathon Team",
    sub: "Hackathon Registration Confirmation",
    description: "Your registration for the upcoming developer hackathon has been confirmed. Get ready to build something amazing.",
    sendedTime: "1 week ago"
  },
  {
    senderName: "Telegram",
    sub: "New login detected",
    description: "A new device has accessed your Telegram account. Review your active sessions if you don't recognize it.",
    sendedTime: "1 week ago"
  },
  {
    senderName: "Dribbble",
    sub: "Your design inspiration digest",
    description: "Explore creative portfolios, modern website interfaces, and inspiring UI/UX designs from the community.",
    sendedTime: "2 weeks ago"
  },
  {
    senderName: "Recruitment Team",
    sub: "Thank you for attending the interview",
    description: "We appreciate your time and interest in our company. Our recruitment team will contact you regarding the next steps.",
    sendedTime: "2 weeks ago"
  },
  {
    senderName: "Personal",
    sub: "It's been a while. How are you?",
    description: "Just wanted to check in and see how things are going. Hope everything is going well with your projects and learning journey.",
    sendedTime: "2 weeks ago"
  }
];


const category = ["All", "Archived", "Unread", "Delete"]
let text = "lumen > admin > inbox"

export default function Inbox() {

    const [isActived, setIsActived] = useState("All");

    return (
        <div className="w-full bg-[#ffffff]/50 h-full border border-[#000000]/20 rounded-xl flex flex-col overflow-hidden">
            <header className="w-full justify-between h-27 pl-3 pr-3 pt-3 border-b border-[#000000]/20 flex shrink-0">
                <div className="h-full flex flex-col gap-10">
                    <span className="text-[13px] font-[Inter] text-[#000000]/60">{text}</span>
                    <ul className="flex gap-2">
                        <input type="checkbox" className="mr-3"/>
                        {
                            category.map((element, index) => {
                                return (
                                    <button onClick={() => setIsActived(element)} key={index} className={`pl-4 pr-4 pt-0.5 pb-0.5 font-[Inter] text-[13px] rounded-md transition-all duration-200 cursor-pointer ${isActived === element ? 'bg-white/50 ring-1 ring-black/5' : "hover:bg-white/20"}`}>
                                        {element}
                                    </button>
                                )
                            })
                        }
                    </ul>
                </div>
                <div className="h-full flex items-end pb-3">
                    <button className="bg-[#000000] text-[#ffffff] font-[Inter] pl-3 pr-3 pt-1 pb-1 text-[13px] rounded-md cursor-pointer active:scale-[0.9] transition duration-200">+ New Message</button>
                </div>
            </header>

            <div className="flex-1 min-h-0 w-full overflow-y-auto">
                {
                    data.slice(0,3).map((data, index) => {
                        return (
                            <li key={index} className="w-full h-18 border-b border-[#000000]/20 pl-5 pr-5 flex gap-2 items-start pt-7">
                                <div className="flex w-full h-full items-start gap-2">
                                    <h3 className="font-[Inter] font-medium w-[15%] text-[13px]">{data.senderName}</h3>
                                    <span className="font-[Inter] text-[13px]">{data.sub}</span>
                                    <p className="font-[Inter] text-[13px] text-[#000000]/60 pl-3 line-clamp-1 flex-1 min-w-0">{data.description}</p>
                                </div>
                                <span className="font-[Inter] text-[13px] text-end w-[10%] text-[#000000]/80">{data.sendedTime}</span>
                            </li>
                        )
                    })
                }
            </div>
        </div>  
    )
}