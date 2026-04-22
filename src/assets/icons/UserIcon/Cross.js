import * as React from "react";
const Cross = (props) => (
    <svg
        width={17}
        height={17}
        viewBox="0 0 17 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M15.25 1L1 15.25M15.25 15.25L1 1"
            stroke={props.stroke || "#E7E7E7"}
            strokeWidth={2}
            strokeLinecap="round"
        />
    </svg>
);
export default Cross;
