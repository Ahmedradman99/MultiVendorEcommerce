'use client';
import { AlignLeft, ChevronDown } from "lucide-react";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { navItems } from "../../../configs/constants";
import useUser from "apps/user-ui/src/hooks/useUser";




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
        <div>

        </div>

      </div>
    </div>
  );
};

export default HeaderBottom;
