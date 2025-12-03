import { assets } from "../../assets/assets";
import { Warehouse, CalendarArrowDown, LayoutDashboardIcon} from 'lucide-react'
import { useContext } from "react";
import {Outlet, Link} from 'react-router-dom'
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";


const OwnerLayout = () => {

    const {setOwner, navigate, axios} = useContext(AppContext)

   const Logout = async(e) => {
     try {
      e.preventDefault()
      const { data } = await axios.get('/api/user/logout')
      if(data.success){
        toast.success(data.message)
          navigate('/')
      }
      
     } catch (error) {
      toast.error(error.message)
     }
    }

    const sidebarLinks = [
        { name: "Dashboard", path: "/owner", icon: <LayoutDashboardIcon /> },
        { name: "Rooms", path: "/owner/all-rooms", icon: <Warehouse /> },
        { name: "Bookings", path: "/owner/bookings", icon: <CalendarArrowDown /> },
    ];

    return (
        <>
            <div className="flex items-center justify-between  px-4 md:px-8 border-b border-gray-300 py-3 bg-white transition-all duration-300">
                {
                    <img src={assets.logo} alt="" srcset="" />
                }                
                <div className="flex items-center gap-5 text-gray-500">
                    <p>Hi! Owner</p>
                    <button onClick={Logout} className='border rounded-full text-sm px-4 py-1'>Logout</button>
                </div>
            </div>
            <div className="flex">
                <div className="md:w-64 w-16 border-r h-[550px] text-base border-gray-300 pt-4 flex flex-col transition-all duration-300">
                {sidebarLinks.map((item, index) => (
                    <Link to={item.path} key={index}
                        className={`flex items-center py-3 px-4 gap-3 
                            ${index === 0 ? "border-r-4 md:border-r-[6px] bg-indigo-500/10 border-indigo-500 text-indigo-500"
                                : "hover:bg-gray-100/90 border-white text-gray-700"
                            }`
                        }
                    >
                        {item.icon}
                        <p className="md:block hidden text-center">{item.name}</p>
                    </Link>
                ))}
            </div>
            <Outlet />
            </div>
        </>
    );
};


export default OwnerLayout;