import React from 'react';
import { motion } from 'framer-motion';
import { assets, homePageData } from '../assets/assets';

function Hero() {
  return (
    <div>
      <main className="flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      
      {/* Left Content with Scroll + Hover Animation */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.5 }}
        className="flex-1 text-center lg:text-left mb-12 lg:mb-0"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
          Forget Busy Work, <br />
          <span className="text-blue-600">Start Your Next Vacation</span>
        </h1>

        <p className="mt-6 text-gray-600 text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0">
          We provide what you need to enjoy your holiday with family.
          Time to make another memorable moment.
        </p>

        <div className="mt-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="bg-blue-600 hover:bg-blue-700 transition text-white py-3 px-6 text-sm sm:text-base rounded-md"
          >
            Show More
          </motion.button>
        </div>
        <div className='flex flex-wrap items-center gap-16 mt-8'>
            {
    homePageData.map((item, index) => (
        <motion.div 
            className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 ease-in-out"
            key={index}
        >
            <img 
                src={item.icon} 
                alt={item.title || "icon"} 
                className="w-6 h-6 mb-2"
            />
            <div className="text-lg font-semibold text-gray-800 mb-1">
                <p>{item.value}</p>
            </div>
            <div className="text-sm text-gray-500">
                <p>{item.title}</p>
            </div>
        </motion.div>
    ))
}

        </div>
      </motion.div>

      {/* Right Image with Scroll Animation */}
      <motion.div
  initial={{ opacity: 0, x: 50 }}
  whileInView={{ opacity: 1, x: 0 }}
  whileHover={{ scale: 1.05 }}         // <-- zoom on hover
  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
  viewport={{ once: true, amount: 0.5 }}
  className="flex-1 w-full max-w-md sm:max-w-lg lg:max-w-full"
>
  <img src={assets.hero_img} alt="" />
</motion.div>
 </main>
<div className='max-w-5xl mx-auto w-full mt-2'>
  <form className='bg-white text-gray-500 rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto'>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calendar_icon} alt="" className="w-4 h-4" />
                    <label htmlFor="destinationInput">Destination</label>
                </div>
                <input list='destinations' id="destinationInput" type="text" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" placeholder="Type here" required />
            </div>

            <div>
                <div className='flex items-center gap-2'>
                      <img src={assets.calendar_icon} alt="" className="w-4 h-4" />
                    <label htmlFor="checkIn">Check in</label>
                </div>
                <input id="checkIn" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div>
                <div className='flex items-center gap-2'>
                      <img src={assets.calendar_icon} alt="" className="w-4 h-4" />
                    <label htmlFor="checkOut">Check out</label>
                </div>
                <input id="checkOut" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
                <label htmlFor="guests">Person</label>
                <input min={1} max={4} id="guests" type="number" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
            </div>

            <button className='flex items-center justify-center gap-1 rounded-md bg-primary py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
                
                <span>Search</span>
            </button>
        </form>
</div>
    </div>  );
}

export default Hero;
