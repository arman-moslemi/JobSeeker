import React from "react";
import { MainInput2 } from "../..";

// اگر واقعاً از list1 استفاده نمی‌کنی، می‌تونی کل این آرایه رو هم حذف کنی
const list1 = [
  { id: 1, name: "دماوند" },
  { id: 2, name: "فیروزکوه" },
  { id: 3, name: "ورامین" },
  { id: 4, name: "پاکدشت" },
];

const RequestInformationAdditionalView = () => {
  return (
    <div className="w-full pb-[40px] pt-[24px] px-[40px] grid grid-cols-3 gap-3">
      {/* وضعیت ایثارگری */}
      <div className="col-span-3">
        <p className="text-[15px] font-IRANYekanBold mb-[18px]">
          وضعیت ایثارگری
        </p>
        <div className="w-full grid grid-cols-7 gap-3">
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
              name="state"
              id="1"
              disabled
            />
            <label className="font-IRANYekanBold text-[15px]">آزاده</label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
              name="state"
              id="2"
              disabled
            />
            <label className="font-IRANYekanBold text-[15px]">جانباز</label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
              name="state"
              id="3"
              disabled
            />
            <label className="font-IRANYekanBold text-[15px]">رزمنده</label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
              name="state"
              id="4"
              disabled
            />
            <label className="font-IRANYekanBold text-[15px]">
              خانواده آزاده
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
              name="state"
              id="5"
              disabled
            />
            <label className="font-IRANYekanBold text-[15px]">
              خانواده شهید
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
              name="state"
              id="6"
              disabled
            />
            <label className="font-IRANYekanBold text-[15px]">
              خانواده جانباز
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
              name="state"
              id="7"
              disabled
            />
            <label className="font-IRANYekanBold text-[15px]">
              خانواده مفقودالاثر
            </label>
          </div>
        </div>
      </div>

      {/* فیلدهای ثابت - به صورت فقط نمایش (disable) */}
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"استان محل سکونت متقاضی"}
          listBox={true}
          listItems={list1}
          listBoxHolder={"انتخاب کنید"}
          disable={true}
          value={'تهران'}
        />
      </div>
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"شهرستان محل سکونت متقاضی"}
          listBox={true}
          listItems={list1}
          listBoxHolder={"انتخاب کنید"}
          disable={true}
          value={'تهران'}
        />
      </div>
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"تلفن ثابت متقاضی"}
          value={" 021225698745"}
          disable={true}
        />
      </div>
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"کد پستی محل اقامت متقاضی"}
          value={" 1456987853"}
        disable={true}
        />
      </div>

      {/* بخش آدرس استعلام‌شده - فقط نمایش، بدون استعلام و بدون دکمه‌ها */}
      <div className="col-span-3 mt-[25px]">
        <div className="w-full">
          <p className="text-[15px] font-IRANYekanBold mb-1">
            آدرس استعلام گرفته شده
          </p>
          <div className="w-full flex">
            <div className="w-full">
              <MainInput2
                disable={true}
                value={
                  "تهران،تهران،منطقه 5،اشرفی اصفهانی،خیابان نوری،کوچه زارع،پلاک 5 واحد 3"
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestInformationAdditionalView;
