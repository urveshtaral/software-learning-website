import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import SocialSignIn from "@/components/Auth/SocialSignIn";
import Logo from "@/components/Layout/Header/Logo";
import Loader from "@/components/Common/Loader";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5173";

const Signin = ({ onSignUpClick }) => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const loginUser = async (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      return toast.error("Email and password required");
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${API_BASE}/api/auth/login`,
        loginData
      );

      if (res.status === 200) {
        toast.success("Login successful");

        // store token
        localStorage.setItem("token", res.data.token);

        navigate("/");
      }
    } catch (err) {
      toast.error(
        err?.response?.data || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-10 text-center mx-auto inline-block max-w-[160px]">
        <Logo />
      </div>

      <SocialSignIn />

      <span className="relative my-8 block text-center">
        <span className="inline-block px-3 text-base">OR</span>
      </span>

      <form onSubmit={loginUser}>
        <div className="mb-[22px]">
          <input
            type="email"
            placeholder="Email"
            value={loginData.email}
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
            className="w-full rounded-md border px-5 py-3 outline-none"
          />
        </div>

        <div className="mb-[22px]">
          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
            className="w-full rounded-md border px-5 py-3 outline-none"
          />
        </div>

        <div className="mb-9">
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-primary text-white hover:bg-primary/90 flex justify-center items-center"
          >
            Sign In {loading && <Loader />}
          </button>
        </div>
      </form>

      <Link to="/forgot-password" className="block mb-2 hover:underline text-primary">
        Forgot Password?
      </Link>

      <p className="text-base text-black/60">
        Not a member yet?{" "}
        {onSignUpClick ? (
          <button onClick={onSignUpClick} className="text-primary hover:underline">
            Sign Up
          </button>
        ) : (
          <Link to="/signup" className="text-primary hover:underline">
            Sign Up
          </Link>
        )}
      </p>
    </>
  );
};

export default Signin;
