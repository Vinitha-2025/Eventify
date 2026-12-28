import { useState, useEffect } from 'react'
import { getEvents } from '../api/eventApi'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function Events(){

    const[events,setEvents]=useState([])
    const[load,setLoad]=useState(true)
    const[error,setError]=useState("")
    const[debouncedSearch,setDebounced]=useState("")

    useEffect(() => {
      const fetchEvents=async()=>{
        try{
            const data=await getEvents()

            const sortedEvents=[...data].sort((a,b)=>{
                return new Date(a.data.date) - new Date(b.data.date)
            })

            setEvents(sortedEvents)

        } catch(error){
            console.log("Error fetching events:", error)
            setError(error.message ||"Unable to load events. Please try again.")
        } finally{
            setLoad(false)
        }
      }
      fetchEvents()
    }, [])

    const[search,setSearch]=useState("")
    const category=["All", "Festival", "Sports", "Entertainment", "Technology", "Art", "Concert"]
    const[selectedCategory,setSelcted]=useState("All")

    useEffect(()=>{
        const timer=setTimeout(()=>{
            setDebounced(search)
        },300)
        return()=>clearTimeout(timer)
    },[search])

    const navigate=useNavigate()
    


    console.log(events)

    const handleSearch=(e)=>{
        setSearch(e.target.value)
    }

    const today=new Date()
    today.setHours(0,0,0,0)

    const filteredData=events.filter((item)=>{
        const event = item.data
        if (!event) return false

        const searchableText=[event.name, event.category, event.venue, event.price, event.description].join(" ").toLowerCase()

        return ((selectedCategory === "All" || selectedCategory === event.category) 
         && searchableText.includes(debouncedSearch.trim().toLowerCase()))
    })

    return(
        <div className='bg-violet-50 pb-10'>
        <div className="mx-5 md:mx-10 pt-10">
            <article className='text-center mb-10'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl text-violet-950 font-bold my-2'>Explore All Events</h1>
                <p className='text-sm md:text-base lg:text-lg text-violet-600 mb-5'>Discover exciting events and unforgettable experiences.</p>
            </article>

            <section className="flex flex-col lg:flex-row justify-center items-center gap-3">
                <article className="text-violet-700 md:flex border w-[90%] lg:w-[40%] border-violet-200 p-2 rounded-2xl flex gap-3 items-center justify-center">
                    <i className="fa-solid fa-search"></i>
                    <input type="text" value={search} onChange={handleSearch} placeholder="Search events" aria-label="Search events by name, category, or venue" className="w-[90%] outline-0" />
                </article>
                
                <article className="my-5 flex gap-3 flex-wrap justify-center">
                    {
                        category.map((item,index)=>{
                            return(
                                <button key={index} onClick={()=>setSelcted(item)} className={`border-violet-800 border-2 text-sm md:text-base px-3 md:px-4 rounded-full py-1 transition-colors cursor-pointer ${selectedCategory === item ? "bg-violet-800 text-white" : "hover:bg-violet-800 hover:text-white text-violet-800"}`}>
                                   {item}
                                </button>
                            )
                        })
                    }
                </article>
            </section>

            {/* Events */}
            <section id='events' className='lg:mx-15 my-8'>
                <article className='text-center mb-10'>
                    <h2 className='text-xl md:text-2xl lg:text-3xl font-semibold my-2'>{selectedCategory} Events</h2>
                    <p className='text-sm md:text-base lg:text-lg mb-5'>Discover our beautiful selection of top-rated venues and events packages that <br className='hidden md:block'/> guarantee exceptional experiences.</p>
                </article>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 justify-items-center'>
                    {
                        load && ( <p className="col-span-full text-center py-10 text-violet-700">
                            Loading events...
                        </p> )
                    }

                    {
                        error && ( <p className="col-span-full text-center py-10 text-red-600">
                            {error}
                        </p> )
                    }

                    {
                        !load && !error &&
                        filteredData.map((item)=>{
                            const event=item.data
                            const image=item.media?.[0]?.url
                            const eventDate = new Date(`${event.date}T00:00:00`)
                            const isEnded = !isNaN(eventDate.getTime()) && eventDate < today
                            return(
                                <motion.section 
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                whileHover={{ scale: 1.03, y: -8 }}
                                whileTap={{ scale: 0.98 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                                key={item.recordId} className={`rounded-xl bg-violet-200 hover:cursor-pointer h-fit w-full max-w-md overflow-hidden ${filteredData.length === 1 ? 'col-span-full mx-auto' : ''}`}>
                                    <img src={image} alt={event.name} className='w-full h-70 object-cover rounded-t-xl'/>
                                    <div className='p-2 pl-4'>
                                        <h2 className='font-bold text-base md:text-lg lg:text-xl'>{event.name}</h2>
                                        <p className='text-xs md:text-sm lg:text-base text-violet-900'><i className='fa-solid fa-location-dot'></i> {event.venue}</p>
                                        <p className='text-xs md:text-sm lg:text-base text-violet-900'><i className='fa-solid fa-calendar'></i> {new Date(`${event.date}T00:00:00`).toLocaleDateString("en-GB", {day: "numeric", month: "short", year: "numeric"})}</p>
                                        <article className='flex justify-between items-center gap-3 mt-3'>
                                            <h3 className='font-bold text-lg md:text-xl lg:text-2xl'>{Number(event.price) === 0 ? "Free" : `₹ ${Number(event.price).toLocaleString("en-IN")}`}</h3>
                                            <button disabled={isEnded} onClick={()=>{navigate('/booking',{state:{event:event, image:image, recordId:item.recordId}})}}
                                            className={`text-sm md:text-base border-2 px-4 py-2 rounded-2xl ${ isEnded ? "bg-gray-500 text-white border-gray-600 cursor-not-allowed" : "text-white hover:bg-white hover:text-violet-950 hover:border-violet-950 border-violet-800 bg-violet-700 cursor-pointer"}`}>
                                                {isEnded ? "Ended" : "Book Now"}
                                            </button>
                                        </article>
                                    </div>
                                </motion.section>
                            )
                        })
                    }
                    {
                        !load && !error && filteredData.length === 0 && (
                            <p className="col-span-full text-center text-violet-700 py-10">
                                No events found. Try another search!
                            </p>
                        )
                    }

                </div>
            </section>

             {/* Button Action */}
            <section className='flex flex-col gap-3 md:gap-8  md:flex-row text-center md:text-left justify-center items-center bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white p-5 py-10 rounded-2xl'>
                <article>
                    <h2 className='text-xl md:text-2xl lg:text-3xl font-semibold my-2'>Turn Moments into Memories</h2>
                    <p className='text-base md:text-lg lg:text-xl mb-3'>Book your favorite events today and be part of something special.</p>
                </article>
                <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }} onClick={()=>{ document.getElementById('events')?.scrollIntoView({behavior:'smooth'}) }}
                className='border-violet-800 bg-white hover:border-white border-2 text-sm md:text-base px-2 md:px-4 rounded-full py-1 hover:bg-violet-800 hover:text-white text-violet-800 transition-colors cursor-pointer'>
                    Book Your Tickets <i className='fa-solid fa-arrow-right'></i>
                </motion.button>
            </section>
        </div>
        </div>
    )
}

export default Events