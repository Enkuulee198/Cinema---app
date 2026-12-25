
"use client";

import { HallId } from "@/constants/hall";
import { saveTicket, pickedSeats } from "@/libs/cloud-storage";
import { format } from "date-fns";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  movie: Movie;
  selectedDate: Date | null;
  hall: HallId;
  selectedSeats: string[];
  totalPrice: number;
};

export const Contune = ({
  movie,
  selectedDate,
  hall,
  selectedSeats,
  totalPrice,
}: Props) => {
  const [YourName, setYourName] = useState("");
  const [Phone, setPhone] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const router = useRouter();

  return (
    <div className="w-[512px] h-[555px] rounded-[14px] bg-[#171717] p-[26px]">
      <p className="font-[Geist] font-medium text-[30px] leading-[31px] tracking-[0px] text-[#FAFAFA]">
        You’re almost there.
      </p>

      <p className="font-[Geist] font-normal text-[18px] mt-[9px] leading-[18px] tracking-[0px]">
        Add your details to reserve these seats. No payment is collected in this
      </p>

      <div className="w-[480px] h-[133px] mt-[16px] p-[18px] rounded-[14px] bg-[#2626264D] border-[1px] border-[#D6D3D1]">
        <p className="font-[Geist] font-semibold text-[22px] leading-[18px] tracking-[0px]">
          {movie.title}
        </p>

        <p className="font-[Geist] font-normal mt-[14px] text-[16px] leading-[16px] tracking-[0px]">
          {selectedDate && format(selectedDate, "EEE, MMM d, yyyy")} · 10:00 ·
          Hall {hall}
        </p>

        <div className="w-full h-[1px] mt-[16px] bg-[#D6D3D1]"></div>

        <div className="flex mt-[14px] justify-between">
          <p className="font-[Geist] font-normal text-[18px] leading-[18px] tracking-[0px] text-[red]">
            {" "}
            tickets :
          </p>

          <p className="font-[Geist] font-bold text-[17px] leading-[18px] tracking-[0px]">
            {selectedSeats.join(" , ")} · ₮ {totalPrice.toLocaleString()}
          </p>
        </div>
      </div>

      <p className="font-[Geist] font-medium text-[18px] leading-[18px] tracking-[0px] mt-[16px]">
        Full name
      </p>

      <input
        value={YourName}
        onChange={(e) => setYourName(e.target.value)}
        type="text"
        placeholder="Your full name"
        className="w-[480px] h-[44px] mt-[8px] text-[16px] font-[Geist] font-normal text-[18px] leading-[18px] pl-[14px] placeholder:text-[16px] rounded-[10px] bg-[#FFFFFF0B] border border-[#D6D3D1] placeholder:font-normal placeholder:font-[Geist]"
      />

      <p className="font-[Geist] font-medium text-[18px] leading-[18px] tracking-[0px] mt-[16px]">
        Phone number
      </p>

      <input
        value={Phone}
        onChange={(e) => setPhone(e.target.value)}
        type="text"
        placeholder="99112233"
        className="w-[480px] h-[44px] mt-[8px] text-[16px] font-[Geist] font-normal text-[18px] leading-[18px] pl-[14px] placeholder:text-[16px] rounded-[10px] bg-[#FFFFFF0B] border border-[#D6D3D1] placeholder:font-normal placeholder:font-[Geist]"
      />

      <p className="font-[Geist] font-medium text-[18px] leading-[18px] tracking-[0px] mt-[16px]" />

      <p className="font-[Geist] text-[#A1A1A1] font-normal text-[14px] leading-[16px] tracking-[0px] mt-[10px]">
        Enter your 8-digit phone number.
      </p>

      <button
        disabled={isBooking}
        onClick={async () => {
          if (isBooking) return;

          if (!YourName.trim() || !/^\d{8}$/.test(Phone)) {
            alert("Please enter your name and 8-digit phone number.");
            return;
          }

          if (selectedSeats.length === 0) {
            alert("Please select at least one seat.");
            return;
          }

          setIsBooking(true);

          try {
            await saveTicket({
              name: YourName,
              phone: Phone,
              time: 10,
              hall: hall,
              movie: movie.title,
              seat: selectedSeats.length,
              price: totalPrice,
            });

            await pickedSeats({
              seat: selectedSeats,
            });

            router.push(`/ticket/${movie.id}`);
          } catch (error) {
            console.error(error);
            alert("Booking failed. Please try again.");
            setIsBooking(false);
          }
        }}
        className="w-[480px] h-[48px] bg-[#E5E5E5] disabled:opacity-50 active:scale-90 transition-transform duration-300 rounded-[10px] text-[#171717] border border-[#000000] mt-[16px] font-[Geist] font-medium text-[17px] leading-[18px] tracking-[0px]"
      >
        {isBooking
          ? "Booking..."
          : `Confirm booking · ₮ ${totalPrice.toLocaleString()}`}
      </button>

      <p className="font-[Geist] text-[#A1A1A1] font-normal ml-[70px] text-[12px] mt-[16px] leading-[13px] tracking-[0px]">
        Keep your ticket link private. Your QR code is your entry pass.
      </p>
    </div>
  );
};
