"use server";

import { get, put } from "@vercel/blob";


type saveTicketType = {
  name: string;
};

export const saveTicket = async (name: saveTicketType) => {
  console.log(name.name);
  const JsonData = JSON.stringify(name);
  await put("tickets/booking.json",JsonData,{
    access : "public",
    contentType : "application/json"
  })
};
