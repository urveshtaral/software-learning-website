import { useEffect, useRef, useState } from "react";
import { headerData } from "./Navigation/menuData";
import Logo from "./Logo";
import HeaderLink from "./Navigation/HeaderLink";
import MobileHeaderLink from "./Navigation/MobileHeaderLink";
import Signin from "@/components/Auth/SignIn";
import SignUp from "@/components/Auth/SignUp";
import { Icon } from "@iconify/react";

const Header = () => {

  const [navbarOpen, setNavbarOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  const signInRef = useRef(null);
  const signUpRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const handleScroll = () => {
    setSticky(window.scrollY >= 80);
  };

  const handleClickOutside = (event) => {
    if (signInRef.current && !signInRef.current.contains(event.target)) {
      setIsSignInOpen(false);
    }

    if (signUpRef.current && !signUpRef.current.contains(event.target)) {
      setIsSignUpOpen(false);
    }

    if (
      mobileMenuRef.current &&
      !mobileMenuRef.current.contains(event.target) &&
      navbarOpen
    ) {
      setNavbarOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [navbarOpen, isSignInOpen, isSignUpOpen]);

  useEffect(() => {
    document.body.style.overflow =
      isSignInOpen || isSignUpOpen || navbarOpen ? "hidden" : "";
  }, [isSignInOpen, isSignUpOpen, navbarOpen]);

  return (
    <header
      className={`fixed top-0 z-40 w-full pb-6 transition-all duration-300 bg-white ${sticky ? "shadow-lg py-6" : "shadow-none py-8"
        }`}
    >
      <div className="lg:py-0 py-3">
        <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md flex items-center justify-between px-4">

          <Logo />

          {/* Desktop Menu */}
          <nav className="hidden lg:flex flex-grow items-center gap-8 justify-center">
            {headerData.map((item, index) => (
              <HeaderLink key={index} item={item} />
            ))}
          </nav>

          {/* Right Buttons */}
          <div className="flex items-center gap-4">

            {/* Sign In */}
            <button
              className="hidden lg:block bg-primary text-white hover:bg-primary/15 hover:text-primary px-8 py-3.5 rounded-full font-medium text-lg"
              onClick={() => setIsSignInOpen(true)}
            >
              Sign In
            </button>

            {/* Sign Up */}
            <button
              className="hidden lg:block bg-primary/15 hover:bg-primary text-primary hover:text-white px-8 py-3.5 rounded-full font-medium text-lg"
              onClick={() => setIsSignUpOpen(true)}
            >
              Sign Up
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setNavbarOpen(!navbarOpen)}
              className="block lg:hidden p-2 rounded-lg"
            >
              <span className="block w-7 h-0.5 bg-black"></span>
              <span className="block w-7 h-0.5 bg-black mt-2"></span>
              <span className="block w-7 h-0.5 bg-black mt-2"></span>
            </button>
          </div>
        </div>

        {/* Sign In Modal */}
        {isSignInOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div ref={signInRef} className="bg-white rounded-lg p-8 max-w-md w-full relative">
              <button
                onClick={() => setIsSignInOpen(false)}
                className="absolute right-4 top-4"
              >
                <Icon icon="tabler:x" className="text-2xl" />
              </button>
              <Signin
                onSignUpClick={() => {
                  setIsSignInOpen(false);
                  setIsSignUpOpen(true);
                }}
              />
            </div>
          </div>
        )}

        {/* Sign Up Modal */}
        {isSignUpOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div ref={signUpRef} className="bg-white rounded-lg p-8 max-w-md w-full relative">
              <button
                onClick={() => setIsSignUpOpen(false)}
                className="absolute right-4 top-4"
              >
                <Icon icon="tabler:x" className="text-2xl" />
              </button>
              <SignUp
                onSignInClick={() => {
                  setIsSignUpOpen(false);
                  setIsSignInOpen(true);
                }}
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        <div
          ref={mobileMenuRef}
          className={`lg:hidden fixed top-0 right-0 h-full w-full max-w-xs bg-white shadow-lg transition-transform duration-300 z-50 ${navbarOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          <div className="p-4 flex justify-between items-center">
            <Logo />
            <button onClick={() => setNavbarOpen(false)}>
              <Icon icon="tabler:x" className="text-2xl" />
            </button>
          </div>

          <nav className="flex flex-col p-4">
            {headerData.map((item, index) => (
              <MobileHeaderLink key={index} item={item} />
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
