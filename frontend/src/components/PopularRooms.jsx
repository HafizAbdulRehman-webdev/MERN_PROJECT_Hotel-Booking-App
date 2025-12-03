import React, { useContext, useState, useEffect } from 'react';
import { hotelsData } from '../assets/assets';
import RoomsCard from './RoomsCard';
import { AppContext } from '../context/AppContext';
import toast from 'react-hot-toast';


export default function PopularRooms() {
  
    const { navigate, axios} = useContext(AppContext)
    const [roomsData, setRoomsData] = useState([])

    
    
        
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
        
          useEffect(()=>{
            getAllRooms()
          }, [])

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-center font-semibold text-3xl sm:text-4xl md:text-5xl text-heading mx-auto">
        Popular Rooms
      </h1>
      <p className="text-paragraph text-md mt-2 text-center max-w-lg mx-auto">
        Explore our top-rated rooms, loved by guests for comfort and location.
      </p>
   <div 
   className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center mt-10 max-w-7xl mx-auto gap-8'>
    {
        roomsData.map(room=>(
            <RoomsCard key={room._id} room={room} />
        ))
    }
    
   </div>
      
    </div>
  );
}
