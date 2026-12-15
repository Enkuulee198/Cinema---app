import { Price } from "@/constants/seatPrice";

type Props = {
  totalPrice :Number; 
};
const YourSelection = ({ totalPrice }: Props) => {


  return (
    <div className="w-[300px] h-[336px] rounded-[18px] border-[1px] p-[25px]">
      <div className="font-[Geist] font-semibold text-[14px] leading-[18px] tracking-[0px]">
        Your selection
      </div>
      <div className="font-[Geist] font-normal text-[14px] text-[#A1A1A1] leading-[18px] tracking-[0px] mt-[20px]">
        Fri, Nov 13, 2026 · 10:00 · Hall A
      </div>
      <div className="w-[100.27px] w-[34px] rounded-[10px] border-[1px] border-[#9F0712] flex justify-center items-center font-[Geist] font-normal text-[12px] mt-[20px] leading-[16px] tracking-[0px]">
        D5 · ₮  {totalPrice.toLocaleString()}
      </div>
      <div className="w-[250px] h-[1px] bg-[#525252] mt-[20px]"></div>
      <div className="flex justify-between items-center mt-[20px]">
        <div className="font-[Geist] font-normal text-[14px] leading-[18px] tracking-[0px] text-[#A1A1A1]">
          2 seats
        </div>
        <div className="font-[Geist] font-bold text-[24px] leading-[31px] tracking-[0px] text-[#FAFAFA]">
          ₮ 40,000
        </div>
      </div>
      <button className="mt-[20px] w-[250px] h-[48px] rounded-[10px] bg-[#E5E5E5] border-[1px] border-[#000000] flex justify-center items-center">
        Continue
      </button>
      <div className="mt-[20px] font-[Geist] font-normal text-[10px] text-[#A1A1A1] leading-[13px] tracking-[0px]">
        Seats are reserved when you confirm your booking.{" "}
      </div>
    </div>
  );
};

export default YourSelection;
