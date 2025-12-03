
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { toast } from 'react-hot-toast'


const SignUp = () => {
    
    const {navigate, axios} = useContext(AppContext)
    const [formData, setFormData] = useState({
      name : "",
      email : "",
      role:"",
      password : ""
    })

    const handleSubmit = async(e) => {
     try {
      e.preventDefault()
      const { data } = await axios.post('/api/user/signup', formData, {withCredentials : true})
      if(data.success){
       toast.success(data.message)
       navigate('/login')
      }
      
     } catch (error) {
      toast.error(error.message)
     }
    }

    const handleChange = (e) => {
      setFormData((formData)=>({...formData, [e.target.name] : e.target.value}))
    }


    return (
        <div className="min-h-screen pt-24 flex items-center justify-center bg-gray-50 px-4">
            <form onSubmit={handleSubmit} className="w-full max-w-md bg-white border border-gray-300/60 rounded-2xl px-8 py-10 shadow-sm">
                <h1 className="text-gray-900 text-3xl font-semibold text-center">SignUp</h1>
                <p className="text-gray-500 text-sm mt-2 text-center">Please sign up to continue</p>

                {/* Name Input */}
                <div className="flex items-center w-full mt-8 border border-gray-300 h-12 rounded-full px-6 gap-2 bg-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-user-round-icon lucide-circle-user-round"><path d="M18 20a6 6 0 0 0-12 0"/><circle cx="12" cy="10" r="4"/><circle cx="12" cy="12" r="10"/></svg>
                    <input
                        type="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
                        required
                    />
                </div>



                {/* Email Input */}
                <div className="flex items-center w-full mt-8 border border-gray-300 h-12 rounded-full px-6 gap-2 bg-white">
                    <svg width="16" height="11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                    </svg>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
                        required
                    />
                </div>

                {/* Role Option */}
                <div className="flex items-center w-full mt-8 border border-gray-300 h-12 rounded-full px-6 gap-2 bg-white">
  <select
    name="role"
    value={formData.role}
    onChange={handleChange}
    id=""
    className="w-full bg-white outline-none text-sm text-gray-700"
  >
    <option value="">Select Your Role</option>
    <option value="User">User</option>
    <option value="Owner">Owner</option>
  </select>
</div>

                {/* Password Input */}
                <div className="flex items-center w-full mt-4 border border-gray-300 h-12 rounded-full px-6 gap-2 bg-white">
                    <svg width="13" height="17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                    </svg>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none w-full"
                        required
                    />
                </div>

                

                {/* Submit Button */}
                <button
                    type="submit"
                    className="mt-6 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition duration-300"
                >
                    SignUp
                </button>

                {/* Sign Up Prompt */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account? <Link to={'/login'} className="text-indigo-500 hover:underline">Login</Link>
                </p>
            </form>
        </div>
    );
};

export default SignUp;
