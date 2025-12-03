
import {  Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Hotels from './pages/Hotels'
import Rooms from './pages/Rooms'
import SingleRoom from './pages/SingleRoom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import MyBookings from './pages/MyBookings'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import OwnerLayout from './pages/owner/OwnerLayout'
import { Toaster } from 'react-hot-toast'
import AllHotels from './pages/owner/AllHotels'
import AllRooms from './pages/owner/AllRooms'
import AddHotel from './pages/owner/AddHotel'
import RegisterRoom from './pages/owner/RegisterRoom'
import Bookings from './pages/owner/Bookings'



function App() {
  const {owner, setOwner} = useContext(AppContext)
  const ownerPath = useLocation().pathname.includes("owner")

  return (
    <div>
      <Toaster />
      {
        !ownerPath ? <Navbar /> : '' 
      }
      <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/hotels' element={<Hotels />} />
      <Route path='/rooms' element={<Rooms />} />
      <Route path='/single-room/:id' element={<SingleRoom />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/login' element={<Login />} />
      <Route path='/my-bookings/' element={<MyBookings />} />

      <Route path='/owner' element={owner ? <OwnerLayout /> : <Login />}>
      <Route index element={<AllHotels /> } />
      <Route path='all-rooms' element={owner ? <AllRooms /> : <Login />} />
      <Route path='add-hotel' element={owner ? <AddHotel /> : <Login />} />
      <Route path='register-room' element={owner ? <RegisterRoom /> : <Login />} />
      <Route path='bookings' element={!owner ?<Login /> : <Bookings />  } />
      </Route>
      </Routes>
      {
        !ownerPath ? <Footer /> : '' 
      }
    </div>
  )
}

export default App
