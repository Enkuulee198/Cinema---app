
"use client";

import { useState } from "react";

export default function tovchluur() {
  const [show, setShow] = useState(false);
  const [showThird, setShowThird] = useState(false);
  const [text, setText] = useState( "Сайн байна уу!")

  return (
    <div className="w-[150px] ml-[150px] mb-[1000px] mt-[200px] h-[150px]">
      <button
        onClick={() => setShow(true)}
        className="w-[100px] h-[60px] bg-amber-600"
      >
        <p>{text}</p>
        click me
      </button>

      <button
        disabled={!show}
        onClick={() => setShowThird(true)}
        className={`w-[100px] h-[60px] bg-pink-600 ${show ? "opacity-100" : "opacity-50"}`}
      >
        click me 2
      </button>

      {showThird && (
        <button
        onClick={() => setText("Амжилттай!" )}
          className="w-[100px] h-[60px]  bg-red-600"
        >
          click me 3
        </button>
      )}
    </div>
  );
}
