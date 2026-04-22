import * as React from "react";
const GreenOk = (props) => (
  <svg
    width={30}
    height={30}
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width={30} height={30} rx={15} fill="#0C7610" fillOpacity={0.2} />
    <path
      d="M8.25 15.375C9.66216 16.375 12.4865 19.125 13.6419 21C15.0541 18 18.6486 11.25 22.5 8.25"
      stroke="#11720E"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default GreenOk;
