import React from "react";
import { MainInput2 } from "../..";

const list1 = [
  { id: 1, name: "دماوند" },
  { id: 2, name: "فیروزکوه" },
  { id: 3, name: "ورامین" },
  { id: 4, name: "پاکدشت" },
];

const RequestInformationEmploymentView = ({ data }) => {
  return (
    <div className="w-full pb-[40px] pt-[24px] px-[60px] z940:px-[5px] grid grid-cols-3 gap-3">
      <div className="col-span-1 z940:col-span-3">
        <MainInput2
          label={"نام کاریابی"}
          disable={true}
          value={data?.karyabiname}
          info={false}

        />
      </div>

      <div className="col-span-1 z940:col-span-3">
        <MainInput2
          label={"نوع فعالیت"}
          disable={true}
          value={data?.karyabiActionTypeNameDesc ? data?.karyabiActionTypeNameDesc : data?.karyabiActionTypeNameText}
        />
      </div>

      <div className="col-span-1 z940:col-span-3">
        <MainInput2
          label={"نوع کاریابی تخصصی"}
          disable={true}
          value={data?.karyabiTypeName}
        />
      </div>

      <div className="col-span-1 z940:col-span-3 mt-[25px]">
        <MainInput2
          label={"آدرس سایت"}
          value={data?.website}
          disable={true}
        />
      </div>

      <div className="col-span-1 z940:col-span-3 mt-[25px]">
        <MainInput2
          label={"استان محل فعالیت"}
          disable={true}
          value={data?.provinceName}
        />
      </div>

      <div className="col-span-1 z940:col-span-3 mt-[25px]">
        <MainInput2
          label={"شهرستان محل فعالیت"}
          disable={true}
          value={data?.cityName}
        />
      </div>

      <div className="col-span-1 z940:col-span-3 mt-[25px]">
        <MainInput2
          label={"کد پستی محل  کاریابی"}
          value={data?.codePosti}
          disable={true}
        />
      </div>


      <div className="col-span-3 z940:col-span-3 mt-[25px]">
        <div className="w-full">
          <p className="text-[15px] font-IRANYekanBold mb-1">
            آدرس استعلام گرفته شده
          </p>
          <div className="w-full flex">
            <div className="w-full">
              <MainInput2
                disable={true}
                value={data?.addres}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestInformationEmploymentView;
