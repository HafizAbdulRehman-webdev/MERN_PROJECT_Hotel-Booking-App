import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext'

import {MapPin, Star , Phone, Trash2} from 'lucide-react'
import {toast} from 'react-hot-toast'
import { useState } from 'react'
import { useEffect } from 'react'

const AllHotels = () => {
  const { navigate, axios } = useContext(AppContext)

  const [hotelsData, setHotelsData] = useState([])

  

  const getOwnerHotels = async()=>{
    try {
      const {data} = await axios.get('/api/hotel/owner-hotels', {withCredentials:true})
      if(data.success){
        toast.success(data.message)
        setHotelsData(data.hotel)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
const deleteHotel = async(id)=>{
    try {
      const {data} = await axios.delete(`/api/hotel/delete-hotel/${id}`)
      if(data.success){
        toast.success(data.message)
       const updateHotel = await axios.get('/api/hotel/owner-hotels', {withCredentials:true})
       setHotelsData(updateHotel.data.hotel)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

 useEffect(()=>{
  getOwnerHotels();
  
 }, [])
  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-blue-50 to-indigo-100  px-4 py-8 sm:px-6 md:px-12 lg:px-24'>
      <div className='max-w-9xl mx-auto'>
        
          <div className='bg-white shadow-lg w-full p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl mb-8'>
            <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
              {/* Heading Section */}
              <div className='flex flex-col'>
                <h1 className='text-gray-800 font-bold text-xl sm:text-2xl md:text-3xl mb-1'>
                  Premium Hotels Collection
                </h1>
                <p className='text-gray-600 text-sm sm:text-base font-medium'>
                  Discover exceptional stays around the world
                </p>
              </div>

              {/* Add Hotel Button */}
              <button
                onClick={() => navigate('/owner/add-hotel')}
                className='bg-primary text-white px-4 py-2 text-sm sm:text-base rounded-md hover:bg-primary-dark transition'
              >
                Add Hotel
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
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Locatoin</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Hotel owner</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>contact</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>rating</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>price/night</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Amenities</th>
                <th className='px-6 py-4 text-sm font-semibold uppercase tracking-tighter text-left'>Action</th>
              </tr>
            </thead>
            
            
              <tbody className='divide-y divide-gray-100'>
              {
                hotelsData.map((hotel, index)=>(
                <tr key={index} className='hover:bg-blue-50 cursor-pointer transition-all duration-200 '>
                  <td className='px-6 py-4'>
                    <div className='flex items-center space-x-2'>
                      <div className='relative'>
                        <img src={`http://localhost:5000/upload/${hotel.image}`} alt={hotel.hotelName} className="w-20 h-16 rounded-xl object-cover shadow-md" />
                        <div className='absolut inset-0 bg-gradient-to-t from-black/200 to-transparent rounded-xl'></div>
                      </div>
                      <div>
                        <h3 className='text-gray-800 hover:text-blue-600  text-lg font-semibold'>{hotel.hotelName}</h3>
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <MapPin className='w-4 h-4 flex-shrink-0 text-gray-400 mt-1' />
                      <span className='text-sm text-gray-600 leading-relaxed'>{hotel.hotelAddress}</span>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      
                      <span className='text-sm text-gray-600 leading-relaxed'>{hotel.owner.name}</span>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <Phone className='w-4 h-4 flex-shrink-0 text-gray-400 mt-1' />
                      <span className='text-sm text-gray-600 leading-relaxed'>+92 3158882644</span>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <Star className='w-4 h-4 flex-shrin mt-1 text-yellow-400 fill-current' />
                      <span className='text-sm text-gray-600 leading-relaxed'>{hotel.rating}</span>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      
                      <span className='text-lg  text-green-600 leading-relaxed'>{hotel.price}</span>
                    </div>
                  </td>
                <td className='px-2 py-4'>
                    <div className='flex space-x-1 items-start'>
                      
                      {hotel.amenities.split(",").map(amenities=>(
                        <div className='bg-green-50 px-2 py-1 rounded-md text-sm'>{amenities}</div>
                      ))}
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='flex space-x-2 items-start'>
                      <Trash2 className='w-5 h-5 flex-shrin mt-1 text-red-400 fill-current' onClick={()=>deleteHotel(hotel._id)}/>
                      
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

export default AllHotels
