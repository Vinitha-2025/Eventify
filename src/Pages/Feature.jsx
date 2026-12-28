import { useState, useEffect } from 'react'
import { getEvents } from '../api/eventApi'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function Feature(){

    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    
    const fetchEvents = async () => {
       try {
             setError("")
            setLoading(true)
              const data = await getEvents()
            const featuredEvents = data.filter((item) =>
                  item.data.description?.toLowerCase().trim() === "feature"
             ).sort((a,b)=>{
               return new Date(a.data.date) - new Date(b.data.date)
            })
              setEvents(featuredEvents)
         } catch (error) {
              console.log("Error fetching featured events:", error)
            setError(error.message || "Unable to load featured events. Please try again.")
       } finally {
            setLoading(false)
       }
    }
    useEffect(() => {
        fetchEvents()
    }, [])

    const navigate=useNavigate()

    return(
        <div className='bg-violet-50 pb-10'>
        <div id='featured-events' className="mx-5 md:mx-10 pt-10">
            <article className='text-center mb-10'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl text-violet-950 font-bold my-2'>Featured Events</h1>
                <p className='text-sm md:text-base lg:text-lg text-violet-600 mb-5'>Discover handpicked events and unforgettable experiences.</p>
            </article>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5'>

                {loading && (
                    <p className="col-span-full text-center py-10 text-violet-700">
                        Loading featured events...
                    </p>
                )}

                {error && (
                    <div className="col-span-full text-center py-10">
                         <p className="text-red-600 mb-3">{error}</p>
                          <button onClick={fetchEvents} disabled={loading}
                            className="bg-violet-700 text-white px-5 py-2 rounded-xl hover:bg-violet-800 disabled:opacity-50">
                            {loading ? "Retrying..." : "Try Again"}
                         </button>
                    </div>
                )}
            
                {!loading && !error && events.map((item) => {
                    const event = item.data
                    const image=item.media?.[0]?.url
                    return (
                        <motion.section 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.03, y: -8 }}
                        whileTap={{ scale: 0.98 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        key={item.recordId}
                            className='rounded-xl bg-violet-200 h-fit w-full overflow-hidden'>
                        <motion.div className="overflow-hidden">
                            <motion.img src={image} alt={event.name}  loading="lazy" decoding="async" 
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.4 }}
                        className='w-full h-70 object-cover rounded-t-xl'/>
                        </motion.div>
                            <div className='p-2 pl-4'>
                                <h2 className='font-bold text-base md:text-lg lg:text-xl'>{event.name}</h2>
                                <p className='text-xs md:text-sm lg:text-base text-violet-900'>
                                    <i className='fa-solid fa-location-dot'></i> {event.venue}
                                </p>
                                <p className='text-xs md:text-sm lg:text-base text-violet-900'>
                                    <i className='fa-solid fa-calendar'></i>  {new Date(`${event.date}T00:00:00`).toLocaleDateString("en-GB", {day: "numeric", month: "short", year: "numeric"})}
                                </p>

                                <article className='flex justify-between items-center gap-3 mt-3'>
                                    <h3 className='font-bold text-lg md:text-xl lg:text-2xl'>
                                        {Number(event.price) === 0 ? "Free" : `₹ ${Number(event.price).toLocaleString("en-IN")}`}
                                    </h3>
                                    <button  onClick={()=>{navigate('/booking',{state:{event:event, image:image, recordId:item.recordId}})}}
                                    className='text-white text-sm md:text-base hover:bg-white hover:text-violet-950 hover:border-2 hover:border-violet-950 border-2 border-violet-800 bg-violet-700 px-4 py-2 cursor-pointer rounded-2xl'>
                                        Book Now
                                    </button>
                                </article>
                            </div>
                        </motion.section>
                    )
                })}

                {!loading && !error && events.length === 0 && (
                    <p className="col-span-full text-center text-violet-700 py-10">
                        No featured events available.
                    </p>
                )}

            </div>

            {/* Why Choose Eventify */}
            <section className='my-30'>
                <article className='text-center mb-10'>
                    <h2 className='text-xl md:text-2xl lg:text-3xl text-violet-950 font-bold my-2'>Why Choose Eventify?</h2>
                    <p className='text-sm md:text-base lg:text-lg text-violet-600 mb-5'>Your perfect event experience, our priority.</p>
                </article>

                <div className='grid grid-cols-1 gap-4 md:grid-cols-3 mb-15'>
                    <motion.article
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                     className='bg-violet-200 p-4 px-6 rounded-2xl text-center shadow-md hover:shadow-xl'>
                        <i className="fa-solid fa-ticket text-white text-lg bg-violet-950 border p-3  rounded-full"></i>
                        <h2 className='text-violet-900 my-1 text-sm md:text-base lg:text-lg font-semibold'>Easy Ticket Booking</h2>
                        <p className='text-violet-600 text-xs md:text-sm lg:text-base'>Book tickets in just a few clicks</p>
                    </motion.article>
                    
                    <motion.article
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    transition={{ duration: 0.6, ease: "backOut" }}
                    viewport={{ once: true }}
                     className='bg-violet-200 p-4 px-6 rounded-2xl text-center shadow-md hover:shadow-xl'>
                        <i className="fa-solid fa-star text-white text-lg bg-violet-950 border p-3  rounded-full"></i>
                        <h2 className='text-violet-900 my-1 text-sm md:text-base lg:text-lg font-semibold'>Discover Amazing Events</h2>
                        <p className='text-violet-600 text-xs md:text-sm lg:text-base'>Find the best events near you</p>
                    </motion.article>
                    
                    <motion.article
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                     className='bg-violet-200 p-4 px-6 rounded-2xl text-center shadow-md hover:shadow-xl'>
                        <i className="fa-solid fa-shield-halved text-white text-lg bg-violet-950 border p-3  rounded-full"></i>
                        <h2 className='text-violet-900 my-1 text-sm md:text-base lg:text-lg font-semibold'>Secure Booking Experience</h2>
                        <p className='text-violet-600 text-xs md:text-sm lg:text-base'>Book with confidence</p>
                    </motion.article>
                </div>
            </section>

             {/* Button Action */}
            <section className='flex flex-col gap-3 md:gap-8 my-10 md:flex-row text-center md:text-left justify-center items-center bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white p-5 py-10 rounded-2xl'>
                <article>
                    <h2 className='text-xl md:text-2xl lg:text-3xl font-semibold my-2'>Don't Miss Out on Amazing Events!</h2>
                    <p className='text-base md:text-lg lg:text-xl mb-3'>Explore events and book your tickets today.</p>
                </article>
                <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }} onClick={()=>{ document.getElementById('featured-events')?.scrollIntoView({behavior:'smooth'}) }}
                className='border-violet-800 bg-white hover:border-white border-2 text-sm md:text-base px-2 md:px-4 rounded-full py-1 hover:bg-violet-800 hover:text-white text-violet-800 transition-colors cursor-pointer'>
                    Discover Featured Events <i className='fa-solid fa-arrow-right'></i>
                </motion.button>
            </section>
        </div>
        </div>
    )
}

export default Feature