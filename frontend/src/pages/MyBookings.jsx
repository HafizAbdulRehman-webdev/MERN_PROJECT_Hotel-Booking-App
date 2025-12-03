import { bookingData } from "../assets/assets"
import {CheckCircle, XCircle, Clock, MapPin, CreditCard, Trash2, Eye, Users, Calendar} from 'lucide-react'

const MyBookings = () => {
    const getStatusIcon = (status)=>{
        switch(status){
            case "confirmed":
                return CheckCircle 
            case "pending":
                return Clock 
            case "cancelled":
                return XCircle 
            default:
              return Clock     
        }
    }
     const getStatusColor = (status)=>{
        switch(status){
            case "confirmed":
                return "text-green-500"
            case "pending":
                return "text-yellowe-500"
            case "cancelled":
                return "text-red-500"
            default:
              return "text-gray-600"    
        }
    }
    return(
        <div className="min-h-screen bg-gray-50 py-32">
            <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">My Bookings</h1>
                <p className="text-gray-600 font-semibold text-lg">
                    { " " }
                    Here are your hotel bookings. You can view details and manage your reservation.

                </p>
            </div>
            <div className="bg-white shadowe-lg rounded-2xl p-8 overflow-hidden">
            <div className=" px-6 py-4 hidden text-center  border-b border-gray-200 text-gray-700 font-semibold md:grid md:grid-cols-16 gap-68">
            <div className="span-cols-4">Hotel & Room</div>
            <div className="span-cols-3">Dates</div>
            <div className="span-cols-3">Payment</div>
            <div className="span-cols-3">status</div>
            <div className="span-cols-2">Action</div>
            </div>
                <div className="divide-y divide-gray-100">
                
                    {
                        bookingData.map((booking)=>{
                            const IconStatus = getStatusIcon(booking.status)
                            return(
                                
                                  <div
                                  key={booking._id}
                                  className="hover:bg-gray-50 transition-colors p-4"
                                  >
                                    <div className="grid grid-cols-1 md:grid-cols-16 gap-8 p-4">
                                        {/* {hotel $ room} */}
                                      <div className="col-span-1 md:col-span-4">
                                        <div className="flex gap-4">
                                            <img src={booking.room.images[0]} alt={booking.room.roomType} className="w-20 h-16  md:w-24 md:h-20 object-cover  rounded-lg flex-shrink-0" />
                                        <div className="flex flex-col">
                                            <h3 className="text-gray-800 text-lg  font-semibold">{booking.hotel.name}</h3>
                                            <p className="text-blue-600 font-medium mb-1">{booking.room.roomType}</p>
                                            <div className="flex mb-1 gap-1">
                                                <MapPin className="w-5 h-5" />
                                                <span className="text-sm font-medium">{booking.hotel.address}</span>
                                            </div>
                                            <div className="flex  gap-1">
                                                <Users className="w-5 h-5" />
                                                <span className="text-sm font-medium">
                                                    {booking.guests} Guest{booking.guests > 1 ? "s" : ""}
                                                    </span>
                                            </div>
                                        </div>
                                        </div>
                                      </div>
                                      {/* {Dates} */}
                                      <div className="col-span-1 md:col-span-4">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-5 h-5" />
                                                <div className="flex flex-col">
                                                    <div>
                                                        <p>Check-in</p>
                                                    <span>{new Date(booking.checkInDate).toLocaleDateString("en-Us", {
                                                        weekday: "short",
                                                        month: "short",
                                                        day: "numeric"

                                                    })}</span>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                             <div className="flex items-center gap-1">
                                                <Calendar className="w-5 h-5" />
                                                <div className="flex flex-col">
                                                    <div>
                                                        <p>Check-out</p>
                                                    <span>{new Date(booking.checkOutDate).toLocaleDateString("en-Us", {
                                                        weekday: "short",
                                                        month: "short",
                                                        day: "numeric"

                                                    })}</span>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                        </div>
                                      </div>
                                      {/* {payment} */}
                                      <div className="col-span-1 md:col-span-3">
                                        
                                         <div className="flex flex-col">
                                          <div className="flex  gap-2 mb-1">
                                            <CreditCard className="w-4 h-4" /> 
                                            <span className="text-gray-600 text-sm font-medium">{booking.paymentMethod}</span>
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-800 mb-1">${booking.totalPrice}</h2>
                                            <div>
                                                <span className={`px-2 text-sm font-medium  py-1 rounded-full ${booking.isPaid ?
                                            "text-green-700 bg-green-100" :
                                            "text-red-700 bg-red-100" 
                                             }`}>
                                                {booking.isPaid ? "Paid" : "Unpaid"}
                                                </span>
</div>                                        
                                         
                                        </div>
                                      </div>
                                      {/* {Statuse} */}
                                      <div className="col-span-1 md:col-span-3">
                                        <div className="flex items-center gap-2">
                                            <IconStatus className={`${getStatusColor(booking.status)} w-4 h-4`} />
                                            <span className={`${getStatusColor(booking.status)}`}>{booking.status}</span>
                                        </div>
                                      </div>
                                        {/* {Action} */}
                                        <div className="col-span-1 md:col-span-2">
                                            <div>
                                                {
                                                    booking.status !== "cancelled" && (
                                                        <button
                                                        className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                                                        onClick={""}
                                                        title="Cancel Booking"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    )
                                                }
                                            </div>

                                        </div>
                                    </div>
                                  </div>
                                
                            )
                        })
                    }
                
                </div>
            </div>
            </div>
        </div>
    )
}

export default MyBookings;