"use client"

import ThemeToggle from "./ThemeToggle"


const MovieHeader = () => {
  return (
    <div>
        <header>
            <div className="w-full h-[65px]  flex justify-between items-center">
              <button className="header-1 flex gap-[10px]">
                <div className="logo">
                  <img src="/@Logo/red.png" alt="logo" />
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
                <button className="eye w-[32px] h-[32px]">
                  <img src="/Images/Scan.png" alt="Scan" />
                </button>
                <ThemeToggle />
              </div>
            </div>
            <div className="w-[full] h-[1px] bg-[#525252] mt-[28px]"></div>
        </header>
    </div>
  )
}

export default MovieHeader