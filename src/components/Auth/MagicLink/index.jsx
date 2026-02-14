import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import Loader from "@/components/Common/Loader";
import { validateEmail } from "@/utils/validateEmail";


const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5173";

const MagicLink = () => {
  const [email, setEmail] = useState("");
  const [loader, setLoader] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      return toast.error("Please enter your email address.");
    }

    if (!validateEmail(email)) {
      return toast.error("Please enter a valid email address.");
    }

    try {
      setLoader(true);

      await axios.post(`${API_BASE}/auth/magic-link`, {
        email,
      });

      toast.success("Magic link sent to your email");
      setEmail("");
    } catch (error) {
      toast.error(
        error?.response?.data || "Unable to send email!"
      );
    } finally {
      setLoader(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-[22px]">
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) =>
            setEmail(e.target.value.toLowerCase())
          }
          className="w-full rounded-md border px-5 py-3 outline-none"
        />
      </div>

      <div className="mb-9">
        <button
          type="submit"
          className="flex w-full items-center justify-center rounded-md bg-[#102C46] px-5 py-3 text-white"
        >
          Send Magic Link {loader && <Loader />}
        </button>
      </div>
    </form>
  );
};

export default MagicLink;
