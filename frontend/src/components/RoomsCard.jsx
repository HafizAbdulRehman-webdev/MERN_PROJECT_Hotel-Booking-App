import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import {motion} from 'motion/react'

const RoomsCard = ({room}) => {
    const {navigate} = useContext(AppContext)
  return (
    <motion.div
    whileHover={{scale : 1.1}}
    transition={{duration: 2, ease : "easeInOut"}} 
    className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={`http://localhost:5000/upload/${room.images[0]}`}
        alt={room.roomType}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <h1 className="text-xl font-semibold mb-2">{room.roomType}</h1>
        <div className='flex  justify-between items-center '>
            <p className="text-gray-600 mb-4">${room.pricePerNight} / night</p>
        <button
          onClick={()=>{navigate(`/single-room/${room._id}`)}}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          See Details
        </button>
        </div>
      </div>
    </motion.div>
  );
};

export default RoomsCard;
