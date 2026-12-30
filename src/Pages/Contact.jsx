import emailjs from '@emailjs/browser'

function Contact(){

    const handleSubmit=async(e)=>{
        e.preventDefault()
        const form = e.target
        
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )

            alert("Thank you! Your message has been sent successfully.")
            form.reset()

        } catch (error) {
            console.error("Email sending failed:", error)
            alert("Unable to send your message. Please try again.")
        }
    }

    return(
        <div className='flex justify-around items-center min-h-screen bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white overflow-hidden'>
            <div className='w-full max-w-6xl mx-auto px-4 md:px-10 py-10 md:py-15'>
                <section className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 lg:gap-12">
                    {/* Get in Touch */}
                    <section className="w-full md:w-1/2 min-w-0">
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">Contact Us</h1>
                        <p className="mt-2 text-sm md:text-base lg:text-lg">Have questions or need support? We're here to help!</p>
                        <p className="text-sm md:text-base lg:text-lg">Send us a message using the contact form.</p>
                        <article className="my-5 flex flex-col gap-3 text-sm md:text-base lg:text-lg">
                            <div className="bg-violet-600/10 b border-violet-700/90 p-2 flex items-center gap-2 rounded-xl">
                                <div className="border border-violet-500/20 h-13 w-13 bg-linear-to-br from-purple-700 to-fuchsia-600 flex justify-center items-center rounded-xl">
                                    <i className="fa-solid fa-headset text-2xl"></i>
                                </div>
                                <div>
                                    <h2 className="font-bold">We're Here to Help</h2>
                                    <p className="text-sm">Questions about events or bookings? Send us a message.</p>
                                </div>
                            </div>
                            
                            <div className="bg-violet-600/10 b border-violet-700/90 p-2 flex items-center gap-2 rounded-xl">
                                <div className="border border-violet-500/20 h-13 w-13 bg-linear-to-br from-purple-700 to-fuchsia-600 flex justify-center items-center rounded-xl">
                                    <i className="fa-solid fa-envelope text-2xl"></i>
                                </div>
                                <div>
                                    <h2 className="font-bold">Email Support</h2>
                                    <a href="mailto:eventifyhelpcenter@gmail.com" className="text-sm text-violet-200 hover:text-white transition-colors">eventifyhelpcenter@gmail.com</a>
                                </div>
                            </div>
                        </article>
                    </section>

                    {/* Message */}
                    <section className="border w-full md:w-1/2 min-w-0 bg-violet-900/40 backdrop-blur-2xl border-violet-700/90 p-5 rounded-xl">
                        <h2 className="text-center text-base md:text-lg lg:text-xl mb-2"><i className="fa-solid fa-message"></i> Send a Message</h2>
                        <form onSubmit={handleSubmit} className="w-full ">
                            <input type="text" name="name" id="contact-name" placeholder="Your Name *" aria-label="Your full name" required autoComplete="name" className="border-2 w-full p-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                            <input type="email" name="email" id="contact-email" placeholder="Your Email *" aria-label="Your email address" required autoComplete="email" className="border-2 w-full p-3 my-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                            <input type="text" name="subject" placeholder="Subject" aria-label="Message subject" className="border-2 w-full p-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                            <textarea name="message" placeholder="Your Message *" id="msg" aria-label="Your message" required className="border-2 w-full p-3 my-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "></textarea>
                            <button type="submit" className='w-full border border-violet-600 rounded-full px-3  bg-linear-to-br from-purple-700 to-fuchsia-600 hover:from-fuchsia-600 hover:cursor-pointer hover:to-purple-700 text-white hover:text-white hover:shadow-2xl py-2'>
                                <i className="fa-solid fa-paper-plane"></i> Send Message
                            </button>
                        </form>
                        <p className="text-xs text-center text-violet-200 mt-4">
                            <i className="fa-solid fa-circle-info mr-1"></i>
                            Your message will be sent directly to our support inbox at 
                            <a href="mailto:eventifyhelpcenter@gmail.com" className="underline hover:text-white"> eventifyhelpcenter@gmail.com </a>.
                            We will reply to the email address you provide.
                        </p>
                    </section>
                </section>
            </div>
        </div>
    )
}

export default Contact