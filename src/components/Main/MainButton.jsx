import React from "react";

const MainButton = ({
  label,
  icon,
  type = "button",
  className = "",
  disabled = false,
  onClick,
  bgColor = "bg-[#33658A]", 
  textColor = "text-[#fff]"
}) => {
  const hasIcon = !!icon;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        w-full min-h-[46px]
        flex items-center
        ${hasIcon ? "justify-between" : "justify-center"}
        ${bgColor}              
        rounded-[6px]
        px-3
        ${textColor} text-[18px] font-IRANYekanBold
        shadow-mainBlueButtonShadow
        hover:opacity-90
        disabled:opacity-60 disabled:cursor-not-allowed
        transition
        ${className}
      `}
      dir="rtl"
    >
      {hasIcon && (
        <span className="flex items-center ml-2">
          {icon}
        </span>
      )}
      <span>{label}</span>
    </button>
  );
};

export default MainButton;
