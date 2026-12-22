import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from 'framer-motion'

function HowitWork(){

    const navigate=useNavigate()

    const [activeFaq, setActiveFaq] = useState(null)
    const categories = [
        { name: "Corporate Event Attendees", icon: "fa-award" },
        { name: "Artists & Performers", icon: "fa-masks-theater" },
        { name: "NGOs", icon: "fa-hand-holding-heart" },
        { name: "Communities", icon: "fa-people-group" },
        { name: "Music Lovers", icon: "fa-microphone" },
        { name: "Event Enthusiasts", icon: "fa-champagne-glasses" },
        { name: "Conference Attendees", icon: "fa-person-chalkboard" },
        { name: "Travelers", icon: "fa-suitcase-rolling" },
        { name: "Businesses", icon: "fa-briefcase" },
        { name: "Students", icon: "fa-user-graduate" },
        { name: "Families", icon: "fa-people-roof" },
        { name: "Educational Institutions", icon: "fa-school" },
    ]

    const faqs = [
        {
            question: "What is Eventify?",
            answer: "Eventify is an event booking platform where users can discover and book tickets for exciting events."
        },
        {
            question: "How can I find events on Eventify?",
            answer: "You can explore different event categories, browse featured events, or use the search bar to find your favorite events."
        },
        {
            question: "How can I book an event?",
            answer: "Choose your favorite event, view its details, select the number of tickets, and follow the checkout process to complete your booking."
        },
        {
            question: "What types of events are available?",
            answer: "Eventify features concerts, festivals, workshops, conferences, sports events, and many more exciting experiences."
        },
        {
            question: "What payment methods are accepted?",
            answer: "Available payment methods will be displayed during the checkout process."
        },
        {
            question: "How will I receive my tickets?",
            answer: "After a successful booking, your ticket confirmation and booking details will be displayed."
        },
        {
            question: "Can I contact Eventify for support?",
            answer: "Yes! Visit our Contact page and submit your questions through the contact form."
        }
    ]


    return(
        <div className='bg-violet-50 pb-10'>
        <div className="mx-5 md:mx-10 pt-10">
            <article className='text-center mb-10'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl text-violet-950 font-bold my-2'>How Eventify Works</h1>
                <p className='text-sm md:text-base lg:text-lg text-violet-600 mb-5'>Booking your favorite events is simple and easy.</p>
            </article>

            {/* How it works */}
            <div className='grid grid-cols-1 gap-4 md:grid-cols-3 mb-15'>
             <motion.article 
             initial={{ opacity: 0, x: -60 }}
             whileInView={{ opacity: 1, x: 0 }}
             whileHover={{ y: -8, scale: 1.03 }}
             transition={{ duration: 0.5, ease: "easeOut" }}
             viewport={{ once: true }}
             className='bg-violet-200 p-4 px-6 cursor-pointer rounded-2xl text-center shadow-md hover:shadow-xl'>
                <i className="fa-solid fa-search text-white text-lg bg-violet-950 border p-3  rounded-full"></i>
                <h2 className='text-violet-900 my-1 text-sm md:text-base lg:text-lg font-semibold'>1. Discover Events</h2>
                <p className='text-violet-600 text-xs md:text-sm lg:text-base'>Explore a wide range of events near you.</p>
              </motion.article>
                    
             <motion.article
             initial={{ opacity: 0, scale: 0.7 }}
             whileInView={{ opacity: 1, scale: 1 }}
             whileHover={{ y: -8, scale: 1.03 }}
             transition={{ duration: 0.6, ease: "backOut" }}
             viewport={{ once: true }} 
             className='bg-violet-200 p-4 px-6 cursor-pointer rounded-2xl text-center shadow-md hover:shadow-xl'>
                <i className="fa-solid fa-ticket text-white text-lg bg-violet-950 border p-3  rounded-full"></i>
                <h2 className='text-violet-900 my-1 text-sm md:text-base lg:text-lg font-semibold'>2. Book Your Tickets</h2>
                <p className='text-violet-600 text-xs md:text-sm lg:text-base'>Choose your favourite event and book in just a few clicks.</p>
             </motion.article>
                    
             <motion.article 
             initial={{ opacity: 0, x: 60 }}
             whileInView={{ opacity: 1, x: 0 }}
             whileHover={{ y: -8, scale: 1.03 }}
             transition={{ duration: 0.5, ease: "easeOut" }}
             viewport={{ once: true }} 
             className='bg-violet-200 p-4 px-6 cursor-pointer rounded-2xl text-center shadow-md hover:shadow-xl'>
                 <i className="fa-solid fa-champagne-glasses  text-white text-lg bg-violet-950 border p-3  rounded-full"></i>
                 <h2 className='text-violet-900 my-1 text-sm md:text-base lg:text-lg font-semibold'>3. Enjoy the Experience</h2>
                 <p className='text-violet-600 text-xs md:text-sm lg:text-base'>Get ready to make unforgettable memories!</p>
              </motion.article>
           </div>

           {/* Who uses */}
           <section className="my-15">
            <article className='text-center mb-10'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl text-violet-950 font-bold my-2'>Who uses Eventify?</h1>
                <p className='text-sm md:text-base lg:text-lg text-violet-600 mb-5'>Eventify is designed for people who love discovering new experiences, exploring exciting events, and booking tickets easily. Whether you're a music lover, traveler, student, or event enthusiast, there's something for everyone!</p>
            </article>

            <div className="flex gap-3 lg:gap-6 flex-wrap justify-center mx-1 md:mx-30 lg:mx-60">
                {
                categories.map((item,index)=>{
                    return(
                        <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{ y: -6, scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
                         key={index} className="bg-violet-300  cursor-pointer text-violet-800 flex gap-3 py-2 md:py-4 px-3 md:px-7 justify-around items-center w-fit rounded-2xl">
                            <i className={`fa-solid ${item.icon} text-violet-950 text-base md:text-lg lg:text-xl`}></i>
                            <h2 className="text-sm md:text-base lg:text-lg">{item.name}</h2>
                        </motion.div>
                    )
                })
            }
            </div>
           </section>

           {/* FAQ */}
           <section id="faqs" className="my-10">
            <article className='text-center mb-10'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl text-violet-950 font-bold my-2'>Frequently Asked Questions</h1>
                <p className='text-sm md:text-base lg:text-lg text-violet-600 mb-5'>Find quick answers to common questions about using Eventify.</p>
            </article>

            <div className="grid grid-cols-1 gap-3 mb-15 lg:mx-30">
                {
                    faqs.map((item,index)=>{
                        return(
                            <motion.section
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut"}}
                            key={index} className="bg-violet-200 text-violet-800 text-sm md:text-base lg:text-lg font-semibold p-4 rounded-xl cursor-pointer px-3 md:px-5">
                                <div onClick={()=>setActiveFaq(activeFaq === index ? null : index)} className="flex justify-between items-center">
                                    <h2>{item.question}</h2>
                                    <p className="text-sm md:text-xl lg:text-2xl">{activeFaq === index ? "-" : "+"}</p>
                                </div>
                                {
                                    activeFaq === index && (
                                        <h2 className="mt-3">{item.answer}</h2>
                                    )
                                }
                            </motion.section>
                        )
                    })
                }
            </div>
           </section>

           {/* Button Action */}
           <section className='flex flex-col gap-3 md:gap-8 my-10 md:flex-row text-center md:text-left justify-center items-center bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white p-5 py-10 rounded-2xl'>
                <article>
                    <h1 className='text-xl md:text-2xl lg:text-3xl font-semibold my-2'>Ready to Create Memories?</h1>
                    <p className='text-base md:text-lg lg:text-xl mb-3'>Explore amazing events and book your tickets today.</p>
                </article>
                <button  onClick={()=>{navigate('/events')}} className='border-violet-800 bg-white hover:border-white border-2 text-sm md:text-base px-2 md:px-4 rounded-full py-1 hover:bg-violet-800 hover:text-white text-violet-800 transition-colors cursor-pointer'>
                    Explore Events <i className='fa-solid fa-arrow-right'></i>
                </button>
            </section>
        </div>
        </div>
    )
}

export default HowitWork