
import React, { useState } from "react";
import Down from "../../assets/icons/UserIcon/Down";
const MainNotificationsPanel = ({
 
  items = [],         
  className = "",
}) => {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`w-full ${className}`} dir="rtl">
   

      <div className="flex flex-col gap-3">
        {items.map((item) => {
          const isOpen = openId === item.id;

          return (
            <div
              key={item.id}
              className="bg-white rounded-[10px] shadow-mainBlueButtonShadow px-0 py-[20px]"
            >
            <div className="flex items-center justify-between w-full px-4">
            <span className="font-IRANYekanExtra text-[15px]">
                  {item.datetime}
                </span>
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className=" flex items-center justify-between"
              >
               
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-full transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
             
                  <span className="text-xl leading-none">
                    <Down/>
                  </span>
                </span>

              
              
              </button>
                </div>

              {isOpen && (
                <div className="mt-3  py-4 border-t border-lightBlue px-4">
                  <p className="font-IRANYekanMedium  text-[15px]  leading-relaxed">
                    {item.content}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        {items.length === 0 && (
          <p className="text-center font-IRANYekanMedium text-[16px] mt-2">
            اطلاعیه‌ای ثبت نشده است.
          </p>
        )}
      </div>
    </div>
  );
};

export default MainNotificationsPanel;
