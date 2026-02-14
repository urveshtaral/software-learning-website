"use client";
import React from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import Loader from "@/components/Common/Loader";
import { Link } from "react-router-dom";
import Logo from "@/components/Layout/Header/Logo";
import { getImagePrefix } from "@/utils/util";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loader, setLoader] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address.");

      return;
    }

    setLoader(true);

    try {
      const res = await axios.post("/api/forgot-password/reset", {
        email: email.toLowerCase(),
      });

      if (res.status === 404) {
        toast.error("User not found.");
        return;
      }

      if (res.status === 200) {
        toast.success(res.data);
        setEmail("");
      }

      setEmail("");
      setLoader(false);
    } catch (error) {
      toast.error(error?.response.data);
      setLoader(false);
    }
  };

  return (
    <section className="bg-gray-50 py-14 dark:bg-slate-900 lg:py-20 min-h-screen flex items-center justify-center">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div
              className="wow fadeInUp relative mx-auto max-w-[525px] overflow-hidden rounded-lg bg-white px-8 py-14 text-center dark:bg-slate-800 sm:px-12 md:px-[60px]"
              data-wow-delay=".15s"
            >
              <div className="mb-10 text-center">
                <Link to="/" className="mx-auto inline-block max-w-[160px]">
                  <Logo />
                </Link>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-[22px]">
                  <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-md border border-black/20 bg-transparent px-5 py-3 text-base text-black outline-none transition placeholder:text-gray-400 focus:border-primary focus-visible:shadow-none dark:border-slate-700 dark:text-white dark:focus:border-primary"
                  />
                </div>
                <div className="">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center rounded-md border border-primary bg-primary px-5 py-3 text-base text-white transition duration-300 ease-in-out hover:bg-primary/90"
                  >
                    Send Email {loader && <Loader />}
                  </button>
                </div>
              </form>


            </div>
          </div>
        </div>
      </div>
    </section >
  );
};

export default ForgotPassword;
