import { useNavigate } from "react-router-dom"

function BookingSuccess(){

    const navigate=useNavigate()

    return(
        <div className="flex min-h-screen justify-center items-center bg-linear-to-br from-violet-50 to-indigo-100 p-5">
            <article className='bg-white p-8 md:p-10 rounded-2xl shadow-lg w-full max-w-md text-center flex flex-col justify-center items-center'>
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                    <i className="fa-solid fa-check text-green-600 text-5xl"></i>
                </div>
                <h1 className='text-2xl text-violet-950 md:text-3xl lg:text-4xl font-bold my-2'>Booking Confirmed!</h1>
                <p className='text-sm md:text-base lg:text-lg text-violet-800'>Thank you for booking with Eventify.</p>
                <p className='text-sm md:text-base lg:text-lg pb-5 text-violet-800'>Your payment response was received successfully.</p>
                <button onClick={()=>{navigate('/')}}
                className="p-3 mb-3 w-full text-white outline-0 rounded-lg border-violet-200 border-2 bg-violet-900 hover:bg-white hover:text-violet-800 cursor-pointer transition">Go to Home</button>
                <button onClick={()=>{navigate('/myorder')}} 
                className="p-3 w-full text-violet-800 border-violet-200 border-2 hover:text-white outline-0 rounded-lg bg-white hover:bg-violet-900 cursor-pointer transition">View my order</button>
            </article>
        </div>
    )
}

export default BookingSuccess




// import { useLocation, useNavigate } from "react-router-dom"

// function BookingSuccess() {

//     const navigate = useNavigate()
//     const location = useLocation()

//     const {
//         event,
//         image,
//         ticketCount,
//         totalAmount,
//         paymentId
//     } = location.state || {}

//     return (
//         <div className="flex min-h-screen justify-center items-center bg-linear-to-br from-violet-50 to-indigo-100 p-5">

//             <article className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center flex flex-col items-center">

//                 {/* Green Tick */}
//                 <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
//                     <i className="fa-solid fa-check text-green-600 text-4xl"></i>
//                 </div>

//                 <h1 className="text-2xl md:text-3xl font-bold text-violet-950 my-2">
//                     Booking Confirmed!
//                 </h1>

//                 <p className="text-sm md:text-base text-violet-800">
//                     Thank you for booking with Eventify.
//                 </p>

//                 <p className="text-sm text-violet-700 mt-1 mb-5">
//                     Your payment response was received successfully.
//                 </p>

//                 {/* Booking Details */}
//                 <div className="w-full bg-violet-50 rounded-xl p-4 text-left">

//                     <h2 className="font-bold text-lg text-violet-950 mb-3">
//                         Booking Details
//                     </h2>

//                     <div className="space-y-3 text-sm md:text-base">

//                         <div className="flex justify-between gap-3">
//                             <span className="text-violet-700">Event Name</span>
//                             <span className="font-semibold text-right">{event?.name}</span>
//                         </div>

//                         <div className="flex justify-between">
//                             <span className="text-violet-700">Tickets</span>
//                             <span className="font-semibold">{ticketCount}</span>
//                         </div>

//                         <div className="flex justify-between">
//                             <span className="text-violet-700">Total Amount</span>
//                             <span className="font-bold text-violet-950">
//                                 ₹{Number(totalAmount || 0).toLocaleString("en-IN")}
//                             </span>
//                         </div>

//                         <div className="border-t border-violet-200 pt-3">
//                             <p className="text-violet-700 mb-1">Payment ID</p>
//                             <p className="font-semibold text-xs md:text-sm break-all">
//                                 {paymentId}
//                             </p>
//                         </div>

//                     </div>
//                 </div>

//                 <button
//                     onClick={() => navigate('/')}
//                     className="p-3 mt-5 w-full text-white rounded-lg border-2 border-violet-900 bg-violet-900 hover:bg-white hover:text-violet-800 cursor-pointer"
//                 >
//                     Go to Home
//                 </button>

//                 <button
//                     onClick={() => navigate('/myorder')}
//                     className="p-3 mt-3 w-full text-violet-800 border-2 border-violet-200 hover:text-white rounded-lg bg-white hover:bg-violet-900 cursor-pointer"
//                 >
//                     View My Orders
//                 </button>

//             </article>
//         </div>
//     )
// }

// export default BookingSuccess
