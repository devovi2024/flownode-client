import axios from "axios";
import toast from "react-hot-toast";
import SessionHelper from "../helper/SessionHelper";

const BaseURL = "http://localhost:5000/v1";


export async function RegistrationReq(name, email, password) {
  const loadingToastId = toast.loading("Processing registration...");
  try {
    const res = await axios.post(`${BaseURL}/register`, { name, email, password });
    toast.dismiss(loadingToastId);

    if (res.data.status === "success") {
      toast.success(res.data.data?.message || "Registration successful");
      return true;
    } else {
      toast.error(res.data.message || "Registration failed");
      return false;
    }
  } catch (err) {
    toast.dismiss(loadingToastId);
    toast.error(err.response?.data?.message || "Server error");
    return false;
  }
}

export async function LoginReq(email, password) {
  const loadingToastId = toast.loading("Checking credentials...");
  try {
    const res = await axios.post(`${BaseURL}/login`, { email, password });
    toast.dismiss(loadingToastId);

    if (res.data.status === "success") {
      const { token, user } = res.data.data;
      SessionHelper.setToken(token);
      SessionHelper.setUserDetails(user);
      toast.success("Login successful");
      return true;
    } else {
      toast.error(res.data.message || "Invalid credentials");
      return false;
    }
  } catch (err) {
    toast.dismiss(loadingToastId);
    toast.error(err.response?.data?.message || "Server error");
    return false;
  }
}


export async function GetProfile() {
  const token = SessionHelper.getToken();
  const loadingToastId = toast.loading("Fetching profile...");
  try {
    const res = await axios.get(`${BaseURL}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    toast.dismiss(loadingToastId);

    if (res.data.status === "success") return res.data.data;
    toast.error(res.data.message || "Failed to fetch profile");
    return null;
  } catch (err) {
    toast.dismiss(loadingToastId);
    toast.error(err.response?.data?.message || "Server error");
    return null;
  }
}
