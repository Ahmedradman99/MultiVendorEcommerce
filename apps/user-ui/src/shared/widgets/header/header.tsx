'use client';
import Link from "next/link";
import React, { useState } from "react";
import { HeartIcon, Search, ShoppingCart, Trash } from "lucide-react";
import ProfileIcon from "../../../assets/svgs/profile-icon";
import HeaderBottom from "./header-bottom";
import useUser from "apps/user-ui/src/hooks/useUser"
import logo from "../../../assets/logos/websitelogo.png";
import Image from "next/image";
import axiosInstance from "apps/user-ui/src/utils/axiosInstance";
import { useStore } from "apps/user-ui/src/store";


const Header = () => {

  const { user, isLoading } = useUser();

  const wishlist = useStore((state: any) => state.wishlist);
  const cart = useStore((state: any) => state.cart);

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const handleSearchClick = async () => {
    if (!searchQuery.trim()) return;
    setLoadingSuggestions(true);
    try {
      const res = await axiosInstance.get(
        `/product/api/search-products?q=${encodeURIComponent(searchQuery)}`
      );
      setSuggestions(res.data.products.slice(0, 10));
    } catch (err) {

    } finally {
      setLoadingSuggestions(false);
    }
  };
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
            placeholder="Search for products..."
            className="w-full h-[56px] pl-5 pr-[70px] rounded-xl border border-slate-300 bg-white text-gray-700 placeholder:text-gray-400 font-Poppins font-medium outline-none shadow-sm transition-all duration-300 focus:border-[#115061] focus:ring-4 focus:ring-[#115061]/15"
          />

          <button
            onClick={handleSearchClick}
            className="absolute top-1/2 right-2 -translate-y-1/2 w-[46px] h-[46px] rounded-lg bg-[#115061] hover:bg-[#0d3e4a] transition-all duration-300 flex items-center justify-center shadow-md"
          >
            <Search className="text-white w-5 h-5" />
          </button>

          {/* Suggestions dropdown */}
          {suggestions.length > 0 && (
            <div className="absolute w-full top-[60px] bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden">
              {suggestions.map((item) => (
                <Link
                  href={`/product/${item.slug}`}
                  key={item.id}
                  onClick={() => {
                    setSuggestions([]);
                    setSearchQuery("");
                  }}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          )}

          {/* Loading state */}
          {loadingSuggestions && (
            <div className="absolute w-full top-[60px] bg-white border border-slate-200 rounded-xl shadow-lg z-50 p-4 text-sm text-gray-500">
              Searching...
            </div>
          )}
        </div>



        <div className="flex items-center    gap-8 ">
          <div className="flex items-center    gap-2 ">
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
              <div className="w-6   h-6 border-2 border-white bg-red-500 rounded-full flex items-center justify-center absolute top-[-10px] right-[-10px]">
                <span className="text-white   font-medium text-sm">{wishlist?.length}
                </span>
              </div>
            </Link>

            <Link href={"/cart"} className="relative">
              <ShoppingCart />
              <div className="w-6   h-6 border-2 border-white bg-red-500 rounded-full flex items-center justify-center absolute top-[-10px] right-[-10px]">
                <span className="text-white   font-medium text-sm">{cart?.length}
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
export default Header;
