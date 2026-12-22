import {BrowserRouter,Routes, Route} from 'react-router-dom'
import Navbar from "./Components/Navbar"
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Feature from './Pages/Feature'
import Events from './Pages/Events'
import HowitWork from './Pages/HowitWork'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Footer from './Components/Footer'
import Booking from './Pages/Booking'
import BookingSuccess from './Pages/BookingSuccess'
import ProtectedRoute from './Components/ProtectedRoute'
import MyOrder from './Pages/MyOrders'
import ScrollProgress from './Components/ScrollProgress'

function App() {

  return (
    <BrowserRouter>
      <ScrollProgress/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/howitwork' element={<HowitWork/>} />
        <Route path='/events' element={<Events/>} />
        <Route path='/feature' element={<Feature/>} />
        <Route path='/booking' element={<ProtectedRoute> <Booking/> </ProtectedRoute>}/>
        <Route path='/bookingsuccess' element={<ProtectedRoute><BookingSuccess/></ProtectedRoute>} />
        <Route path='/myorder' element={<ProtectedRoute><MyOrder/></ProtectedRoute>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App


