import React from "react";
const alertTypeStyles = {
  error: {
    bg: "bg-[#F8C0C0]",        
    text: "text-[#C01A1A]",     
  },
  success: {
    bg: "bg-[#D6F5DF]",
    text: "text-[#1A7A39]",
  },
  warning: {
    bg: "bg-[#FFE9C2]",
    text: "text-[#C27803]",
  },
  info: {
    bg: "bg-[#D7ECFF]",
    text: "text-[#1A4E7A]",
  },
};

const MainAlert = ({
  message,
  type = "error",      
  icon,                
  bgColor,            
  textColor,           
  iconColor,       
  closable = false,   
  onClose,              
  className = "",       
}) => {
  const styles = alertTypeStyles[type] || alertTypeStyles.info;
  const bg = bgColor || styles.bg;
  const text = textColor || styles.text;

  const finalIcon = icon 

  return (
    <div
      className={`w-full flex items-center  rounded-[6px] px-4 py-4 mb-10 ${bg} ${className}`}
      dir="rtl"
    >
   
      <div className="flex items-center gap-2 ml-2">

        {finalIcon && (
          <span className="flex items-center">
            {React.isValidElement(finalIcon)
              ? React.cloneElement(finalIcon, {
                  color: iconColor,
                })
              : finalIcon}
          </span>
        )}


        {closable && (
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-black/5 text-[16px]"
          >
            ×
          </button>
        )}
      </div>
      <p className={`text-[16px] font-IRANYekanBold ${text} ml-2`}>
        {message}
      </p>

    
    </div>
  );
};

export default MainAlert;
