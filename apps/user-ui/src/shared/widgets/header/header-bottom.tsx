'use client';
import { AlignLeft, ChevronDown, HeartIcon, ShoppingCart } from "lucide-react";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { navItems } from "../../../configs/constants";
import useUser from "apps/user-ui/src/hooks/useUser";
import ProfileIcon from "apps/user-ui/src/assets/svgs/profile-icon";




const HeaderBottom = () => {
  const [show, setShow] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const { user, isLoading } = useUser();



  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <div className={`w-full transition-all duration-300 ${isSticky ? "fixed top-0 left-0 z-[100] bg-white shadow-lg" : "relative"
      }`}>

      <div className={`w-[80%] relative m-auto flex items-center justify-between ${isSticky ? 'pt-3' : 'py-0'
        }`}>

        {/* All dropdowns */}

        {/* <div className={`w-[260px] ${isSticky && '-mb-2'} cursor-pointer flex items-center justify-between px-5 h-[40px] bg-blue-500 `}
          onClick={() => setShow(!show)}>
          <div className="flex items-center gap-2">
            <AlignLeft color="white" />
            <span className=" font-medium text-white">All Categories</span>
          </div>
          <ChevronDown color="white" size={18} />
        </div> */}
        <div
          onClick={() => setShow(!show)}
          className={`w-[230px] ${isSticky ? "-mb-1" : ""
            } h-[46px] px-4 rounded-xl bg-white shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 flex items-center justify-between group`}
        >
          {/* Left Side */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#115061]/10 flex items-center justify-center">
              <AlignLeft className="w-4 h-4 text-[#115061]" />
            </div>

            <span className="text-[15px] font-semibold text-slate-700 group-hover:text-[#115061] transition-colors">
              All Categories
            </span>
          </div>

          {/* Right Icon */}
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-all duration-300 ${show ? "rotate-180 text-[#115061]" : ""
              }`}
          />
        </div>




        {/* Dropdown menu */}
        {show && (
          <div
            className={`absolute left-0 ${isSticky ? "top-[70px]" : "top-[50px]"
              } w-[260px] h-[400px] bg-[#f5f5f5]`}
          ></div>
        )}

        {/* Navigattions Links  */}

        <div className="flex items-center">
          {navItems.map((i: NavItemsTypes, index: number) => (
            <Link
              className="px-5 font-medium text-lg"
              href={i.href}
              key={index}>
              {i.title}
            </Link>
          ))}

        </div>
        {/* info if we scrolled and top header disappear */}
        {isSticky && (
          <div className="flex items-center  gap-8 ">
            <div className="flex items-center  gap-2 ">
              {!isLoading && user ? (<>
                <Link href={"/profile"}>

                  <ProfileIcon name={user?.name} />
                </Link>
                <Link
                  href={"/profile"}>
                  <span className="block font-medium">Hello,</span>
                  <span className="font-semibold  ">{user?.name}</span>
                </Link>
              </>

              ) : (
                <>
                  <Link className="border-2 w-[50px] h-[50px]
             flex items-center justify-center rounded-full border-[#010f1c1a]"
                    href="/login">
                    <ProfileIcon name="" />
                  </Link>
                  <Link
                    href={"/login"}>
                    <span className="block font-medium">Hello,</span>
                    <span className="font-semibold  ">{isLoading ? "..." : "Sign In"}</span>
                  </Link>
                </>
              )}


            </div>
            <div className="flex items-center gap-5">

              <Link href={"/wishlist"} className="relative">
                <HeartIcon />
                <div className="w-6  h-6 border-2 border-white bg-red-500 rounded-full flex items-center justify-center absolute top-[-10px] right-[-10px]">
                  <span className="text-white  font-medium text-sm">0
                  </span>
                </div>
              </Link>

              <Link href={"/cart"} className="relative">
                <ShoppingCart />
                <div className="w-6  h-6 border-2 border-white bg-red-500 rounded-full flex items-center justify-center absolute top-[-10px] right-[-10px]">
                  <span className="text-white  font-medium text-sm">0
                  </span>
                </div>
              </Link>

            </div>
          </div>
        )}
        <div>

        </div>

      </div>
    </div>
  );
};

export default HeaderBottom;
