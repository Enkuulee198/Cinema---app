"use client";


export default function Practice() {
  return (
    <div>
      {Array.from({ length: 4 }, (_, index) => {
        const rowLabel = String.fromCharCode(65 + index);

        return (
          <div key={index}>
            {rowLabel}
          </div>
        );
      })}
    </div>
  );
}