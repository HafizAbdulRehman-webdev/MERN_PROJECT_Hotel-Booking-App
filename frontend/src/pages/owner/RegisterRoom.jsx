
import { useContext } from "react";
import { useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { useEffect } from "react";

const RegisterRoom= () => {

const [roomData, setRoomData] = useState({
  hotel:"",
  roomType:"",
  rating:"",
  description:"",
  pricePerNight:"",
  amenities:[],
  images: [],
  isAvailable:true,
})

const {navigate, axios} = useContext(AppContext)



const [file, setFile] = useState(null)
const [preview, setPreview] = useState(null)
const [hotels, setHotels] = useState([])
const getOwnerHotels = async()=>{
    try {
      const {data} = await axios.get('/api/hotel/owner-hotels', {withCredentials:true})
      if(data.success){
        toast.success(data.message)
        setHotels(data.hotel)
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


const handleImageChange = (e, index)=>{
  const file = e.target.files[0];
  if(file){
    const updatedImages = [...roomData.images];
    updatedImages[index] = file
    setRoomData({...roomData, images: updatedImages})
  }

}
const handleChange = (e)=>{
  setRoomData({...roomData, [e.target.name]: e.target.value})
}
const handleSubmit = async(e)=>{
  
  try {
    e.preventDefault()
    const formData = new FormData();
        formData.append("hotel", roomData.hotel)
        formData.append("roomType", roomData.roomType)
        formData.append("description", roomData.description)
        formData.append("rating", roomData.rating)
        formData.append("pricePerNight", roomData.pricePerNight)
        formData.append("amenities", roomData.amenities)
        formData.append("isavailable", true)
       roomData.images.forEach((image) => {
      if (image) formData.append("images", image);
    });
    const {data} = await axios.post('/api/room/registerRoom', formData, {withCredentials:true})
    if(data.success){
      toast.success(data.message)
      navigate('/owner/all-rooms')
    }else{
      toast.error(data.message)
    }
  } catch (error) {
    toast.error(error.message)
  }
}
    return (
        <div className="py-10 flex flex-col justify-between bg-white w-full">
          <div className="text-center mb-8">
            <h1 className="font-bold text-4xl text-gray-800">Register Room</h1>
          </div>
            <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
                <div>
                    <p className="text-base font-medium">Room Images</p>
                    <div className="w-full py-8">
                     <div className=" flex md:items-start items-start gap-5 ">
                       {Array(4).fill('').map((_, index) => (
                            <label key={index} htmlFor={`image${index}`}>
                                <input accept="image/*" type="file" id={`image${index}`} hidden onChange={(e)=>handleImageChange(e, index)} />
                                <img className="max-w-24 cursor-pointer" src={roomData.images[index] 
                                ? URL.createObjectURL(roomData.images[index])
                                : "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/uploadArea.png"} alt="uploadArea" width={100} height={100} />
                            </label>
                        ))}
                     </div>
                    </div>
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Hotel</label>
                    <select name="hotel" value={roomData.hotel} onChange={handleChange}>
                      <option value="">Select Hotel</option>
                      {
                        hotels.map(hotel=>(
                            <option key={hotel._id} value={hotel._id}>{hotel.hotelName}</option>
                        ))
                       
                      }
                        </select> 
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Room Type</label>
                    <input name="roomType" onChange={handleChange} value={roomData.roomType} type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Room Description</label>
                    <textarea name="description" value={roomData.description} onChange={handleChange} rows={4} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Price/pernight</label>
                    <input name="pricePerNight" onChange={handleChange} value={roomData.pricePerNight} type="Number" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Room Amenities</label>
                    <textarea name="amenities" value={roomData.amenities} onChange={handleChange} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
                <button className="px-8 py-2.5 bg-primary text-white font-medium rounded">Register Room</button>
            </form>
        </div>
    );
};


export default RegisterRoom;