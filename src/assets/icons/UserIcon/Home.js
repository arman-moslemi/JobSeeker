import * as React from "react";
const Home = (props) => (
    <svg
        width={35}
        height={35}
        viewBox="0 0 35 35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M11 31V19.588C11 18.5376 11.8954 17.6861 13 17.6861H19C20.1046 17.6861 21 18.5376 21 19.588V31M14.841 1.35195L1.84095 10.1434C1.31336 10.5002 1 11.0778 1 11.6934V28.147C1 29.7227 2.34315 31 4 31H28C29.6569 31 31 29.7227 31 28.147V11.6934C31 11.0778 30.6866 10.5002 30.159 10.1434L17.159 1.35195C16.4651 0.882683 15.5349 0.882682 14.841 1.35195Z"
            stroke={props.color || "#86BBD8"}
            strokeWidth={2}
            strokeLinecap="round"
        />
    </svg>
);
export default Home;
