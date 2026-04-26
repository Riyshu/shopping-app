import { useState } from "react";
import axios from "../utils/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/auth/register", {
        username,
        password,
        city,
      });

      toast.success("✅ Registered Successfully");
      navigate("/login");
    } catch (err) {
      toast.error("❌ User already exists");
    }
  };

  return (
    <div className="flex-col items-center justify-center w-screen h-screen mt-[10%]">
      <p
        onClick={() => navigate("/login")}
        className="text-black cursor-pointer hover:text-gray-600 w-[3%] ml-[25%]"
      >
        <i className="ri-arrow-go-back-line"></i> Back
      </p>

      <form
        onSubmit={handleRegister}
        className="w-screen h-screen flex flex-col items-center"
      >
        <h2 className="text-5xl mb-5">Register</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 block mb-3 w-[25%] rounded"
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 block mb-3 w-[25%] rounded"
        />

        <input
          placeholder="City"
          onChange={(e) => setCity(e.target.value)}
          className="border p-2 block mb-3 w-[25%] rounded"
        />

        <button className="bg-green-500 text-white px-4 py-2 w-[25%] rounded cursor-pointer hover:bg-green-600">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
