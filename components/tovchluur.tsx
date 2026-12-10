
"use client";

import { useState } from "react";

export default function tovchluur() {
  const [selected, setSelected] = useState<number[]>([]);

  return (
    <div className="w-[600px] ml-[150px] mt-[200px] flex gap-2">
      {[1, 2, 3, 4, 5, 6, 7].map((Number) => (
        <button
          key={Number}
          onClick={() => {
            if (selected.includes(Number)) {
              setSelected(selected.filter((item) => item !== Number));
            } else {
              setSelected([...selected, Number]);
            }
          }}
          className={`w-[60px] h-[60px] rounded-lg ${
            selected.includes(Number)
              ? "bg-yellow-500"
              : "bg-amber-600"
          }`}
        >
          {Number}
        </button>
      ))}
    </div>
  );
}
