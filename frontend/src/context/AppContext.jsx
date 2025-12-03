import { children, createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import { hotelsData, roomsData } from "../assets/assets";
import axios from 'axios'
axios.defaults.withCredentials = true
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL
export const AppContext = createContext();
import {toast} from 'react-hot-toast'

const AppContextProvider = ({children}) => {
    const [user, setUser] = useState(false)
    const [owner, setOwner] = useState(false)
    const [hotelData, setHotelData] = useState([])
    
    const navigate = useNavigate()

  //    const fetchUser = async () => {
  //     try {
  //       const { data } = await axios.get(`/api/user/is-auth`, {
  //       withCredentials: true, // <-- IMPORTANT!
  //     });
    
  //     if (data.success) {
  //       setUser(true);
  //       } else {
  //      toast.error(data.message);
  //     }
  //   } catch (error) {
  //   toast.error(error.message);
  //   }
  // };


   



    const value = {navigate, user, setUser,  owner, setOwner, axios}


    return(
        <AppContext.Provider value={value}>{children}</AppContext.Provider>
    )
}

export default AppContextProvider;