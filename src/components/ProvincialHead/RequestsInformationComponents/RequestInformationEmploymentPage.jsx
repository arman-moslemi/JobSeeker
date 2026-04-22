import React from "react";
import { MainInput2 } from "../..";

const list1 = [
  { id: 1, name: "دماوند" },
  { id: 2, name: "فیروزکوه" },
  { id: 3, name: "ورامین" },
  { id: 4, name: "پاکدشت" },
];

const RequestInformationEmploymentView = () => {
  return (
    <div className="w-full pb-[40px] pt-[24px] px-[60px] grid grid-cols-3 gap-3">
      <div className="col-span-1">
        <MainInput2
          label={"نام کاریابی"}
          disable={true}
          value={" تدریس زبان انگلیسی"}
          info={false}
       
        />
      </div>

      <div className="col-span-1">
        <MainInput2
          label={"نوع فعالیت"}
          disable={true}
          value={" دبیر"}
        />
      </div>

      <div className="col-span-1">
        <MainInput2
          label={"نوع کاریابی تخصصی"}
          disable={true}
          value={"نوع یک"}
          listBox={true}
          listItems={list1}
          listBoxHolder={"انتخاب کنید"}
        />
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"آدرس سایت"}
          value={" www.abcd.ir"}
          disable={true}
        />
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"استان محل فعالیت"}
          listBox={true}
          listItems={list1}
          listBoxHolder={"انتخاب کنید"}
          disable={true}
          value={'تهران'}
        />
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"شهرستان محل فعالیت"}
          listBox={true}
          listItems={list1}
          listBoxHolder={"انتخاب کنید"}
          disable={true}
          value={'تهران'}
        />
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"کد پستی محل  کاریابی"}
          value={" 1456987853"}
          disable={true}
        />
      </div>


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

export default RequestInformationEmploymentView;
