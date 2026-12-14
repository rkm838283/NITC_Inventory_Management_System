import React from "react";

function Crate({ x, y, bright }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#a2ffde" strokeWidth="1.2" strokeLinejoin="round">
      <path fill={bright ? "#54e7bb" : "url(#front)"} d="M-86 0 0 44V142L-86 98Z"/>
      <path fill={bright ? "#1aa987" : "#073e40"} d="M86 0 0 44V142L86 98Z"/>
      <path fill={bright ? "#baffe4" : "url(#lid)"} d="M0-44 86 0 0 44-86 0Z"/>
      <path d="M-86 12 0 56 86 12M-43-22 43 22v25" fill="none"/>
      <g transform="translate(-70 40) skewY(27)" stroke="none">
        <rect width="45" height="30" rx="3" fill="#dbfff2"/>
        <path stroke="#09443e" strokeWidth="16" strokeDasharray="2 2 4 2 1 2 3 1 2 3" d="M5 13h35"/>
        <path stroke="#09443e" d="M5 25h22"/>
      </g>
      <path d="M24 65 62 46" stroke="#012e30" strokeWidth="8" strokeLinecap="round"/>
      <path d="M60 95v-16m-5 8 5-8 5 3m7 6V72m-5 8 5-8 5 3" fill="none"/>
    </g>
  );
}

export default function InventoryArt() {
  return (
    <svg viewBox="0 0 520 416" aria-hidden="true" className="inventory-art">
      <defs>
        <linearGradient id="lid" x2="1" y2="1"><stop stopColor="#50c9aa"/><stop offset="1" stopColor="#147077"/></linearGradient>
        <linearGradient id="front" x2="0" y2="1"><stop stopColor="#14867b"/><stop offset="1" stopColor="#065251"/></linearGradient>
      </defs>
      <g stroke="#6bdab5" fill="none">
        <path opacity=".45" d="M260 142 508 269 260 396 12 269Z M12 281 260 408 508 281"/>
        <path strokeDasharray="4 6" d="M260 18 455 118V258L260 358 65 258V118Z"/>
        <path d="M150 126 89 95H30M370 126 431 95H490"/>
        <circle cx="30" cy="95" r="5" fill="#a3ffce"/>
        <circle cx="490" cy="95" r="5" fill="#a3ffce"/>
      </g>
      <Crate x={168} y={161}/>
      <Crate x={352} y={161}/>
      <Crate x={260} y={208}/>
      <Crate x={260} y={66} bright/>
    </svg>
  );
}
