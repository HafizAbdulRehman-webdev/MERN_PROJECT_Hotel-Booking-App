import React, { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import {MapPin, Star , Phone, Trash2, Building} from 'lucide-react'
import { AppContext } from '../../context/AppContext'




const AllRooms = () => {
  const { navigate, axios} = useContext(AppContext)
  const [roomsData, setRoomsData] = useState([])

  const getOwnerRooms = async()=>{
    try {
      const {data} = await axios.get('/api/room/owner-rooms', {withCredentials:true})
      if(data.success){
        toast.success(data.message)
        console.log(data.room)
        setRoomsData(data.room)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      console.log(error)
    }
  }

  useEffect(()=>{
    getOwnerRooms()
  }, [])

  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-blue-50 to-indigo-100  px-4 py-8 sm:px-6 md:px-12 lg:px-24'>
      <div className='max-w-9xl mx-auto'>
        
          <div className='bg-white shadow-lg w-full p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl mb-8'>
            <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
              {/* Heading Section */}
              <div className='flex flex-col'>
                <h1 className='text-gray-800 font-bold text-xl sm:text-2xl md:text-3xl mb-1'>
                  Your All Rooms
                </h1>
                <p className='text-gray-600 text-sm sm:text-base font-medium'>
                  manage your rooms here</p>
              </div>

              {/* Add Hotel Button */}
              <button
                onClick={() => navigate('/owner/register-room')}
                className='bg-primary text-white px-4 py-2 text-sm sm:text-base rounded-md hover:bg-primary-dark transition'
              >
                Register Room
              </button>
            </div>
          </div>
          
          {/* {hotel table} */}

          <div className='bg-white rounded-2xl shadow-xl overflow-hidden'>
          <div className='overflow-x-auto'>
          <table className='w-full'>
           
            
             <thead className='bg-gradient-to-t from-blue-600 to-indigo-600 text-white'>
              <tr>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Hotel</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Room Type</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Locatoin</th>
                
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>rating</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>price/night</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Amenities</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Action</th>
              </tr>
            </thead>
            
            
              <tbody className='divide-y divide-gray-100'>
              {
                roomsData.map((room, index)=>(
                <tr key={index} className='hover:bg-blue-50 cursor-pointer transition-all duration-200 '>
                  <td className='px-6 py-4'>
                    <div className='flex items-center space-x-2'>
                      <div className='relative'>
                        <img src={`http://localhost:5000/upload/${room.hotel.image}`} alt={room.roomType} className="w-20 h-16 rounded-xl object-cover shadow-md" />
                        <div className='absolut inset-0 bg-gradient-to-t from-black/200 to-transparent rounded-xl'></div>
                      </div>
                      <div>
                        <h3 className='text-gray-800 hover:text-blue-600  text-lg font-semibold'>{room.hotel.hotelName}</h3>
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <Building className='w-4 h-4 flex-shrink-0 text-gray-400 mt-1' />
                      <span className='text-lg font-bold text-gray-800 leading-relaxed'>{room.roomType}</span>
                    </div>
                  </td>

                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <MapPin className='w-4 h-4 flex-shrink-0 text-gray-400 mt-1' />
                      <span className='text-sm text-gray-600 leading-relaxed'>{room.hotel.hotelAddress}</span>
                    </div>
                  </td>
                  
                  
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <Star className='w-4 h-4 flex-shrin mt-1 text-yellow-400 fill-current' />
                      <span className='text-sm text-gray-600 leading-relaxed'>{room.hotel.rating}</span>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      
                      <span className='text-lg  text-green-600 leading-relaxed'>{room.hotel.price}</span>
                    </div>
                  </td>
                <td className='px-2 py-4'>
                    <div className='flex space-x-1 items-start'>
                      
                      {room.amenities.map(amenities=>(
                        <div className='bg-green-50 px-2 py-1 rounded-md text-sm'>{amenities}</div>
                      ))}
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <Trash2 className='w-5 h-5 flex-shrin mt-1 text-red-400 fill-current' />
                      
                    </div>
                  </td>
                
                
                </tr>
                
                ))
              }
            </tbody>
            
           
          </table>
          </div>
          </div>
        
      </div>
    </div>
  )
}

export default AllRooms;
