'use client';
import Link from "next/link";
import React from "react";
import { HeartIcon, Search, ShoppingCart, Trash } from "lucide-react";
import ProfileIcon from "../../../assets/svgs/profile-icon";
import HeaderBottom from "./header-bottom";
import useUser from "apps/user-ui/src/hooks/useUser"
import logo from "../../../assets/logos/websitelogo.png";
import Image from "next/image";


const Header = () => {

  const { user, isLoading } = useUser();

  return (
    <div className="w-full bg-white">
      <div className="w-[80%] py-5 m-auto flex items-center justify-between">
        <div>
          <span className="w-11/12 h-24"></span>
          <Link href={"/"}>
            <Image
              src={logo}
              alt="website logo"
              width={70}
              height={70}
              className="rounded-full inline-block"
            />
            <span className="text-3xl font-[500]">Yemeni <span className="text-yellow-600">Shop</span></span>
          </Link>
        </div>
        {/* <div className="w-[50%] relative">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-4 font-Poppins rounded-md font-medium border-[2.5px] border-[#3489FF] outline-none h-[55px]"
          />
          <div className="w-[60px] rounded-md cursor-pointer flex items-center justify-center h-[55px] bg-[#3489FF] absolute top-0 right-0 ">
            <Search className=" text-white" />
          </div>

        </div> */}
        <div className="w-[50%] relative">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full h-[56px] pl-5 pr-[70px] rounded-xl border border-slate-300 bg-white text-gray-700 placeholder:text-gray-400 font-Poppins font-medium outline-none shadow-sm transition-all duration-300 focus:border-[#115061] focus:ring-4 focus:ring-[#115061]/15"
          />

          <button
            className="absolute top-1/2 right-2 -translate-y-1/2 w-[46px] h-[46px] rounded-lg bg-[#115061] hover:bg-[#0d3e4a] transition-all duration-300 flex items-center justify-center shadow-md"
          >
            <Search className="text-white w-5 h-5" />
          </button>
        </div>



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
      </div>
      <div className="border-b border-b-slate-300" />
      <HeaderBottom />

    </div>
  );
};
export default Header
