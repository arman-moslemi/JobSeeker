import * as React from "react";
const Message = (props) => (
    <svg
        width={props.width || 35}
        height={props.width || 35}
        viewBox="0 0 35 35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M19.1098 5.90768C18.6265 5.85862 18.1341 5.83334 17.6345 5.83334C11.1162 5.83334 5.83203 10.1349 5.83203 15.4412C5.83203 20.7474 11.1162 25.049 17.6345 25.049C18.6533 25.049 19.642 24.9439 20.5851 24.7463L25.011 29.1667V22.9902C26.9979 21.6467 28.5947 19.6277 29.1654 17.5M29.1654 10.9375C29.1654 12.951 27.5331 14.5833 25.5195 14.5833C23.506 14.5833 21.8737 12.951 21.8737 10.9375C21.8737 8.92397 23.506 7.29168 25.5195 7.29168C27.5331 7.29168 29.1654 8.92397 29.1654 10.9375Z"
            stroke={props.color || "#86BBD8"}
            strokeWidth={props.bold || 2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);
export default Message;
