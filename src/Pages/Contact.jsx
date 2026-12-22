function Contact(){

    const handleSubmit=(e)=>{
        e.preventDefault()
        alert("Your message was sent successfully!")
        e.target.reset()
    }

    return(
        <div className='flex justify-around items-center min-h-screen bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white overflow-hidden'>
            <div className='w-full max-w-6xl mx-auto px-4 md:px-10 py-10 md:py-15'>
                <section className="flex flex-col md:flex-row justify-between gap-6 md:gap-8 lg:gap-12">
                    {/* Get in Touch */}
                    <section className="w-full md:w-1/2 min-w-0">
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">Contact Us</h1>
                        <p className="mt-2 text-sm md:text-base lg:text-lg">Have questions or need support? We're here to help!</p>
                        <p className="text-sm md:text-base lg:text-lg">Reach out to us anytime</p>
                        <article className="my-5 text-sm md:text-base lg:text-lg">
                            <div className="bg-violet-600/10 border border-violet-700/90 p-2 flex items-center gap-2 rounded-xl">
                                <div className="border border-violet-500/20 h-13 w-13 bg-linear-to-br from-purple-700 to-fuchsia-600 flex justify-center items-center rounded-xl">
                                    <i className="fa-solid fa-envelope text-2xl"></i>
                                </div>
                                <div>
                                    <h2 className="font-bold">Email Us</h2>
                                    <p><a href="mailto:eventify@gmail.com">eventify@gmail.com</a></p>
                                </div>
                            </div>
                            
                            <div className="bg-violet-600/10 border border-violet-700/90 my-3 p-2 flex items-center gap-2 rounded-xl">
                                <div className="border border-violet-500/20 h-13 w-13 bg-linear-to-br from-purple-700 to-fuchsia-600 flex justify-center items-center rounded-xl">
                                    <i className="fa-solid fa-phone text-2xl"></i>
                                </div>
                                <div>
                                    <h2 className="font-bold">Call Us</h2>
                                    <p><a href="tel:+919876543210">+91 9876543210</a></p>
                                </div>
                            </div>
                            
                            <div className="bg-violet-600/10 border border-violet-700/90 p-2  flex items-center gap-2 rounded-xl">
                                <div className="border border-violet-500/20 h-13 w-13 bg-linear-to-br from-purple-700 to-fuchsia-600 flex justify-center items-center rounded-xl">
                                    <i className="fa-solid fa-location-dot text-2xl"></i>
                                </div>
                                <div>
                                    <h2 className="font-bold">Our Location</h2>
                                    <p>123 South Street, Chennai.</p>
                                </div>
                            </div>
                        </article>
                    </section>

                    {/* Message */}
                    <section className="border w-full md:w-1/2 min-w-0 bg-violet-900/40 backdrop-blur-2xl border-violet-700/90 p-5 rounded-xl">
                        <h1 className="text-center text-base md:text-lg lg:text-xl mb-2"><i className="fa-solid fa-message"></i> Send a Message</h1>
                        <form onSubmit={handleSubmit} className="w-full ">
                            <input type="text" placeholder="Your Name *" required className="border-2 w-full p-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                            <input type="email" placeholder="Your Email *" required className="border-2 w-full p-3 my-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                            <input type="text" placeholder="Subject" className="border-2 w-full p-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                            <textarea name="msg" id="msg" placeholder="Your Message *" required className="border-2 w-full p-3 my-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "></textarea>
                            <button type="submit" className='w-full border border-violet-600 rounded-full px-3  bg-linear-to-br from-purple-700 to-fuchsia-600 hover:from-fuchsia-600 hover:cursor-pointer hover:to-purple-700 text-white hover:text-white hover:shadow-2xl py-2'>
                                <i className="fa-solid fa-paper-plane"></i> Send Message
                            </button>
                        </form>
                    </section>
                </section>
            </div>
        </div>
    )
}

export default Contact