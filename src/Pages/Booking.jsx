import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import {submitBooking, createPaymentOrder} from "../api/bookingApi"
import { auth } from "../firebase"

let razorpayScriptPromise = null

function Booking(){

    const location=useLocation()
    const navigate=useNavigate()

    const[bookingInfo,setBookingInfo]=useState(()=>{
        const saved=sessionStorage.getItem("eventify")
        return location.state || (saved ? JSON.parse(saved) : {})
    })

    const {event, image, recordId}=bookingInfo

    useEffect(()=>{
        if(location.state?.event){
            sessionStorage.setItem("eventify", JSON.stringify(location.state))
            setBookingInfo(location.state)
        }
    },[location.state])

    const[customerName,setCustomerName]=useState("")
    const[customerEmail,setCustomerEmail]=useState("")
    const [ticketCount,setTicketCount]=useState("1")
    const[submitting,setSubmitting]=useState(false)
    const totalAmount=event ? event.price * (Number(ticketCount) || 0) : 0

    const loadRazorpayScript = () => {
        if (window.Razorpay) {
            return Promise.resolve(true)
        }

        if (razorpayScriptPromise) {
            return razorpayScriptPromise
        }

        razorpayScriptPromise = new Promise((resolve) => {

            let script = document.querySelector(
                'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
            )

            if (script?.dataset.loaded === "true") {
                const loaded = !!window.Razorpay

                if(!loaded){
                    script.remove()
                    razorpayScriptPromise=null
                }
                resolve(loaded)
                return
            }

            const handleLoad = () => {
                const loaded = !!window.Razorpay

                if (loaded) {
                    script.dataset.loaded = "true"
                } else{
                    script.remove()
                    razorpayScriptPromise = null
                }

                resolve(loaded)
            }

            const handleError = () => {
                script.remove()
                razorpayScriptPromise = null
                resolve(false)
            }

            if (!script) {
                script = document.createElement("script")
                script.src = "https://checkout.razorpay.com/v1/checkout.js"
                script.async = true
            }

            script.addEventListener("load", handleLoad, { once: true })
            script.addEventListener("error", handleError, { once: true })

            if (!script.isConnected) {
                document.body.appendChild(script)
            }
        })

        return razorpayScriptPromise
    }

    const handleBooking=async (e)=>{
        e.preventDefault()

        const quantity=Number(ticketCount)

        if(!customerName.trim() || !customerEmail.trim()){
            alert("Please fill in all datails.")
            return
        }
    
        if(!Number.isInteger(quantity) || quantity < 1){
            alert("Please enter a valid ticket quantity.")
            return
        }

        if(quantity > event.available_tickets){
            alert("Not enough tickets available!")
            return
        }

        if(!recordId){
            alert("Event information is missing. Please select the event again.")
            return
        }

        try{
            setSubmitting(true)

            const isLoaded = await loadRazorpayScript()

            if (!isLoaded) {
                throw new Error("Unable to load Razorpay. Please try again.")
            }

            const bookingData={
                customer_name: customerName.trim(),
                email: customerEmail.trim(),
                event_name: event.name,
                tickets: quantity,
                total_amount: totalAmount
            }

            const bookingResult = await submitBooking(bookingData)

            const submissionId= bookingResult.submissionId

            if(!submissionId){
                throw new Error("Booking submission ID was not returned.")
            }

            const orderResult= await createPaymentOrder({
                recordId, submissionId, amount: Math.round(totalAmount * 100)
            })

            const order=orderResult.data

            if (!order?.razorpayOrderId || !order?.keyId) {
                throw new Error("Payment order details are missing.");
            }

            const options={
                key: order.keyId, amount: order.amount, currency: order.currency, name: "Eventify",
                description: `Tickets for ${event.name}`, order_id: order.razorpayOrderId,
                prefill:{ name:customerName.trim(), email: customerEmail.trim() }, theme:{ color:"#6d28d9"},
                
                handler: function(response){

                    const userId = auth.currentUser?.uid
                    
                    if(userId){
                        const storageKey = `eventifyOrders_${userId}`
                        const oldOrders = JSON.parse(
                            localStorage.getItem(storageKey) || "[]"
                        )
                        const newOrder = {event:event, image:image, ticketCount: quantity, totalAmount: totalAmount, paymentId:response.razorpay_payment_id}
                        localStorage.setItem(
                            storageKey,
                            JSON.stringify([newOrder, ...oldOrders])
                        )
                    }
                    sessionStorage.removeItem("eventify")
                    console.log("MY NEW BOOKING HANDLER", response)
                    navigate('/bookingsuccess',{
                        state:{event:event, image:image, ticketCount: quantity, totalAmount: totalAmount, paymentId:response.razorpay_payment_id}
                    })
                },
                modal:{ ondismiss: function(){
                    alert("Payment window closed. Your booking is not confirmed yet.")
                } }
            }

            const razorpay = new window.Razorpay(options)
            razorpay.on('payment.failed', function(response){
                console.log("Payment Failed:", response)
            
                alert(
                    response.error.description ||
                    "Payment failed. Please try again."
                )
            })
            razorpay.open()
        } catch(error){
            console.log("Booking/Payment error :", error)
            alert(error.message || "Unable to start payment. Please try again.")
        } finally{
            setSubmitting(false)
        }
    }

    if(!event){
         return (
            <div className="text-center items-center justify-center flex flex-col min-h-screen bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 p-10 py-20 text-white">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">No event selected!</h2>
                <p className="text-xl md:text-2xl lg:text-3xl my-2">Please select an event before booking.</p>
                <button onClick={()=>{navigate('/events')}}
                     className= 'mt-5 border w-[50%] border-violet-600 hover:border-violet-950 rounded-full px-3 py-3 lg:py-4 md:px-5 text-lg md:text-xl lg:text-2xl hover:bg-violet-500 hover:text-violet-950 font-semibold bg-violet-950 text-white hover:shadow-2xl'>Explore Events</button>
            </div>
       )
    }

    return(
        <div className="py-10 bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 text-white">
            <article className='text-center'>
                <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold my-2'>Book Your Tickets</h1>
                <p className='text-sm md:text-base lg:text-lg pb-5'>Turn your favourite events into unforgettable memories!</p>
            </article>

            <section className='grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-10 my-10 justify-center items-center bg-white p-3 lg:p-10 mx-5 md:mx-10 lg:mx-15 text-violet-950 rounded-2xl'>

                {/* Event */}
                <section className="flex flex-col gap-2">
                    <img src={image} alt={event.name} className='w-full h-70 object-cover rounded-xl' />
                    <h2 className='font-bold text-lg md:text-xl lg:text-2xl'>{event.name}</h2>
                    <p className='text-sm md:text-base lg:text-lg'><i className='text-lg pr-1 fa-solid fa-location-dot'></i> {event.venue}</p>
                    <p className='text-sm md:text-base lg:text-lg'><i className='text-lg pr-1 fa-solid fa-calendar'></i> {event.date}</p>
                    <p className='text-sm md:text-base lg:text-lg'><i className="text-lg pr-1 fa-solid fa-ticket"></i> ₹{Number(event.price).toLocaleString("en-IN")} <span className='font-medium text-sm md:text-base lg:text-lg'>per ticket</span></p>
                </section>

                {/* Booking Details */}
                <section>
                    <article>
                        <h2 className='font-bold text-lg md:text-xl lg:text-2xl'>Booking Details</h2>
                        <p className='pt-1 text-sm md:text-base lg:text-lg'>Fill in your details to book your tickets.</p>
                    </article>

                    <form className="py-5" onSubmit={handleBooking}>
                        <div>
                            <label htmlFor="name" className="font-semibold">Your Name</label>
                            <input type="text" name="customer_name" value={customerName} id="name" 
                            onChange={(e)=>{setCustomerName(e.target.value)}} placeholder="Enter your name" required 
                            className="border-2 w-full p-2 mt-1 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                        </div>
                        <div className="my-3">
                            <label htmlFor="email" className="font-semibold">Email Address</label>
                            <input type="email" name="customer_email" value={customerEmail} id="email" 
                            onChange={(e)=>{setCustomerEmail(e.target.value)}} placeholder="you@example.com" required 
                            className="border-2 w-full p-2 mt-1 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                        </div>
                        <div>
                            <label htmlFor="number" className="font-semibold">Number of Tickets</label>
                            <input type="number" name="tickets" id="number" min={1} max={event.available_tickets} value={ticketCount} onChange={(e)=>setTicketCount(e.target.value)} required 
                            className="border-2 w-full p-2 mt-1 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                        </div>

                        <div className="flex justify-between items-center px-5  border-2 w-full p-2 mt-5 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 ">
                            <p className="font-semibold text-lg">Total Amount</p>
                            <p>₹ {totalAmount.toLocaleString("en-IN")}</p>
                        </div>

                        <button type="submit" disabled={submitting}
                         className="font-bold border-2 w-full p-3 mt-5 text-white outline-0 rounded-lg bg-violet-950 hover:bg-violet-800 cursor-pointer disabled:opacity-50">
                            <i className="text-lg pr-2 fa-solid fa-ticket"></i>
                             {submitting ? "Processing..." : "Proceed to Payment" }
                        </button>
                    </form>
                </section>
            </section>

            
        </div>
    )
}

export default Booking