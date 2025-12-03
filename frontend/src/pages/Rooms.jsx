import React, { useContext, useState, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import RoomsCard from '../components/RoomsCard';
import toast from 'react-hot-toast';


const Rooms = () => {
  const [tappedIndex, setTappedIndex] = useState(null);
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


    
  
    const handleTap = (index) => {
      // Toggle overlay for mobile tap
      setTappedIndex(tappedIndex === index ? null : index);
    };
  return (
    
   <div className='mt-26'>
     <h1 className="text-center font-semibold text-3xl sm:text-4xl md:text-5xl text-heading mx-auto">
         Popular Rooms
      </h1>
     <div className='flex flex-wrap items-center justify-center gap-12 mt-26'>
      {
        roomsData.map(room=>(
          <RoomsCard key={room._id} room={room} />
        ))
    }
    </div>
     
   </div>
  )
}

export default Rooms
