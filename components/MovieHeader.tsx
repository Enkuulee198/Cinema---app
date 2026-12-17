"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { ScanQrCode } from "lucide-react";
import { useRouter } from "next/navigation";

const MovieHeader = () => {
  const router = useRouter();
  return (
    <div>
      <header className=" fixed top-0 left-0 w-full h-[65px] z-50 bg-white dark:bg-black">
        <div className=" w-full  max-w-[1440px] mx-auto h-[65px] flex justify-between items-center px-5">
          <button
            onClick={() => router.push("/")}
            className="header-1 flex items-center gap-[10px]"
          >
            <div className="logo">
              <img src="/Logo/red.png" alt="Logo" />
            </div>
            <div className="text-black dark:text-[#FAFAFA]  font-[Geist] font-black text-[24px] leading-[31px] tracking-[-0.6px]">
              Box
            </div>
            <div className="text-black dark:text-[#FAFAFA]  font-[Geist] font-black text-[24px] leading-[31px] tracking-[-0.6px]">
              Office
            </div>
          </button>
          <div className="header-2 flex justify-center items-center">
            <div className="text-black dark:text-[#FAFAFA] font-[Geist] font-normal text-[14px] leading-[18px] tracking-normal mr-[20px]">
              Now showing
            </div>
            <Link
              href="/ScanQr"
              className="w-[32px] h-[32px] flex items-center justify-center"
            >
              <ScanQrCode size={20} className="text-yellow-500" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
        <div className="w-[full] h-[1px] bg-[#525252] "></div>
      </header>
    </div>
  );
};

export default MovieHeader;
