import React, { useContext, useState, useEffect } from 'react'
import {
  MapPin,
  XCircle,
  Users,
  Phone,
  User,
  Wifi,
  Car,
  Star,
  Calendar,
  CheckCircle,
  Coffee,
  Tv,
  Wind,
  Bath,
  Utensils,
  Building,
  TreePine,
  Eye,
  Mountain
} from 'lucide-react'

import { AppContext } from '../context/AppContext'
import { useParams } from 'react-router-dom'
const SingleRoom = () => {



  const {id} = useParams()
  const {} = useContext(AppContext)

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [persons, setPersons] = useState('')

  
  const [selectedImage, setSelectedImage] = useState(0)
  const [roomsData, setRoomsData] = useState([])
  const [room, setRoom] = useState([])
  
      
      
          
            const getAllRooms = async()=>{
              try {
                const {data} = await axios.get('/api/room/all-rooms', {withCredentials:true})
                if(data.success){
                  toast.success(data.message)
                  
                  setRoomsData(data.room)
                }else{
                  toast.error(data.message)
                }
              } catch (error) {
                toast.error(error.message)
                
              }
            }

           const getSingle = async()=>{
            const room = await roomsData.find( (room) => room._id === id)
            setRoom(room)
           } 
          
            useEffect(()=>{
              getAllRooms(),
              getSingle
            }, [])


  const getAmenityIcon = (amenity)=>{
      const iconMap = {
        "Ocean View": Eye,
        "City View": Building,
        "Mountain View": Mountain,
        "Garden View":  TreePine,
        "Balcony": Building,
        "Free Wifi" : Wifi,
        "Premium Wifi": Wifi,
        "Room Service": Utensils,
        "Mini Bar": Coffee,
        "Work Desk": Building,
        "Concierge Service": User,
        "Breakfast Included": Coffee,
        Parking: Car,
        "Smart Tv": Tv,
        "Spa Access": Bath,
        "Pool Access": Bath,
        Kitchen: Utensils,
        "Living Area": Building,
        "Private Area": Building,
        "Butler Service": User,
        Jacuzzi: Bath,
        "Panoramic View": Eye
      }
      return iconMap[amenity] || CheckCircle;
  }

  
 
  return (
    <div className='py-24 min-h-screen bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 py-8'>
        <div className='bg-white/50 shadow-lg rounded-2xl p-8 mb-8'>
        <div className='flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6'>
          <div className='flex-1'>
            <h1 className='text-4xl text-gray-800 font-bold'>{room.roomType}</h1>
            <div className='flex gap-2 items-center mb-2 text-gray-600'>
              <MapPin className='w-5 h-5' />
              <span>{room.hotel.hotelAddress}</span>
            </div>
            <div className='flex items-center gap-4'>
                <div className='flex items-center gap-1'>
                  <Star className='w-5 h-5 text-yellow-200 fill-current' />
                  <span>{room.hotel.rating}</span>
                </div>
                <div className={` flex items-center gap-2 px-2 py-1 rounded-full text-sm font-medium ${room.isAvailable ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                 {
                  room.isAvailable ? <><CheckCircle className='w-4 h-4'/> Available</> : <><XCircle className='w-4 h-4' /> Unavailable</>
                 }
                </div>
            </div>
          </div>
          <div className='text-right'>
            <div className='text-green-600 mb-2 text-3xl font-bold'>
              ${room.pricePerNight} <span>/Night</span>
            </div>
            <div className='flex flex-col items-center gap-2'>
            <div className='flex items-center gap-2'>
            <User className='w-4 h-4'/>
            <span>{room.hotel.owner}</span>
            </div>
            <div className='flex items-center gap-2'>
            <Phone className='w-4 h-4'/>
            <span>+92 3124867459</span>
            </div>
            </div>
          </div>
        </div>
        </div>
<div className='bg-white/50 shadow-lg rounded-2xl p-8 mb-8'>
      <h2 className='text-2xl font-bold  text-gray-600 mb-4'>Room Gallery</h2>
      <div className='grid lg:grid-cols-3 gap-6'>
        <div className='lg:col-span-2'>
          <img src={`http://localhost:5000/upload/${room.images[selectedImage]}`} alt="" className="w-full h-96 object-cover rounded-xl" />
        </div>
        <div className='grid grid-cols-2 lg:grid-cols-1 gap-4'>
          {
            room.images.map((image, index)=>(
              <img key={index} src={image} alt=""
               className="h-24 lg:h-20 rounded-lg opacity-60 hover:opacity-100 hover:border-3 hover:border-blue-500"
               onClick={() => setSelectedImage(index)}
               />
            ))
          }
        </div>
      </div>
      </div>
       
       <div className='grid lg:grid-cols-3 gap-8'>
        <div className='lg:col-span-2'>
          <div className='bg-white/50 shadow-lg rounded-2xl p-4 mb-4'>
          <h2 className='text-gray-800 text-2xl font-bold'>About This Room</h2>
          <p className='text-gray-600 leading-relaxed'>{room.description}</p>
          </div>
           <div className='bg-white/50 shadow-lg rounded-2xl p-4 mb-4'>
          <h2 className='text-gray-800 text-2xl font-bold mb-4'>Room Amenities</h2>
          <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
            {
              room.amenities.map((amenity, index)=>{
                const IconComponent = getAmenityIcon(amenity);
                return(
                  <div key={index}
                className='flex items-center gap-3 p-3 bg-blue-50 rounded-lg'
                >
                  <IconComponent className="w-5 h-5 text-blue-600" />
                  <span className='text-gray-700 font-medium'>{amenity}</span>
                </div>
                )
              })
            }
          </div>
          </div>
          <div className='bg-white/50 shadow-lg rounded-2xl p-4 mb-4'>
          <h2 className='text-gray-800 text-2xl font-bold mb-4'>Hotel Amenities</h2>
          <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
            {
              room.hotel.amenities.map((amenity, index)=>{
                const IconComponent = getAmenityIcon(amenity);
                return(
                  <div key={index}
                className='flex items-center gap-3 p-3 bg-blue-50 rounded-lg'
                >
                  <IconComponent className="w-5 h-5 text-blue-600" />
                  <span className='text-gray-700 font-medium'>{amenity}</span>
                </div>
                )
              })
            }
          </div>
          </div>
        </div>
        <div className='col-span-1'>
          <div className='bg-white/50 shadow-lg rounded-2xl py-8 px-4'>
          <h2 className='text-2xl text-gray-700 font-bold mb-6'>Booking This Room</h2>
          <div className='mb-4'>
            <label htmlFor="" className='flex items-center text-sm font-medium gap-2 mb-2'>
              <Calendar className='w-4 h-4'/>check-in Date
              </label>
              <input type="date"
              value={checkIn}
              onChange={(e)=>setCheckIn(e.target.value)}
              className='px-4 py-3 border border-gray-300 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              />
          </div>
          <div className='mb-4'>
            <label htmlFor="" className='flex items-center text-sm font-medium gap-2 mb-2'>
              <Calendar className='w-4 h-4'/>check-out Date
              </label>
              <input type="date"
              value={checkOut}
              onChange={(e)=>setCheckOut(e.target.value)}
              className='px-4 py-3 border border-gray-300 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              />
          </div>
          <div className='mb-4'>
            <label htmlFor="" className='flex items-center text-sm font-medium gap-2 mb-2'>
              <User className='w-4 h-4'/>Persons
              </label>
              <input type="number"
              value={persons}
              onChange={(e)=>setPersons(e.target.value)}
              className='px-4 py-3 border border-gray-300 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              />
          </div>

          <div className='border-t pt-4 mt-6'>
            <div className='flex items-center justify-between mb-4'>
              <span className='text-gray-600'>Priceper night</span>
              <span className='text-xl font-bold'>${room.pricePerNight}</span>
            </div>
          </div>

          <button
          type='submit'
          disabled={!room.isAvailable} 
          className='w-full bg-blue-500 rounded-md py-3 text-white'>{room.isAvailable ? "Check Availablity" : "Not Available"}
          </button>
          </div>
          
        </div>
       </div>

      </div>
      </div>
      
      
    
  )
}

export default SingleRoom
