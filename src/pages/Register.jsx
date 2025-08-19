import { useRef, useState } from "react";
import { RegistrationReq } from "../api/api";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";

export default function Register() {
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  const evaluatePassword = (pwd) => {
    if (pwd.length < 6) return "Weak";
    if (pwd.length < 10) return "Medium";
    return "Strong";
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPasswordStrength(evaluatePassword(pwd));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let tempErrors = {};

    if (!nameRef.current.value) tempErrors.name = "Enter your name";
    else if (nameRef.current.value.length < 3) tempErrors.name = "Name must be at least 3 characters";

    if (!emailRef.current.value) tempErrors.email = "Enter your email";

    if (!passwordRef.current.value) tempErrors.password = "Enter a password";
    else if (passwordRef.current.value.length < 6) tempErrors.password = "Password must be at least 6 characters";

    setErrors(tempErrors);
    if (Object.keys(tempErrors).length > 0) return;

    const success = await RegistrationReq(
      nameRef.current.value,
      emailRef.current.value,
      passwordRef.current.value
    );

    if (success) navigate("/login");
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-8 border rounded-lg shadow-lg bg-white">
      <h2 className="text-3xl font-bold mb-8 text-center">Create Account</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">

        {/* Name */}
        <div className="relative">
          <FaUser className="absolute top-3 left-3 text-gray-400" />
          <input
            ref={nameRef}
            type="text"
            placeholder="Name"
            className={`pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 ${
              errors.name ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-green-400"
            }`}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="relative">
          <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className={`pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 ${
              errors.email ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-blue-400"
            }`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock className="absolute top-3 left-3 text-gray-400" />
          <input
            ref={passwordRef}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={handlePasswordChange}
            className={`pl-10 p-3 border rounded-lg w-full focus:outline-none focus:ring-2 ${
              errors.password ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-yellow-400"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-500 text-sm"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          {passwordRef.current?.value && !errors.password && (
            <p className={`text-sm mt-1 ${
              passwordStrength === "Weak" ? "text-red-500" : passwordStrength === "Medium" ? "text-yellow-500" : "text-green-500"
            }`}>
              Password Strength: {passwordStrength}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Register
        </button>
      </form>

      <div className="mt-4 flex justify-between text-sm">
        <p>
          Already have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
        <p className="text-blue-600 hover:underline cursor-pointer" onClick={() => navigate("/forgot")}>
          Forgot password?
        </p>
      </div>
    </div>
  );
}
