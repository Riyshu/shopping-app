import { useState, useContext } from "react";
import axios from "../utils/axios";
import { AuthContext } from "../utils/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/auth/login", {
        username,
        password,
      });

      setUser(res.data.user);
      toast.success("Login Successful 🎉");

      navigate("/");
    } catch (err) {
      setUsername("");
      setPassword("");
      toast.error("Invalid Credentials ❌");
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      className="p-[5%] w-screen h-screen flex flex-col items-center mt-[8%]"
    >
      <h1 className="text-5xl mb-15">Login</h1>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="border p-2 block mb-3 w-[25%] rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 block mb-3 w-[25%] rounded"
      />

      <button className="bg-blue-500 text-white px-4 py-2 w-[25%] rounded cursor-pointer hover:bg-blue-600">
        Login
      </button>

      <p className="mt-3">
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/register")}
          className="text-blue-500 cursor-pointer hover:text-blue-600"
        >
          Register
        </span>
      </p>
    </form>
  );
};

export default Login;
