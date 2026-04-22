import * as React from "react";
const RedCross = (props) => (
  <svg
    width={30}
    height={30}
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width={30} height={30} rx={15} fill="#C00000" fillOpacity={0.46} />
    <path
      d="M22.5 8.25L8.25 22.5M22.5 22.5L8.25 8.25"
      stroke="#C00000"
      strokeWidth={2}
      strokeLinecap="round"
    />
  </svg>
);
export default RedCross;
