// RequestCard.js
import React from "react";
import { Link } from "react-router-dom";
import MainButton from "./MainButton";

const MainRequestCard = ({
  title,
  subtitle,
  icon,
  circleColor = "bg-mainOrange",
  buttonLabel = "مدیریت درخواست‌ها",
  buttonHref,
  onButtonClick,
  reverse = false,
}) => {
  return (
    <div
      className={`flex items-center bg-white rounded-[15px] py-[30px] px-[40px] gap-8 ${reverse ? "flex-row-reverse" : "flex-row"
        }`}
    >

      <div
        className={`${circleColor} y408:hidden w-[100px] h-[100px] min-w-[100px] min-h-[100px] rounded-full flex items-center justify-center`}
      >
        {icon}
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-IRANYekanExtra text-black text-[20px] y408:text-[18px] mb-[4px]">
          {title}
        </span>

        {subtitle && (
          <span className="font-IRANYekanMedium text-black text-[18px] mb-[8px]">
            {subtitle}
          </span>
        )}

        {buttonHref ? (
          <Link to={buttonHref}>
            <MainButton label={buttonLabel} />
          </Link>
        ) : (
          <MainButton label={buttonLabel} onClick={onButtonClick} />
        )}
      </div>
    </div>
  );
};

export default MainRequestCard;
