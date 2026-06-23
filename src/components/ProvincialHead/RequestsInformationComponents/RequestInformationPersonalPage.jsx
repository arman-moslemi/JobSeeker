import React from "react";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../../../components";
import Ok from "../../../assets/icons/UserIcon/Ok";
import Warning from "../../../assets/icons/UserIcon/Warning";
import NotOk from "../../../assets/icons/UserIcon/NotOk";

const list1 = [
  { id: 1, name: "دماوند" },
  { id: 2, name: "فیروزکوه" },
  { id: 3, name: "ورامین" },
  { id: 4, name: "پاکدشت" },
];

const tableColumns1 = [
  {
    name: "fieldOfStudy",
    title: (
      <div className="w-full flex justify-start">
        <p className="text-[18px] font-IRANYekanExtra">رشته تحصیلی</p>
      </div>
    ),
  },
  {
    name: "degree",
    title: (
      <div className="w-full flex justify-center">
        <p className="text-[18px] font-IRANYekanExtra">مدرک تحصیلی</p>
      </div>
    ),
  },
  {
    name: "university",
    title: (
      <div className="w-full flex justify-center">
        <p className="text-[18px] font-IRANYekanExtra">دانشگاه</p>
      </div>
    ),
  },
  {
    name: "date",
    title: (
      <div className="w-full flex justify-end pl-16">
        <p className="text-[18px] font-IRANYekanExtra">تاریخ اخذ مدرک</p>
      </div>
    ),
  },
];



const tableColumns2 = [
  {
    name: "title",
    title: (
      <div className="w-full flex justify-start">
        <p className="text-[18px] font-IRANYekanExtra">گام</p>
      </div>
    ),
  },
  {
    name: "date",
    title: (
      <div className="w-full flex justify-center">
        <p className="text-[18px] font-IRANYekanExtra">
          آخرین تاریخ به‌روزرسانی
        </p>
      </div>
    ),
  },
  {
    name: "status",
    title: (
      <div className="w-full flex justify-center">
        <p className="text-[18px] font-IRANYekanExtra">وضعیت</p>
      </div>
    ),
  },
];

const tableData2 = [
  {
    title: (
      <p className="text-[15px] font-IRANYekanMedium">بررسی اولیه مدارک</p>
    ),
    date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
    status: (
      <div className="w-full flex justify-center">
        <div className="w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center">
          <Ok />
        </div>
      </div>
    ),
  },
  {
    title: (
      <p className="text-[15px] font-IRANYekanMedium">
        ارسال دعوت‌نامه برای هیئت استانی
      </p>
    ),
    date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
    status: (
      <div className="w-full flex justify-center">
        <div className="w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center">
          <Ok />
        </div>
      </div>
    ),
  },
  {
    title: (
      <p className="text-[15px] font-IRANYekanMedium">
        بررسی قبض مالیاتی
      </p>
    ),
    date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
    status: (
      <div className="w-full flex justify-center">
        <div className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
          <Warning />
        </div>
      </div>
    ),
  },
  {
    title: (
      <p className="text-[15px] font-IRANYekanMedium">درخواست شما رد شد.</p>
    ),
    date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
    status: (
      <div className="w-full flex justify-center">
        <div className="w-[30px] h-[30px] rounded-full bg-lightRed flex justify-center items-center">
          <NotOk />
        </div>
      </div>
    ),
  },
];

const RequestInformationPersonalView = ({ data }) => {
  console.log("RequestInformationPersonalView data:", data);

  const tableData1 =
    data?.madarek?.map((item) => ({
      fieldOfStudy: (
        <p className="text-[14px] font-IRANYekanMedium">{item?.reshtehTahsili?.title}</p>
      ),
      degree: <p className="text-[14px] font-IRANYekanMedium">{item?.maghtaTahsili?.title}</p>,
      university: (
        <p className="text-[14px] font-IRANYekanMedium">{item?.universityName}</p>
      ),
      date: (
        <p className="text-[14px] font-IRANYekanMedium pl-20">{item?.date}</p>
      ),
    })) || [];

  const tableDataModir =
    data?.madarekModir?.map((item) => ({
      fieldOfStudy: (
        <p className="text-[14px] font-IRANYekanMedium">{item?.reshtehTahsili?.title}</p>
      ),
      degree: <p className="text-[14px] font-IRANYekanMedium">{item?.maghtaTahsili?.title}</p>,
      university: (
        <p className="text-[14px] font-IRANYekanMedium">{item?.universityName}</p>
      ),
      date: (
        <p className="text-[14px] font-IRANYekanMedium pl-20">{item?.date}</p>
      ),
    })) || [];


  return (
    <div className="w-full pb-10">
      {/* اطلاعات هویتی اصلی */}
      <div className="py-[30px] px-[60px] z940:px-[5px] z940:grid-cols-1 grid grid-cols-3 gap-3">
        <div className="col-span-1 z940:col-span-3">
          <MainInput2 label={"نوع شخصیت"} value={data?.noeShakhsCo == 1 ? "حقیقی" : data?.noeShakhsCo == 2 ? "حقوقی" : ""} disable={true} />
        </div>
        <div className="col-span-1 z940:col-span-3">
          <MainInput2
            label={"شماره تلفن همراه"}
            value={data?.mobile}
            disable={true}
          />
        </div>
        <div className="col-span-1 z940:col-span-3">
          <MainInput2
            label={"آدرس پست الکترونیکی"}
            value={data?.email}
            disable={true}
          />
        </div>

        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2 label={"نام"} value={data?.name} disable={true} />
        </div>
        <div className="col-span-1  z940:col-span-3 mt-[25px]">
          <MainInput2 label={"نام خانوادگی"} value={data?.family} disable={true} />
        </div>
        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2 label={"شماره ملی"} value={data?.codeMelli} disable={true} />
        </div>

        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2
            label={"شماره شناسنامه "}
            value={data?.name}
            disable={true}
          />
        </div>
        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2 label={"نام پدر"} value={data?.fatherName} disable={true} />
        </div>
        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2 label={"تاریخ تولد"} value={data?.birthDate} disable={true} />
        </div>

        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2 label={"جنسیت"} value={data?.gender == 0 ? "زن" : data?.gender == 1 ? "مرد" : ""} disable={true} />
        </div>

        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2 label={"وضعیت تاهل"} value={data?.vazTaaholCo == 1 ? "مجرد" : data?.vazTaaholCo == 2 ? "متاهل" : ""} disable={true} />
        </div>

        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2 label={"دین"} value={data?.dinCo == 1 ? "اسلام" : data?.dinCo == 2 ? "مسیحی" : data?.dinCo == 3 ? "کلیمی" : data?.dinCo == 4 ? "زرتشتی" : ""} disable={true} />
        </div>
        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2
            label={"محل صدور (استان) "}
            disable={true}
            value={data?.provinceName}
          />
        </div>
        <div className="col-span-1 z940:col-span-3 mt-[25px]">
          <MainInput2
            label={"محل صدور (شهرستان) "}
            disable={true}
            value={data?.cityName}
          />
        </div>

        {/* به‌جای استعلام مدرک تحصیلی → مستقیم لیست مدارک تحصیلی (ویو) */}
        <div className="col-span-3 z940:col-span-3 mt-[40px] px-[28px]">
          <p className="text-[18px] font-IRANYekanExtra mb-[11px]">
            لیست مدارک تحصیلی
          </p>
          <div className="w-full">
            <DashboardTable1 data={tableData1} columns={tableColumns1} />
          </div>
        </div>
      </div>

      {/* بخش نماینده فنی – در حالت ویو، بدون دکمه‌ها */}
      {data?.modirName || data?.modirFamily || data?.modirCodeMelli || data?.modirMobile ?
        <div className="w-full border-t-[1px] border-borderColor pt-3">
          <div className="w-full p-5">
            <p className="text-[18px] font-IRANYekanExtra mb-4">
              اطلاعات هویتی نماینده فنی
            </p>
            <div className="px-[80px] z940:px-[5px] grid grid-cols-3 gap-3">
              <div className="col-span-1 z940:col-span-3 mt-[30px]">
                <MainInput2 label={"نام "} value={data?.modirName} disable={true} />
              </div>
              <div className="col-span-1 z940:col-span-3 mt-[30px]">
                <MainInput2
                  label={"نام خانوادگی "}
                  value={data?.modirFamily}
                  disable={true}
                />
              </div>
              <div className="col-span-1 z940:col-span-3 mt-[30px]">
                <MainInput2
                  label={"شماره ملی "}
                  value={data?.modirCodeMelli}
                  disable={true}
                />
              </div>
              <div className="col-span-1 z940:col-span-3 mt-[25px]">
                <MainInput2
                  label={"شماره تلفن همراه "}
                  value={data?.modirMobile}
                  disable={true}
                />
              </div>
            </div>

            {/* لیست مدارک تحصیلی نماینده فنی - فقط ویو */}
            <div className="col-span-3 z940:col-span-3 mt-[40px] px-[28px]">
              <p className="text-[18px] font-IRANYekanExtra mb-[11px]">
                لیست مدارک تحصیلی نماینده فنی
              </p>
              <div className="w-full">
                <DashboardTable1 data={tableDataModir} columns={tableColumns1} />
              </div>
            </div>
          </div>
        </div>
        : null
      }


    </div>
  );
};

export default RequestInformationPersonalView;
