"use server";

import { get, put } from "@vercel/blob";

type saveTicketType = {
  name: string;
  time: number;
  hall: string;
  movie: string;
  seat: number;
  phone: string;
  price: number;
};

type pickedSeatsType = {
  seat: string[];
};

export const saveTicket = async (name: saveTicketType) => {
  const JsonData = JSON.stringify(name);
  console.log(name.seat);
  await put("tickets/booking.json", JsonData, {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: true,
    cacheControlMaxAge: 3600,
  });
};
export const pickedSeats = async (seats: pickedSeatsType) => {
  const PickSeat = JSON.stringify(seats);

  await put("seats/booking.json", PickSeat, {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: true,
    allowOverwrite: false,
    cacheControlMaxAge: 3600,
  });
};
export const getPickedSeats = async () => {
  const result = await get("seats/booking.json", {
    access: "public",
  });
  
  if(!result || result.statusCode !== 200) {
    return [];
  }

  const text = await new Response(result.stream). text();
  const data = JSON.parse(text);

  return data.seat as string[]
};