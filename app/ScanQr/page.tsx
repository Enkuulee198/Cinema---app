import MovieHeader from "@/components/MovieHeader";

export default function ScanQr() {
  return (
    <div>
      <MovieHeader/>
      <div className="All">
        <p className="text-[#E7E5E4] font-[Geist] font-normal text-[10px] leading-[13px] tracking-[2px]">CINEMA ENTRANCE</p>
        <p className="text-[#FAFAFA] font-[Geist] font-bold text-[36px] leading-[40px] tracking-[0px]">Scan. Check. Enjoy.</p>
        <p className="text-[#A1A1A1] font-[Geist] font-normal text-[14px] leading-[18px] tracking-[0px]">Scan a guest’s ticket to view their booking. Staff PIN is required to check</p>
          <div className="w-[472px] h-[462px] rounded-[18px] border-[1px] border-[#525252]">
            <div className="w-[422px] h-[288px] rounded-[#A1A1A1] bg-[#000000]">
              <p className="font-[Geist] font-normal text-[12px] leading-[16px] tracking-[0px] text-[#71717B]">Position the ticket QR inside the frame</p>
            </div>
            <button className="w-[422px] h-[48px] rounded-[10px] flex justify-between items-center">Enable camera</button>
            <p className="font-[Geist] font-normal text-[12px] leading-[16px]">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The</p>
          </div>
        <div className="w-full h-[1px] bg-[#525252]"></div>
        <p className="text-[#A1A1A1]">2026 Box Office. Made for the big screen.</p>
      </div>
    </div>
  );
}