import Banner from '../assets/banner.webp'
import MobileBanner from '../assets/mobilebanner.webp'
import eds from '../assets/eds.webp'
import allison from '../assets/allison.webp'
import covey from '../assets/covey.webp'
import love from '../assets/love.webp'
import paramount from '../assets/paramount.webp'
import Technology from '../assets/Technology.webp'
import Concert from '../assets/Concert.webp'
import Arts from '../assets/Arts.webp'
import Entertainment from '../assets/Entertainment.webp'
import Sports from '../assets/Sports.webp'
import Festival from '../assets/Festival.webp'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState, useCallback } from 'react'
import { getEvents } from '../api/eventApi'
import { motion } from 'framer-motion'

function Home(){

    const navigate=useNavigate()
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const containerVariants = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.2 }
        }
    }

    const cardVariants = {
        hidden: {
            opacity: 0, y: 40
        },
        visible: {
            opacity: 1, y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    }

    const fetchEvents = useCallback(async (retry=false) => {
      try {
          setError("")

          if(retry){
             setLoading(true)
          }
          const data = await getEvents({
             forceRefresh:retry
          })
         const featuredEvents = data.filter((item) =>
              item.data.description?.toLowerCase().trim() === "feature"
         ).slice(0,6)
          setEvents(featuredEvents)
      } catch (error) {
          console.error("Error fetching featured events:", error)
         setError("Unable to load featured events. Please try again.")
     } finally {
         setLoading(false)
       }
    },[])

    useEffect(() => {
        fetchEvents()
    }, [fetchEvents])

    return(
        <div>
            {/* Hero Section */}
            <section className='relative w-full'>
                <img className='block md:hidden w-full h-125 object-cover' fetchPriority="high" decoding="async" src={MobileBanner} alt="Mobile Banner Image" />
                <img className='hidden md:block w-full h-auto' src={Banner} fetchPriority="high" decoding="async" alt="Banner Image"/>
                <section className='absolute top-16 md:top-10 lg:top-19 left-0 w-full md:w-auto md:left-15 lg:left-35 text-white'>
                    <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className='text-3xl md:text-5xl lg:text-6xl text-center leading-9 md:leading-12 lg:leading-18 italic font-bold'>Discover <br className='md:hidden'/> Extraordinary  <br />
                    <span className='text-[44px] md:text-6xl lg:text-7xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-pink-700 via-pink-600 to-orange-300'>Experiences</span></motion.h1>
                    <motion.p 
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className='text-center text-base md:text-lg lg:text-xl px-3 my-4'>Find and book the best events near you - concerts, <br className='hidden md:block'/> festivals, conferences and more!</motion.p>
                    <motion.section 
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className='flex flex-nowrap justify-center items-center md:my-3'>
                        <button onClick={()=>{navigate('/events')}} 
                        className= 'border-2 border-violet-800 rounded-full font-semibold px-4 py-2 lg:py-4 md:px-5 text-sm md:text-base lg:text-lg  text-white bg-violet-950 hover:bg-white hover:text-violet-800 transition-colors'>Explore Events <i className='fa-solid fa-arrow-right'></i></button>
                    </motion.section>
                </section>
            </section>

            {/* Event Categories */}
            <section className='m-5 md:mx-10 lg:mx-15'>
                <div className='text-center my-10'>
                    <h2 className='text-xl md:text-2xl lg:text-3xl font-semibold my-2'>Event Categories</h2>
                    <p className='text-sm md:text-base lg:text-lg mb-5'>Whatever the occasion, we have the perfect events and experiences to make your event extraordinary.</p>
                </div>
                <motion.section 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5'>
                    {/* Category 1 */}
                    <motion.div 
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className='relative rounded-4xl overflow-hidden'>
                        <img src={Arts} alt="Arts Image" loading="lazy" decoding="async" className='w-full h-70 md:h-60 object-cover' />
                        <div className='w-full absolute left-0 bottom-0 bg-linear-to-br from-violet-950 via-purple-900/80 to-transparent text-white p-3 md:p-2 lg:p-3'>
                            <h2 className='text-sm md:text-base lg:text-lg font-bold '>Arts</h2>
                            <p className='text-xs md:text-sm lg:text-base'>Explore creativity, talent and artistic expressions.</p>
                        </div>
                    </motion.div>
                    
                    {/* Category 2 */}
                    <motion.div 
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className='relative rounded-4xl overflow-hidden'>
                        <img src={Concert} alt="Concert Image" loading="lazy" decoding="async" className='w-full h-70 md:h-60 object-cover' />
                        <div className='w-full absolute left-0 bottom-0 bg-linear-to-br from-violet-950 via-purple-900/80 to-transparent text-white p-3 md:p-2 lg:p-3'>
                            <h2 className='text-sm md:text-base lg:text-lg font-bold '>Concerts</h2>
                            <p className='text-xs md:text-sm lg:text-base'>Feel the music, energy and magic of live performances.</p>
                        </div>
                    </motion.div>
                    
                    {/* Category 3 */}
                    <motion.div 
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className='relative rounded-4xl overflow-hidden'>
                        <img src={Sports} alt="Sports Image" loading="lazy" decoding="async" className='w-full h-70 md:h-60 object-cover' />
                        <div className='w-full absolute left-0 bottom-0 bg-linear-to-br from-violet-950 via-purple-900/80 to-transparent text-white p-3 md:p-2 lg:p-3'>
                            <h2 className='text-sm md:text-base lg:text-lg font-bold '>Sports</h2>
                            <p className='text-xs md:text-sm lg:text-base'>Experience thrilling games, action and excitement.</p>
                        </div>
                    </motion.div>
                    
                    {/* Category 4 */}
                    <motion.div 
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className='relative rounded-4xl overflow-hidden'>
                        <img src={Entertainment} alt="Entertainment Image" loading="lazy" decoding="async" className='w-full h-70 md:h-60 object-cover' />
                        <div className='w-full absolute left-0 bottom-0 bg-linear-to-br from-violet-950 via-purple-900/80 to-transparent text-white p-3 md:p-2 lg:p-3'>
                            <h2 className='text-sm md:text-base lg:text-lg font-bold '>Entertainment</h2>
                            <p className='text-xs md:text-sm lg:text-base'>Enjoy unforgettable shows, fun and exciting experiences.</p>
                        </div>
                    </motion.div>
                    
                    {/* Category 5 */}
                    <motion.div 
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className='relative rounded-4xl overflow-hidden'>
                        <img src={Technology} alt="Technology Image" loading="lazy" decoding="async" className='w-full h-70 md:h-60 object-cover' />
                        <div className='w-full absolute left-0 bottom-0 bg-linear-to-br from-violet-950 via-purple-900/80 to-transparent text-white p-3 md:p-2 lg:p-3'>
                            <h2 className='text-sm md:text-base lg:text-lg font-bold '>Technology</h2>
                            <p className='text-xs md:text-sm lg:text-base'>Discover innovations, ideas and future technologies.</p>
                        </div>
                    </motion.div>
                    
                    {/* Category 6 */}
                    <motion.div 
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className='relative rounded-4xl overflow-hidden'>
                        <img src={Festival} alt="Festival Image" loading="lazy" decoding="async" className='w-full h-70 md:h-60 object-cover' />
                        <div className='w-full absolute left-0 pl-3 bottom-0 bg-linear-to-br from-violet-950 via-purple-900/80 to-transparent text-white p-1 md:p-2 lg:p-3'>
                            <h2 className='text-sm md:text-base lg:text-lg font-bold '>Festivals</h2>
                            <p className='text-xs md:text-sm lg:text-base'>Celebrate culture, food and fun.</p>
                        </div>
                    </motion.div>
                </motion.section>
            </section>

            {/* Featured Events */}
            <section className='m-5 md:mx-10 lg:mx-15 my-15'>
                <article className='text-center mb-10'>
                    <h2 className='text-xl md:text-2xl lg:text-3xl font-semibold my-2'>Featured Events</h2>
                    <p className='text-sm md:text-base lg:text-lg mb-5'>Explore exciting events and unforgettable experiences, carefully selected for you.</p>
                </article>
                <motion.div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5'>
                
                {/* Skeleton Cards */}
                {loading && events.length === 0 && (
                    [...Array(6)].map((_, index) => (
                        <div key={index}
                            className="rounded-xl bg-violet-200 overflow-hidden animate-pulse">
                            <div className="w-full h-70 bg-violet-300"></div>

                            <div className="p-4 space-y-3">
                                <div className="h-5 bg-violet-300 rounded w-3/4"></div>
                                <div className="h-4 bg-violet-300 rounded w-1/2"></div>
                                <div className="h-4 bg-violet-300 rounded w-2/3"></div>

                                <div className="flex justify-between items-center pt-3">
                                    <div className="h-6 bg-violet-300 rounded w-1/4"></div>
                                    <div className="h-10 bg-violet-300 rounded-xl w-24"></div>
                                </div>
                            </div>
                        </div>
                    ))
                )}

                {error && (
                    <div className="col-span-full text-center py-10">
                        <p className="col-span-full text-center py-10 text-red-600">
                            {error}
                        </p>
                        <button onClick={()=>fetchEvents(true)} disabled={loading}
                            className='bg-violet-700 text-white px-5 py-2 rounded-xl hover:bg-violet-800 disabled:opacity-50'>
                                {loading ? "Retrying..." : "Try Again"}
                        </button>
                    </div>
                )}
            
                {events.map((item,index) => {
                    const event = item.data
                    const image=item.media?.[0]?.url
                    return (
                        <motion.section 
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        whileHover={{y: -8, scale: 1.03}}
                        whileTap={{ scale: 0.96 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{duration: 0.5, delay: index * 0.15, ease: "easeOut"}}
                        key={item.recordId}
                            className='rounded-xl bg-violet-200 h-fit w-full overflow-hidden hover:-translate-y-2 transition-transform duration-300'>
                        <img src={image} alt={event.name} loading="lazy" decoding="async" className='w-full h-70 object-cover rounded-t-xl'/>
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

                </motion.div>

                    <article className='text-center font-semibold text-sm md:text-base lg:text-xl text-violet-950 cursor-pointer my-5 hover:text-violet-600 transition-colors'
                       onClick={()=>{navigate('/feature')}}> View All Featured Events <i className='fa-solid fa-arrow-right'></i>
                    </article>

            </section>

            {/* Book your event */}
            <section className='bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white mx-5 p-3 rounded-2xl'>
                <article className='p-5 text-center'>
                    <h2 className='text-xl md:text-3xl lg:text-4xl font-semibold my-2'>Your Next Great Experience Starts Here!</h2>
                    <p className='text-base md:text-xl lg:text-2xl mb-3'>Discover exciting events and book your tickets with ease.</p>
                    <button onClick={()=>{navigate('/events')}}
                     className= 'mt-5 border border-violet-600 hover:border-violet-950 rounded-full px-3 py-2 lg:py-4 md:px-5 text-base md:text-lg lg:text-xl hover:bg-violet-500 hover:text-violet-950 font-semibold bg-violet-950 text-white hover:shadow-2xl'>Explore Events</button>
                </article>
            </section>

            {/* Organization */}
            <article className='p-12 text-center'>
                <h2 className='text-xl md:text-2xl lg:text-3xl font-semibold mb-5 my-5'>Events created by thousands of organizations around the globe</h2>
                <article className='flex justify-around items-center flex-wrap'>
                    <motion.img initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} 
                    className='md:w-24 w-15 object-contain' src={eds} alt="Organization image" />
                    <motion.img initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} 
                    className='md:w-37 w-25 object-contain' src={love} alt="Organization image" />
                    <motion.img initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} 
                    className='md:w-37 w-25 object-contain' src={allison} alt="Organization image" />
                    <motion.img initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} 
                    className='md:w-30 w-20 object-contain' src={covey} alt="Organization image" />
                    <motion.img initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }} 
                    className='md:w-30 w-20 object-contain' src={paramount} alt="Organization image" />
                </article>
            </article>

            {/* User Testimonials */}
            <section className='bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white p-3'>
                <div className='m-5 md:mx-10 lg:mx-15'>
                    <article className='text-center my-10'>
                        <h2 className='text-xl md:text-2xl lg:text-3xl text-white font-semibold my-2'>What Our Clients Say</h2>
                        <p className='text-sm md:text-base lg:text-lg mb-5'>Real experiences from people who make every event unforgettable.</p>
                    </article>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-3 my-15'>
                        <motion.section 
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        whileHover={{ y: -8, scale: 1.03 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className='border bg-violet-900/40 backdrop-blur-2xl border-violet-700/90 p-5 rounded-xl'>
                            <p className='text-sm md:text-base lg:text-lg'>" Eventify made booking concert tickets incredibly easy. I discovered amazing events through Eventify. The platform is simple to use and makes finding events effortless. The experience was smooth, and I had an unforgettable evening! "</p>
                            <p className='my-4'>⭐⭐⭐⭐⭐</p>
                            <h3 className='text-base md:text-lg lg:text-xl font-semibold'>Sarah Johnson</h3>
                            <p className='text-xs md:text-sm lg:text-base'>Concert Attendee</p>
                        </motion.section>
                        
                        <motion.section 
                        initial={{ opacity: 0, scale: 0.7 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -8, scale: 1.03 }}
                        transition={{ duration: 0.6, ease: "backOut" }}
                        viewport={{ once: true }} 
                        className='border bg-violet-900/40 backdrop-blur-2xl border-violet-700/90 p-5 rounded-xl'>
                            <p className='text-sm md:text-base lg:text-lg'>" Eventify makes event discovery and ticket booking simple. It's a great platform for connecting people with experiences. The variety of events available is fantastic. Eventify helped me find the perfect music festival! "</p>
                            <p className='my-4'>⭐⭐⭐⭐⭐</p>
                            <h3 className='text-base md:text-lg lg:text-xl font-semibold'>James Anderson</h3>
                            <p className='text-xs md:text-sm lg:text-base'>Music Lover</p>
                        </motion.section>
                        
                        <motion.section
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        whileHover={{ y: -8, scale: 1.03 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        viewport={{ once: true }}
                         className='border bg-violet-900/40 backdrop-blur-2xl border-violet-700/90 p-5 rounded-xl'>
                            <p className='text-sm md:text-base lg:text-lg'>" I found an interesting workshop and booked my ticket in just a few clicks. From browsing events to booking tickets, everything was seamless. I can't wait to book my next experience! Such a convenient platform! "</p>
                            <p className='my-4'>⭐⭐⭐⭐⭐</p>
                            <h3 className='text-base md:text-lg lg:text-xl font-semibold'>Emily Wilson</h3>
                            <p className='text-xs md:text-sm lg:text-base'>Workshop Participant</p>
                        </motion.section>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Home