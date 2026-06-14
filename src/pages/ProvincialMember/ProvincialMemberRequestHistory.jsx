

import { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../components";
import { useNavigate } from "react-router-dom";
import Analysis from "../../assets/icons/UserIcon/Analysis";
import DateIcon from "../../assets/icons/UserIcon/Date";
import Eye from "../../assets/icons/UserIcon/Eye";

// لیست‌های فیلتر (نمونه)
const personTypeList = [
  { id: 1, name: "حقیقی" },
  { id: 2, name: "حقوقی" },
];

const agencyTypeList = [
  { id: 1, name: "داخلی" },
  { id: 2, name: "خارجی" },
];

const licenseTypeList = [
  { id: 1, name: "صدور" },
  { id: 2, name: "تمدید" },
  { id: 3, name: "ابطال" },
];

const cityList = [
  { id: 1, name: "تهران" },
  { id: 2, name: "اصفهان" },
  { id: 3, name: "مشهد" },
];

// ستون‌های جدول مطابق اسکرین‌شات
const tableColumns = [
  {
    name: "row",
    title: (
      <div className="w-full flex justify-start">
        <p>ردیف</p>
      </div>
    ),
  },
  {
    name: "fullName",
    title: (
      <div className="w-full flex justify-start">
        <p>نام و نام خانوادگی</p>
      </div>
    ),
  },
  {
    name: "trackingCode",
    title: (
      <div className="w-full flex justify-center">
        <p>کد رهگیری</p>
      </div>
    ),
  },
  {
    name: "personType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع شخصیت</p>
      </div>
    ),
  },
  {
    name: "requestType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع درخواست</p>
      </div>
    ),
  },
  {
    name: "nationalCode",
    title: (
      <div className="w-full flex justify-center">
        <p>کدملی</p>
      </div>
    ),
  },
  {
    name: "agencyName",
    title: (
      <div className="w-full flex justify-center">
        <p>نام کاریابی</p>
      </div>
    ),
  },
  {
    name: "city",
    title: (
      <div className="w-full flex justify-center">
        <p>شهرستان</p>
      </div>
    ),
  },
  {
    name: "lastChangeDate",
    title: (
      <div className="w-full flex justify-center">
        <p>تاریخ آخرین تغییر</p>
      </div>
    ),
  },
  {
    name: "status",
    title: (
      <div className="w-full flex justify-center">
        <p>وضعیت</p>
      </div>
    ),
  },
  // {
  //   name: "operation",
  //   title: (
  //     <div className="w-full flex justify-center">
  //       <p>مشاهده</p>
  //     </div>
  //   ),
  // },
];

const ProvincialMemberRequestHistory = () => {
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const navigate = useNavigate();
  // دیتای نمونه جدول (تایید شده / رد شده)
  const rawData = [
    {
      id: 1,
      fullName: "علی الهیاری",
      trackingCode: "۱۲۵۶۹۸۴۵۶۵۶",
      personType: "حقیقی",
      requestType: "صدور",
      nationalCode: "۰۰۲۰۳۶۹۸۵۲",
      agencyNameLine1: "فراپویش نماد",

      city: "تهران",
      lastChangeDate: "1404/05/02",
      status: "rejected",
    },
    {
      id: 2,
      fullName: "علی الهیاری",
      trackingCode: "۱۲۵۶۹۸۴۵۶۵۷",
      personType: "حقیقی",
      requestType: "صدور",
      nationalCode: "۰۰۲۰۳۶۹۸۵۲",
      agencyNameLine1: "فراپویش نماد",

      city: "تهران",
      lastChangeDate: "1404/05/03",
      status: "approved",
    },
  ];

  const tableData = rawData.map((item, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{index + 1}</p>
      </div>
    ),
    fullName: (
      <div className="w-full flex justify-start">
        <p>{item.fullName}</p>
      </div>
    ),
    trackingCode: (
      <div className="w-full flex justify-center">
        <p>{item.trackingCode}</p>
      </div>
    ),
    personType: (
      <div className="w-full flex justify-center">
        <p>{item.personType}</p>
      </div>
    ),
    requestType: (
      <div className="w-full flex justify-center">
        <p>{item.requestType}</p>
      </div>
    ),
    nationalCode: (
      <div className="w-full flex justify-center">
        <p>{item.nationalCode}</p>
      </div>
    ),
    agencyName: (
      <div className="w-full flex flex-col items-center">
        <p>{item.agencyNameLine1}</p>

      </div>
    ),
    city: (
      <div className="w-full flex justify-center">
        <p>{item.city}</p>
      </div>
    ),
    lastChangeDate: (
      <div className="w-full flex justify-center">
        <p>{item.lastChangeDate}</p>
      </div>
    ),
    status: (
      <div className="w-full flex justify-center">
        {item.status === "approved" ? (
          <p className="text-[14px] font-IRANYekanBold text-mainGreen">
            تایید شده
          </p>
        ) : (
          <p className="text-[14px] font-IRANYekanBold text-[#C00000]">
            رد شده
          </p>
        )}
      </div>
    ),
    //     operation: (
    //       <div className="w-full flex justify-center">
    //         <button onClick={() =>
    //   navigate(`/security/internalRequest/detail/${row.id}`, {
    //     state: { requestStatus: row.status }, // "approved" یا "rejected"
    //   })
    // } className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
    //           <Eye color={"#F6AE2D"} />
    //         </button>
    //       </div>
    //     ),
  }));

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[40px] pb-[70px]">

        <div className="flex justify-end mb-4 w-[150px] mr-auto">
          <MainButton
            label="گزارش‌گیری"
            icon={<Analysis color={"#86BBD8"} />}
          />
        </div>


        <div className="w-full mb-4 flex items-center">

          <div className="w-[50%]">
            <MainInput2
              label={'جستجو'}
              holder={
                "جستجو بر اساس نام و نام خانوادگی، کدملی و نام کاریابی و ..."
              }
              value={searchText}
              onChange={setSearchText}
            />
          </div>
        </div>

        {/* فیلترها */}
        <div className="w-full grid grid-cols-6 gap-2 mt-2">
          <div className="col-span-1">
            <MainInput2
              label={"نوع کاریابی"}
              listBox
              listItems={agencyTypeList}
              listBoxHolder={"انتخاب کنید"}
            />
          </div>
          <div className="col-span-1">
            <MainInput2
              label={"نوع شخصیت"}
              listBox
              listItems={personTypeList}
              listBoxHolder={"انتخاب کنید"}
            />
          </div>
          <div className="col-span-1">
            <MainInput2
              label={"نوع مجوز"}
              listBox
              listItems={licenseTypeList}
              listBoxHolder={"انتخاب کنید"}
            />
          </div>
          <div className="col-span-1">
            <MainInput2
              label={"شهرستان"}
              listBox
              listItems={cityList}
              listBoxHolder={"انتخاب کنید"}
            />
          </div>
          <div className="col-span-1">
            <MainInput2
              date
              leftIcon={<DateIcon />}
              value={fromDate}
              onChange={setFromDate}
              label={"از تاریخ"}
            />
          </div>
          <div className="col-span-1">
            <MainInput2
              date
              leftIcon={<DateIcon />}
              value={endDate}
              onChange={setEndDate}
              label={"تا تاریخ"}
            />
          </div>
        </div>

        {/* جدول */}
        <div className="w-full mt-6">
          <MainTable2
            data={tableData}
            columns={tableColumns}
            count={tableData.length}
            page={page}
            setPage={setPage}
            row={row}
            setRow={setRow}
          />
        </div>
      </div>
    </div>
  );
};

export default ProvincialMemberRequestHistory;
