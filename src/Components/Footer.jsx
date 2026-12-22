import { Link } from "react-router-dom"

function Footer(){

    return(
        <footer className="bg-white border-t border-violet-100">
            <div className="max-w-7xl mx-10">
                <section className="py-5 px-5 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-12 justify-around">
                    <article>
                        <h1 className='font-bold text-violet-950 text-xl md:text-2xl lg:text-3xl'><span className='rounded-sm bg-violet-700 text-white px-1'>🎉</span> Eventify</h1>
                        <p className="text-violet-700 font-semibold mt-3">Discover. Book. Experience.</p>
                        <p className="text-gray-600 leading-6 mt-2 max-w-xs">Your ultimate destination for unforgettable events and experiences.</p>
                        <div className="flex gap-3 mt-5">
                            <i className="fa-brands fa-facebook  text-lg text-violet-800 bg-white rounded-full p-2 hover:bg-violet-800 hover:text-white cursor-pointer transition-colors"></i>
                            <i className="fa-brands fa-instagram  text-lg text-violet-800 bg-white rounded-full p-2 hover:bg-violet-800 hover:text-white cursor-pointer transition-colors"></i>
                            <i className="fa-brands fa-youtube  text-lg text-violet-800 bg-white rounded-full p-2 hover:bg-violet-800 hover:text-white cursor-pointer transition-colors"></i>
                            <i className="fa-brands fa-x-twitter  text-lg text-violet-800 bg-white rounded-full p-2 hover:bg-violet-800 hover:text-white cursor-pointer transition-colors"></i>
                            <i className="fa-brands fa-linkedin  text-lg text-violet-800 bg-white rounded-full p-2 hover:bg-violet-800 hover:text-white cursor-pointer transition-colors"></i>
                        </div>
                    </article>

                    <article className="flex flex-col gap-1 md:gap-3">
                        <h2 className="text-lg text-violet-950 font-bold mb-1">Quick Links</h2>
                        <Link onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="text-gray-600 hover:text-violet-700 transition-colors" to='/'>Home</Link>
                        <Link onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="text-gray-600 hover:text-violet-700 transition-colors" to='/howitwork'>How it Work</Link>
                        <Link onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="text-gray-600 hover:text-violet-700 transition-colors" to='/events'>Events</Link>
                        <Link onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="text-gray-600 hover:text-violet-700 transition-colors" to='/feature'>Feature Events</Link>
                        <Link onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="text-gray-600 hover:text-violet-700 transition-colors" to='/contact'>Contact</Link>
                    </article>

                    <article className="flex flex-col gap-1 md:gap-3">
                        <h2 className="text-lg text-violet-950 font-bold mb-1">Support</h2>
                        <Link onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="text-gray-600 hover:text-violet-700 transition-colors" to='/contact'>Help Center</Link>
                        <Link  className="text-gray-600 hover:text-violet-700 transition-colors"  to="/howitwork#faqs">FAQs</Link>
                    </article>
                </section>
                <hr className="border-violet-200"/>
                <section className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-gray-600 text-center my-6">
                    <p>© 2026 Eventify. All rights reserved.</p>
                    <p>Made with ❤️ for Event Lovers</p>
                </section>
            </div>

        </footer>
    )
}

export default Footer