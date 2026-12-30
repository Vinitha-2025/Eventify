import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { auth } from "../firebase"

function Signup(){

    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[load,setLoad]=useState(false)
    const[showPass,setShowPass]=useState(false)
    const[showConfirm,setShowConfirm]=useState(false)
    const[pass,setPass]=useState("")
    const[confirm,setConfirm]=useState("")
    const[error,setError]=useState("")

    const handlePassword=()=>{
        setShowPass(!showPass)
    }

    const handleConfirmPassword=()=>{
        setShowConfirm(!showConfirm)
    }

    const navigate=useNavigate()

    const handlePass=(e)=>{
        setPass(e.target.value)
    }

    const handleConfirm=(e)=>{
        setConfirm(e.target.value)
    }

    const handleForm=async (e)=>{
        e.preventDefault()

        if(pass.length < 6){
            setError("Password must contain at least 6 characters.")
            return
        }

        if(pass !== confirm){
            setError("Passwords do not match!")
            return;
        }
        try{
            setLoad(true)
            setError("")

            const userCredential= await createUserWithEmailAndPassword(auth,email.trim(),pass)

            await updateProfile(userCredential.user,{displayName: name.trim()})
            alert("Account created successfully!")
            navigate("/")
        } catch(error){
            console.log("Signup Error: ",error)
            if(error.code === "auth/email-already-in-use"){
                setError("Email is already registered!")
            }
            else if(error.code === "auth/weak-password"){
                setError("Password must contain at least 6 characters.")
            }
            else if(error.code === "auth/invalid-email"){
                setError("Please enter a valid email.")
            }
            else{
                setError("Unable to create account. Please try again.")
            }
        } finally{
            setLoad(false)
        }
        
    }

    return(
        <div className="bg-linear-to-br from-violet-950 via-purple-900 to-indigo-950 min-h-screen flex justify-center items-start p-5 md:items-center">
            <div className="bg-violet-900/40 backdrop-blur-2xl mt-3 md:mt-0 w-full max-w-md min-h-105 text-white p-8 md:p-10 border border-violet-400/60 rounded-2xl shadow-2xl">
            <section className="text-center">
                <header>
                  <h1 className='font-bold text-white text-xl md:text-2xl lg:text-3xl'><span className='text-base md:text-xl lg:text-2xl'>🎉</span> Eventify</h1>
                </header>
                <h2 className="font-bold mt-3 text-xl md:text-2xl">Create Account</h2>
                <p className="text-sm md:text-base">Join Eventify and never miss an event again!</p>
                <form onSubmit={handleForm} className="w-full my-3 font-semibold text-sm md:text-base">
                    
                    {/* Name */}
                    <div className="my-4">
                        <label className="block text-left mb-1" htmlFor="name"><i className="fa-solid fa-user"></i> Full Name</label>
                        <input type="text" name="name" onChange={(e)=>{setName(e.target.value)}} required autoComplete="name" placeholder="Enter your name" value={name} id="name" className="border-2 w-full p-3 border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                    </div>

                    {/* Email */}
                    <div className="my-4">
                        <label className="block text-left mb-1" htmlFor="email"><i className="fa-solid fa-envelope"></i> Email Address</label>
                        <input type="email" name="email" onChange={(e)=>{setEmail(e.target.value)}} required autoComplete="email" placeholder="Enter your email" value={email} id="email" className="border-2 w-full p-3  border-violet-300/50 outline-0 rounded-lg bg-violet-950/30 "/>
                    </div>

                    {/* Password */}
                    <div className="my-2">
                        <label className="text-left block mb-1" htmlFor="pass"><i className="fa-solid fa-lock"></i> Password</label>
                        <div className="relative">
                            <input type={showPass ? "text" : "password" } name="password" onChange={(e)=>{handlePass(e)}} value={pass} minLength={6} id="pass" autoComplete="new-password" placeholder="Enter your password" required className="border-violet-300/50 outline-0 rounded-lg bg-violet-950/30  border-2 w-full p-3 " />
                            <i onClick={handlePassword} className={`absolute cursor-pointer top-4.5 right-3 fa-solid ${showPass ? "fa-eye" : "fa-eye-slash"}`}></i>
                        </div>
                    </div>
                    <p className="text-xs text-violet-200 mt-1 text-left">
                        Password must contain at least 6 characters.
                    </p>

                    {/* Confirm Password */}
                    <div className="my-2">
                        <label className="text-left block mb-1" htmlFor="confirmpass"><i className="fa-solid fa-lock"></i> Confirm Password</label>
                        <div className="relative">
                            <input type={showConfirm ? "text" : "password" } name="confirmPassword" onChange={(e)=>{handleConfirm(e)}} minLength={6} value={confirm} id="confirmpass" autoComplete="new-password" placeholder="Enter your confirm password" required className="border-violet-300/50 outline-0 rounded-lg bg-violet-950/30  border-2 w-full p-3 " />
                            <i onClick={handleConfirmPassword} className={`absolute cursor-pointer top-4.5 right-3 fa-solid ${showConfirm ? "fa-eye" : "fa-eye-slash"}`}></i>
                        </div>
                    </div>

                {
                    error && (
                        <p className="text-sm md:text-lg lg:text-xl text-red-500 font-bold" >{error}</p>
                    )
                }

                    {/* Signup Button */}
                    <div>
                        <button type="submit" disabled={load}
                        className="bg-white font-bold disabled:opacity-50 cursor-pointer text-violet-950 w-full my-6 p-3 rounded-lg hover:bg-violet-200">{load ? "Creating Account..." : "Sign up"}</button>
                    </div>
                </form>
                <p>Already have an account? <Link to="/login">Login</Link></p>
            </section>
            </div>
        </div>
    )
}

export default Signup