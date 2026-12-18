import MovieHeader from "@/components/MovieHeader";

export default function ScanQr() {
  return (
    <div>
      <MovieHeader />
      <div className="pt-[70px] w-full h-auto flex justify-center items-center flex-col">
        <div className="mt-[200px]">
          <p className="text-[#E7E5E4] font-[Geist] font-normal text-[10px] leading-[13px] tracking-[2px]">CINEMA ENTRANCE</p>
          <p className="text-[#FAFAFA] font-[Geist] font-bold text-[36px] leading-[40px] tracking-[0px] mt-[8px]">Scan. Check. Enjoy.</p>
          <p className="text-[#A1A1A1] font-[Geist] font-normal text-[14px] leading-[18px] tracking-[0px] mt-[12px]">Scan a guest’s ticket to view their booking. Staff PIN is required to check</p>
            <div className="w-[472px] h-[462px] rounded-[18px] border-[1px] border-[#525252] bg-[#171717] mt-[35px] p-[25px]">
              <div className="w-[422px] h-[288px] rounded-[#A1A1A1] bg-[#000000] rounded-[10px] flex justify-center items-center">
                <p className="font-[Geist] font-normal text-[12px] leading-[16px] tracking-[0px] text-[#71717B]">Position the ticket QR inside the frame</p>
              </div>
              <button className="w-[422px] h-[48px] rounded-[10px] flex justify-center bg-[#E5E5E5] items-center font-[Geist] font-medium text-[14px] leading-[18px] tracking-[0px] text-[#171717] mt-[20px]">Enable camera</button>
              <p className="font-[Geist] font-normal text-[14px] leading-[16px] mt-[18px] texte-[#A1A1A1]">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</p>
            </div>
        </div>
      </div>
      <div className="w-full h-[1px] bg-[#525252] mt-[370px]"></div>
      <p className="text-[#A1A1A1] mt-[33px] font-[Geist] font-normal text-[15px] leading-[16px] tracking-[0px] ml-[140px]">© 2026 Box Office. Made for the big screen.</p>
    </div>
  );
}
