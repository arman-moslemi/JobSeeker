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

const tableData1 = [
  {
    fieldOfStudy: (
      <p className="text-[14px] font-IRANYekanMedium">مهندسی کامیپیوتر</p>
    ),
    degree: <p className="text-[14px] font-IRANYekanMedium">کارشناسی</p>,
    university: (
      <p className="text-[14px] font-IRANYekanMedium">صنعتی امیرکبیر</p>
    ),
    date: (
      <p className="text-[14px] font-IRANYekanMedium pl-20">1394/06/30</p>
    ),
  },
  {
    fieldOfStudy: (
      <p className="text-[14px] font-IRANYekanMedium">مهندسی کامیپیوتر</p>
    ),
    degree: <p className="text-[14px] font-IRANYekanMedium">کارشناسی</p>,
    university: (
      <p className="text-[14px] font-IRANYekanMedium">صنعتی امیرکبیر</p>
    ),
    date: (
      <p className="text-[14px] font-IRANYekanMedium pl-20">1394/06/30</p>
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

const RequestInformationPersonalView = () => {
  return (
    <div className="w-full pb-10">
      {/* اطلاعات هویتی اصلی */}
      <div className="py-[30px] px-[60px] grid grid-cols-3 gap-3">
        <div className="col-span-1">
          <MainInput2 label={"نوع شخصیت"} value={"حقیقی"} disable={true} />
        </div>
        <div className="col-span-1">
          <MainInput2
            label={"شماره تلفن همراه"}
            value={"09120869362"}
            disable={true}
          />
        </div>
        <div className="col-span-1">
          <MainInput2
            label={"آدرس پست الکترونیکی"}
            holder={"مثلا info@yahoo.com"}
            disable={true}
          />
        </div>

        <div className="col-span-1 mt-[25px]">
          <MainInput2 label={"نام"} value={"علی"} disable={true} />
        </div>
        <div className="col-span-1 mt-[25px]">
          <MainInput2 label={"نام خانوادگی"} value={"دانایی"} disable={true} />
        </div>
        <div className="col-span-1 mt-[25px]">
          <MainInput2 label={"شماره ملی"} value={"0020698547"} disable={true} />
        </div>

        <div className="col-span-1 mt-[25px]">
          <MainInput2
            label={"شماره شناسنامه "}
            value={" 183"}
            disable={true}
          />
        </div>
        <div className="col-span-1 mt-[25px]">
          <MainInput2 label={"نام پدر"} value={"سید مجتبی"} disable={true} />
        </div>
        <div className="col-span-1 mt-[25px]">
          <MainInput2 label={"تاریخ تولد"} value={"1376/03/28"} disable={true} />
        </div>

        <div className="col-span-1 mt-[25px]">
          <MainInput2 label={"جنسیت"} value={"زن"} disable={true} />
        </div>

        {/* رادیو وضعیت تأهل - فقط نمایش (غیرقابل کلیک) */}
        <div className="col-span-1 mt-[25px] pointer-events-none">
          <MainRadioInput
            radioName={"maritalStatus"}
            title={"وضعیت تاهل *"}
            text1={"مجرد"}
            text2={"متاهل"}
            value1={"value1"}
            value2={"value2"}
            smallBlack={true}
          />
        </div>

        <div className="col-span-1 mt-[25px]">
          <MainInput2 label={"دین *"} value={" اسلام"} disable={true} />
        </div>
        <div className="col-span-1 mt-[25px]">
          <MainInput2
            label={"محل صدور (استان) *"}
            listBox={true}
            listItems={list1}
            listBoxHolder={"انتخاب کنید"}
            disable={true}
            value={'تهران'}
          />
        </div>
        <div className="col-span-1 mt-[25px]">
          <MainInput2
            label={"محل صدور (شهرستان) *"}
            listBox={true}
            listItems={list1}
            listBoxHolder={"انتخاب کنید"}
            disable={true}
            value={'تهران'}
          />
        </div>

        {/* به‌جای استعلام مدرک تحصیلی → مستقیم لیست مدارک تحصیلی (ویو) */}
        <div className="col-span-3 mt-[40px] px-[28px]">
          <p className="text-[18px] font-IRANYekanExtra mb-[11px]">
            لیست مدارک تحصیلی
          </p>
          <div className="w-full">
            <DashboardTable1 data={tableData1} columns={tableColumns1} />
          </div>
        </div>
      </div>

      {/* بخش نماینده فنی – در حالت ویو، بدون دکمه‌ها */}
      <div className="w-full border-t-[1px] border-borderColor pt-3">
        <div className="w-full p-5">
          <p className="text-[18px] font-IRANYekanExtra mb-4">
            اطلاعات هویتی نماینده فنی
          </p>
          <div className="px-[80px] grid grid-cols-3 gap-3">
            <div className="col-span-1 mt-[30px]">
              <MainInput2 label={"نام *"} value={" علی"} disable={true} />
            </div>
            <div className="col-span-1 mt-[30px]">
              <MainInput2
                label={"نام خانوادگی *"}
                value={" دانایی"}
                disable={true}
              />
            </div>
            <div className="col-span-1 mt-[30px]">
              <MainInput2
                label={"شماره ملی *"}
                value={" 0020698547"}
                disable={true}
              />
            </div>
            <div className="col-span-1 mt-[25px]">
              <MainInput2
                label={"شماره تلفن همراه *"}
                value={" 09120869362"}
                disable={true}
              />
            </div>
          </div>

          {/* لیست مدارک تحصیلی نماینده فنی - فقط ویو */}
          <div className="col-span-3 mt-[40px] px-[28px]">
            <p className="text-[18px] font-IRANYekanExtra mb-[11px]">
              لیست مدارک تحصیلی نماینده فنی
            </p>
            <div className="w-full">
              <DashboardTable1 data={tableData1} columns={tableColumns1} />
            </div>
          </div>
        </div>
      </div>

    
    </div>
  );
};

export default RequestInformationPersonalView;
