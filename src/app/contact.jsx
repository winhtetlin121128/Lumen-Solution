import Navbar from "../components/ui/navbar"
import Footer from '../components/ui/footer'

import { motion } from 'motion/react'
import { useState } from 'react'

const API_URL = (
    import.meta.env.VITE_API_URL ||
    'https://lumen-backend-production-ae660b3b.up.railway.app'
).replace(/\/$/, '')

export default function Contactroute() {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState({ type: '', text: '' })
    const [isSending, setIsSending] = useState(false)

    function updateField(event) {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    }

    async function submitForm(event) {
        event.preventDefault()
        setIsSending(true)
        setStatus({ type: '', text: '' })
        try {
            const response = await fetch(`${API_URL}/api/inquiries`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
            const result = await response.json()
            if (!response.ok) throw new Error(result.error || 'Could not send your message.')
            setForm({ name: '', email: '', message: '' })
            setStatus({ type: 'success', text: 'Thanks! Your message has been sent.' })
        } catch (error) {
            setStatus({ type: 'error', text: error.message || 'Could not connect to the server. Please try again.' })
        } finally {
            setIsSending(false)
        }
    }

    return (
        <motion.div 
        initial = {{ opacity: 0}}
        animate = {{ opacity: 1 }}
        transition={{ delay: 0.20, duration: 0.30 }}
        className="w-full flex flex-col justify-between">
            <div className="w-full">
                <Navbar />
                <div className="w-full justify-center pb-10 flex p-3 lg:p-10">
                    <div className="w-full lg:w-320 h-full flex flex-col lg:flex-row">
                        <div className="w-full lg:w-[50%] h-full p-10">
                            <header className="w-full flex flex-col items-center lg:items-start">
                                <span className="pb-0.5 pt-0.5 pl-3 pr-3 text-center bg-[#ffb937] text-[#000000] font-[Inter] text-[13px] font-medium">PROJECT</span>

                                <h3 className="font-[Inter] mt-7 text-[30px] font-bold text-center">Let Build Something Together</h3>
                                <p className="font-[Inter] mt-2 text-[15px] text-[#000000]/60 lg:w-110 text-center lg:text-start">
                                    Have a project in mind, a question, or just want to say hi? We'd love to hear from you.
                                </p>
                            </header>

                            <div className="h-full w-full mt-10 flex flex-col gap-3">
                                <li className="list-none font-[Inter] flex flex-col gap-1">
                                    <h3 className="text-[18px] font-medium ">Our Office</h3>
                                    <p className="text-[15px] text-[#000000]/60">Yangon, Myanmar - Hanoi, Vietnam</p>
                                </li>
                                <li className="list-none font-[Inter] flex flex-col gap-1">
                                    <h3 className="text-[18px] font-medium ">Email</h3>
                                    <p className="text-[15px] text-[#000000]/60">lumensolution@gmail.com</p>
                                </li>
                                <li className="list-none font-[Inter] flex flex-col gap-1">
                                    <h3 className="text-[18px] font-medium ">Opening Hours</h3>
                                    <p className="text-[15px] text-[#000000]/60">10:00 AM - 17:00 PM <span className="text-green-400">( Open now )</span></p>
                                </li>
                            </div>
                        </div>
                        <div className="w-full lg:w-[50%] h-full lg:p-5 flex justify-center">
                            <form onSubmit={submitForm} className="h-full w-full  border border-[#000000]/20 rounded-2xl shadow-lg p-5">
                                <h3 className="font-[Inter] font-bold text-[20px] text-center lg:text-start">Send a message</h3>
                                <p className="font-[Inter] text-[13px] text-[#000000]/60 text-center lg:text-start">We'll get back to you as soon as possible.</p>

                                <div className="lg:pl-3 lg:pr-3 mt-5">
                                    <div className="flex gap-3">
                                        <input required maxLength={120} name="name" value={form.name} onChange={updateField} autoComplete="name" type="text" placeholder="Your name" className="border border-[#000000]/20 w-full h-13 rounded-md pl-3 font-[Inter] text-[13px] text-[#000000]/70"/>
                                        <input required maxLength={320} name="email" value={form.email} onChange={updateField} autoComplete="email" type="email" placeholder="name@example.com" className="border border-[#000000]/20 w-full h-13 rounded-md pl-3 font-[Inter] text-[13px] text-[#000000]/70"/>
                                    </div>

                                    <textarea required maxLength={5000} name="message" value={form.message} onChange={updateField} placeholder="About you want to discuss ...." className="border border-[#000000]/20 w-full h-50 rounded-md pl-3 font-[Inter] text-[13px] mt-3 pt-3 resize-none"/>
                                </div>

                                {status.text && <p role="status" className={`ml-3 mt-3 font-[Inter] text-[13px] ${status.type === 'error' ? 'text-red-600' : 'text-green-700'}`}>{status.text}</p>}
                                <button disabled={isSending} className="bg-[#000000] text-[#ffffff] ml-3 pl-4 pr-4 pt-2 pb-2 font-[Inter] mt-5 rounded-3xl text-[15px] cursor-pointer disabled:opacity-60">{isSending ? 'Sending…' : 'Submit a message'}</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </motion.div>
    )
}
