import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase"

function Login(){

    const[email,setEmail]=useState("")
    const[pass,setPass]=useState("")
    const[load,setLoad]=useState(false)
    const[error,setError]=useState("")
    const[showPass,setShowPass]=useState(false)

    const location = useLocation()
    const from = location.state?.from
    const selectedEvent = from?.state?.event
    const eventName = selectedEvent?.data?.name || selectedEvent?.name

    const handlePass=()=>{
        setShowPass(!showPass)
    }

    const navigate=useNavigate()

    const handleSubmit=async (e)=>{
        e.preventDefault()
        try{
            setLoad(true)
            setError("")
            await signInWithEmailAndPassword(auth,email.trim(),pass)
            alert("Login Successful!")
            if(from?.pathname){
                navigate({
                  pathname: from.pathname,
                  search: from.search,
                  hash: from.hash
                }, {
                  replace: true,
                  state: from.state
                 })
            } else {
               navigate("/")
            }
        } catch(error){
            console.log("Login error: ",error)
            if(error.code === "auth/invalid-credential"){
                setError("Invalid email or password!")
            }
            else if(error.code === "auth/invalid-email"){
                setError("Please enter a valid email.")
            }
            else{
                setError("Unable to login. Please try again.")
            }
        } finally{
            setLoad(false)
        }
    }

    return(
        <div className="bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 min-h-dvh flex justify-center items-start p-5 md:items-center overflow-x-hidden">
            <div className="bg-violet-900/40 backdrop-blur-2xl w-full max-w-md text-white p-6 md:p-10 border border-violet-400/60 rounded-2xl shadow-2xl">
            <section className="text-center">
                <header>
                  <h1 className='font-bold text-white text-xl md:text-2xl lg:text-3xl'><span className='text-base md:text-xl lg:text-2xl'>🎉</span> Eventify</h1>
                </header>
                <h2 className="font-bold mt-3 text-xl md:text-2xl">Welcome Back!</h2>
                <p className="text-sm md:text-base">Sign in to continue to Eventify</p>

                {location.state?.from && (
                    <p className="text-sm text-yellow-300 font-semibold mt-3">
                        Please login to continue booking
                        {location.state.eventName && `: ${location.state.eventName}`}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="w-full my-3 font-semibold text-sm md:text-base">

                    {/* Email */}
                    <div className="my-4">
                        <label className="block text-left mb-1" htmlFor="email"><i className="fa-solid fa-envelope"></i> Email Address</label>
                        <input type="email" name="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} required autoComplete="email" placeholder="Enter your email" id="email" className="border-2 w-full p-3  border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                    </div>

                    {/* Password */}
                    <div className="my-2">
                        <label className="text-left block mb-1" htmlFor="pass"><i className="fa-solid fa-lock"></i> Password</label>
                        <div className="relative">
                            <input value={pass} name="password" onChange={(e)=>{setPass(e.target.value)}} type={showPass ? "text" : "password" } required autoComplete="current-password" id="pass" placeholder="Enter your password" className="border-violet-300/50 outline-0 rounded-lg bg-violet-950/30  border-2 w-full p-3 " />
                            <i onClick={handlePass} className={`absolute cursor-pointer top-4.5 right-3 fa-solid ${showPass ? "fa-eye" : "fa-eye-slash"}`}></i>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:gap-3 justify-between gap-1">
                        <section className="cursor-pointer">
                            <input type="checkbox" id="remember"/>
                            <label htmlFor="remember"> Remember me</label>
                        </section>
                        <p className="cursor-pointer">Forgot Password ?</p>
                    </div>
                    {
                        error && (
                            <p className="text-sm md:text-base text-red-400 font-bold mt-3">{error}</p>
                        )
                    }

                    {/* Login Button */}
                    <div>
                        <button type="submit" disabled={load}
                        className="bg-white font-bold cursor-pointer text-violet-950 w-full my-6 p-3 rounded-lg hover:bg-violet-200 disabled:opacity-50">{load ? "Logging in..." : "Login"}</button>
                    </div>
                </form>
                <p>Don't have an account? <Link to="/signup">Signup</Link></p>
            </section>
            </div>
        </div>
    )
}

export default Login