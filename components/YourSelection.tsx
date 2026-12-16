import { HallId } from "@/constants/hall";
import { format } from "date-fns";
import { HALLS } from "@/constants/hall";
import { Price } from "@/constants/seatPrice";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Contune } from "./Batlgaajuulalt/Contune";

type Props = {
  totalPrice: number;
  seatCount: number;
  selectedSeats: string[];
  selectedDate: Date | null;
  hall: HallId;
  movie: Movie;
};

const YourSelection = ({
  totalPrice,
  seatCount,
  selectedSeats,
  selectedDate,
  hall,
  movie
}: Props) => {
  const vipRows = HALLS[hall].vipRows;

  return (
    <div className="w-[300px] h-[336px] rounded-[18px] border-[1px] p-[25px]">
      <div className="font-[Geist] font-semibold text-[14px] leading-[18px] tracking-[0px]">
        Your selection
      </div>
      <div className="mt-[16px] font-[Geist] text-[12px] text-[#A1A1A1]">
        {selectedDate && format(selectedDate, "EEE, MMM d, yyyy")} · 10:00 ·
        Hall {hall}
      </div>
      <div className="flex flex-wrap gap-2 mt-[20px]">
        {selectedSeats.map((seat) => {
          const isVip = vipRows.includes(seat[0]);
          const seatPrice = isVip ? Price.vipSeat : Price.normalSeat;

          return (
            <div
              key={seat}
              className="w-fit px-3 h-[34px] rounded-[10px] border-[1px] border-[#9F0712] flex justify-center items-center font-[Geist] font-normal text-[12px] leading-[16px] tracking-[0px]"
            >
              {seat} · {seatPrice.toLocaleString()} ₮
            </div>
          );
        })}
      </div>
      <div className="w-[250px] h-[1px] bg-[#525252] mt-[20px]"></div>
      <div className="flex justify-between items-center mt-[20px]">
        <div className="font-[Geist] font-normal text-[14px] leading-[18px] tracking-[0px] text-[#A1A1A1]">
          {seatCount} seats
        </div>
        <div className="font-[Geist] font-bold text-[24px] leading-[31px] tracking-[0px] text-[#FAFAFA]">
          ₮ {totalPrice.toLocaleString()}
        </div>
      </div>
      <Dialog>
        <DialogTrigger>
          <button className="mt-[20px] w-[250px] h-[48px] rounded-[10px] bg-[#E5E5E5] text-black">
            Continue
          </button>
        </DialogTrigger>

        <DialogContent className="!w-[544px] !max-w-[544px] !p-0 bg-[#171717] border-none rounded-[14px]">
          <Contune 
          movie={movie}
          selectedDate={selectedDate}
          hall={hall}
          selectedSeats={selectedSeats}
          totalPrice={totalPrice}/>
        </DialogContent>
      </Dialog>
      <div className="mt-[20px] font-[Geist] font-normal text-[10px] text-[#A1A1A1] leading-[13px] tracking-[0px]">
        Seats are reserved when you confirm your booking.{" "}
      </div>
    </div>
  );
};

export default YourSelection;
