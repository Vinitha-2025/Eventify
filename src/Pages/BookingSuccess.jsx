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