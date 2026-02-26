import { useState } from "react";
import {useNavigate} from "react-router-dom";


export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
    emailOrUsername: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try{
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        throw new Error("Login failed");
      }
       navigate("/dashboard");
    }catch(error){
      console.error("Login failed:", error);
    }finally{
      setLoading(false);
    }
  };



  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-950">
      <div className="w-full max-w-md p-8 bg-white shadow-xl rounded-2xl">
        {/* Title */}
        <h2 className="mb-6 text-3xl font-bold text-center text-blue-950">
          Login
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Username or Email
            </label>
            <input
              type="text"
              name="emailOrUsername"
              placeholder="Enter your username or email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-950"
              onChange={handleChange}
           />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Password
              </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                  name="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-950"
                  onChange={handleChange}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute text-sm font-medium right-3 top-2 text-blue-950"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Button */}
          <button 
          disabled={loading} 
            className="w-full py-2 text-white transition duration-300 rounded-lg bg-blue-950 hover:bg-blue-900"
            >
              {loading ? "Logging in..." : "Login"}
          </button>
          </form>
      </div>
    </div>
  );
}