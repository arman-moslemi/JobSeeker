import * as React from "react";
const Book = (props) => (
    <svg
        width={35}
        height={35}
        viewBox="0 0 35 35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M17.1 29.5V7.9M17.1 29.5L14.9745 27.3745C13.7743 26.1743 12.1471 25.5 10.4498 25.5H5.09861C4.21495 25.5 3.5 24.7837 3.5 23.9V7.1C3.5 6.21634 4.21634 5.5 5.1 5.5H11.249C12.9464 5.5 14.5743 6.17428 15.7745 7.37452L17.1 8.7L18.4255 7.37452C19.6257 6.17428 21.2536 5.5 22.951 5.5H29.9C30.7837 5.5 31.5 6.21634 31.5 7.1V23.9C31.5 24.7837 30.7837 25.5 29.9 25.5H23.751C22.0536 25.5 20.4257 26.1743 19.2255 27.3745L17.1 29.5Z"
            stroke={props.color || "#86BBD8"}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);
export default Book;
