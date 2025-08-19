import { useRef, useState } from "react";
import { LoginReq } from "../api/api";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import PageLoader from "../components/PageLoader";
import toast from "react-hot-toast";

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    let tempErrors = {};

    if (!emailRef.current.value) tempErrors.email = "Enter your email";
    if (!passwordRef.current.value) tempErrors.password = "Enter your password";

    setErrors(tempErrors);
    if (Object.keys(tempErrors).length > 0) return;

    setLoading(true); 
    const success = await LoginReq(emailRef.current.value, passwordRef.current.value);
    setLoading(false); 

    if (success) {
      toast.success("Login successful!");
      navigate("/profile");
    } else {
      setErrors({ password: "Wrong email or password. Try again." });
      toast.error("Login failed!");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-xl shadow-lg bg-white relative">
      <PageLoader loading={loading} />

      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">

        <div className="relative">
          <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className={`pl-10 p-3 w-full border rounded-lg focus:outline-none focus:ring-2 ${
              errors.email ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-blue-400"
            }`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div className="relative">
          <FaLock className="absolute top-3 left-3 text-gray-400" />
          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            className={`pl-10 p-3 w-full border rounded-lg focus:outline-none focus:ring-2 ${
              errors.password ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-blue-400"
            }`}
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        <button
          type="submit"
          className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>

      <p
        className="mt-4 text-sm text-blue-600 hover:underline cursor-pointer text-center"
        onClick={() => navigate("/register")}
      >
        Don’t have an account? Register
      </p>
    </div>
  );
}
