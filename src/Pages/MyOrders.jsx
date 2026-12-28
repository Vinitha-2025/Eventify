import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "../firebase"
import { useNavigate } from "react-router-dom"

function MyOrder(){

    const[user,setUser]=useState(null)
    const[orders,setOrders]=useState([])

    const navigate=useNavigate()
    const [load, setLoad] = useState(true)

    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
            if(currentUser){
                const storageKey = `eventifyOrders_${currentUser.uid}`

                const savedOrders = JSON.parse(
                    localStorage.getItem(storageKey) || "[]"
                )

                setOrders(savedOrders)
            }else{
                setOrders([])
            }
            setLoad(false)
        })
        return ()=>unsubscribe()
    },[])

    if(load){
        return <div className="min-h-screen flex items-center justify-center text-white bg-violet-950">
            Loading your bookings...
        </div>
    }

    if(orders.length===0){
         return (
            <div className="text-center items-center justify-center flex flex-col min-h-screen bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 p-10 py-20 text-white">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">No bookings found!</h2>
                <p className="text-xl md:text-2xl lg:text-3xl my-2">Explore events and book your tickets.</p>
                <button onClick={()=>{navigate('/events')}}
                     className= 'mt-5 border w-[50%] border-violet-600 hover:border-violet-950 rounded-full px-3 py-3 lg:py-4 md:px-5 text-lg md:text-xl lg:text-2xl hover:bg-violet-500 hover:text-violet-950 font-semibold bg-violet-950 text-white hover:shadow-2xl'>Explore Events</button>
            </div>
       )
    }

    return(
        <div className="min-h-screen px-5 py-10 bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white">
            <article className='text-center'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold my-2'>My Bookings</h1>
                <h2 className='text-xl md:text-2xl lg:text-3xl font-semibold'>Welcome back, {user?.displayName || "Guest"}! 👋</h2>
                <p className='text-sm md:text-base lg:text-lg pb-5'>Manage your event bookings in one place.</p>
            </article>

            <section className='my-10 bg-white p-3 lg:p-10 mx-2 md:mx-10 lg:mx-15 text-violet-950 rounded-2xl'>
                <h2 className='text-lg md:text-xl lg:text-2xl font-bold'>Your Bookings</h2>
                {
                    orders.map((order,index)=>{
                        return(
                            <div key={order.paymentId || index}
                            className="bg-violet-100 rounded-2xl p-3 md:p-5 m-3 md:m-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                                <article className="flex gap-3 items-center flex-wrap">
                                    <img className="w-28 md:w-36 h-28 md:h-30 object-cover rounded-xl"
                                     src={order.image} alt={order.event?.name} />
                                    <div>
                                        <h3 className="font-bold text-base md:text-lg">{order.event?.name}</h3>
                                        <p className="text-xs md:text-sm">{order.event?.venue}</p>
                                        <p className="text-xs md:text-sm">{order.event?.date}</p>
                                    </div>
                                </article>

                                <article className="space-y-2">
                                    <p className="text-xs md:text-sm font-semibold">Tickets : {order.ticketCount}</p>
                                    <p className="text-xs md:text-sm font-semibold">Total : ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}</p>
                                    <p className="text-xs md:text-sm font-semibold break-all">Payment ID: {order.paymentId}</p>
                                </article>
                            </div>
                        )
                    }) 
                }
            </section>
        </div>
    )
}

export default MyOrder