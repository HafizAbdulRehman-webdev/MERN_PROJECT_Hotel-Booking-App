import { useContext } from "react";
import { useState } from "react";
import { AppContext } from "../../context/AppContext";
import {toast} from 'react-hot-toast'

const AddHotel = () => {

const [hotelData, setHotelData] = useState({
  hotelName:"",
  hotelAddress:"",
  rating:"",
  price:"",
  amenities:"",
  image: null
})

const {axios, navigate} = useContext(AppContext)


const [file, setFile] = useState(null)
const [preview, setPreview] = useState(null)

const handleSubmit = async (e) => {
  try {
    e.preventDefault()
    const formData = new FormData();
    formData.append("hotelName", hotelData.hotelName)
    formData.append("hotelAddress", hotelData.hotelAddress)
    formData.append("rating", hotelData.rating)
    formData.append("price", hotelData.price)
    formData.append("amenities", hotelData.amenities)
    formData.append("image", hotelData.image)
    const {data} = await axios.post('/api/hotel/registerHotel', formData, {withCredentials:true})
    if(data.success){
      toast.success(data.message)
      navigate('/owner')
    }else{
      toast.error(data.message)
    }

  } catch (error) {
    toast.error(error.message)
  }
}
const handleImageChange = (e)=>{
  const selectedFile = e.target.files[0];
  setFile(selectedFile);
  setHotelData({...hotelData, image:selectedFile})
  if(selectedFile){
    const imageUrl = URL.createObjectURL(selectedFile)
    setPreview(imageUrl)
  }
}
const handleChange = (e)=>{
  setHotelData({...hotelData, [e.target.name]: e.target.value})
}

    return (
        <div className="py-10 flex flex-col justify-between bg-white w-full">
          <div className="text-center mb-8">
            <h1 className="font-bold text-4xl text-gray-800">Register Hotel</h1>
          </div>
            <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
                <div>
                    <p className="text-base font-medium">Hotel Image</p>
                    <div className="w-full py-8">
                     <div className=" flex md:items-start items-start  flex-col md:flex-col ">
                      {preview && (
                        <div className="mb-3 flex justify-center items-center">
                          <img src={preview} className="w-24 h-24 rounded object-cover shadow mb-4" />
                        </div>
                      )}
                      <input
                       type="file" accept="image/*" name="image"  onChange={handleImageChange}
                       className="w-full text-sm text-gray-500 file:mr-4 file:px-4 file:py-2
                       file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700 cursor-pointer file:font-semibold file:text-sm"
                        />
                     </div>
                    </div>
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Hotel Name</label>
                    <input name="hotelName" onChange={handleChange} value={hotelData.hotelName} type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Hotel Address</label>
                    <textarea name="hotelAddress" value={hotelData.hotelAddress} onChange={handleChange} rows={4} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Rating</label>
                    <input name="rating" onChange={handleChange} value={hotelData.rating} type="number" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-name">Price</label>
                    <input name="price" onChange={handleChange} value={hotelData.price} type="number" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="product-description">Amenities</label>
                    <textarea name="amenities" value={hotelData.amenities} onChange={handleChange} rows={4} className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" placeholder="Type here"></textarea>
                </div>
                <button className="px-8 py-2.5 bg-primary text-white font-medium rounded">Register Hotel</button>
            </form>
        </div>
    );
};


export default AddHotel;