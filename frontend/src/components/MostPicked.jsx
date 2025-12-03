import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion'; // use framer-motion, not motion/react
import {toast} from 'react-hot-toast'
import { AppContext } from '../context/AppContext';

export default function MostPicked() {
  const [tappedIndex, setTappedIndex] = useState(null);
  const {navigate, axios} = useContext(AppContext)

  const [hotelsData, setHotelsData] = useState([])

   const getAllHotels = async()=>{
    try {
      const {data} = await axios.get('/api/hotel/all-hotels', {withCredentials:true})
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
useEffect(()=>{
  getAllHotels();
},[])
  const handleTap = (index) => {
    // Toggle overlay for mobile tap
    setTappedIndex(tappedIndex === index ? null : index);
  };

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-center font-semibold text-3xl sm:text-4xl md:text-5xl text-heading mx-auto">
        Most Picked Hotels
      </h1>
      <p className="text-paragraph text-md mt-2 text-center max-w-lg mx-auto">
        Explore our top-rated rooms, loved by guests for comfort and location.
      </p>

      <div className="flex flex-wrap gap-8 mx-auto max-w-7xl mt-16 items-center justify-center">
        {hotelsData.map((item, index) => (
          <motion.div
            key={index}
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
            className="relative group rounded-xl overflow-hidden cursor-pointer w-full max-w-xs sm:w-60 md:w-72"
            onClick={() => handleTap(index)} // handle tap for mobile
          >
            <img
              src={`http://localhost:5000/upload/${item.image}`}
              alt={item.name || "hotel"}
              className="w-full h-60 object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />

            {/* Responsive Overlay */}
            <div
              className={`absolute inset-0 bg-black/60 md:bg-black/50 
              flex flex-col justify-end px-4 py-3 text-white 
              transition-all duration-300
              ${
                tappedIndex === index
                  ? "opacity-100"
                  : "opacity-100 md:opacity-0 md:group-hover:opacity-100"
              }`}
            >
              <h1 className="text-lg font-semibold">{item.name}</h1>
              <p className="text-sm">{item.hotelAddress}</p>
              <h1 className="text-md font-bold mt-1">{item.price}</h1>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
