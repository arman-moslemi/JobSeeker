import * as React from "react";
const Eye = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={26}
        viewBox="0 0 24 24"
        fill="none"
        stroke={props.color || "#33658A"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx={12} cy={12} r={3} />
    </svg>
);
export default Eye;
