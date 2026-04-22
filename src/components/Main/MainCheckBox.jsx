import React from "react";

const MainCheckbox = ({
  title,
  options = [],
  selectedValues = [],
  onChange,
  column = false,        // true => یک ستون زیر هم، false => دو ستون
  smallBlack,
  disabled,
  jCenter,               // الان دیگه خیلی کاربردی نیست، می‌تونی بعداً پاکش کنی
  ml,
}) => {
  const isChecked = (value) => selectedValues.includes(value);

  const handleToggle = (value) => {
    if (!onChange) return;

    let newValues;
    if (isChecked(value)) {
      newValues = selectedValues.filter((v) => v !== value);
    } else {
      newValues = [...selectedValues, value];
    }
    onChange(newValues);
  };

  // اگر column = true باشه => زیر هم
  // اگر false باشه => دو ستون کنار هم مثل عکس
  const wrapperClass = column
    ? "flex flex-col justify-start items-start"
    : "grid grid-cols-2 gap-y-2 gap-x-8"; // این‌جا جادو اتفاق می‌افته :)

  return (
    <div className="w-full py-[10px]">
      {title && (
        <p
          className={`font-IRANYekanBold ${
            column ? "text-[18px]" : "text-[15px]"
          } mb-[12px]`}
        >
          {title}
        </p>
      )}

      <div className={wrapperClass}>
        {options.map((opt, index) => (
          <div
            key={opt.value}
            className="flex justify-start items-center my-2 ml-[60px]"
          >
            <input
              disabled={disabled}
              type="checkbox"
              className={column ? "w-[18px] h-[18px] rounded-md" : "w-[20px] h-[20px] rounded-md"}
              checked={isChecked(opt.value)}
              onChange={() => handleToggle(opt.value)}
            />
            <label className="mr-2 font-IRANYekanBold text-black">
              {opt.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainCheckbox;
