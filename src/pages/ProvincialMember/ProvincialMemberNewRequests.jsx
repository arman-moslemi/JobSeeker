




import { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../components";
import { useNavigate } from "react-router-dom";
import Analysis from "../../assets/icons/UserIcon/Analysis";
import DateIcon from "../../assets/icons/UserIcon/Date";
import Eye from "../../assets/icons/UserIcon/Eye";

// --- لیست‌های فیلترها (نمونه، بعداً از API پر می‌کنی) ---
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

// --- ستون‌های جدول مطابق اسکرین‌شات ---
const tableColumns1 = [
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
    name: "requestType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع درخواست</p>
      </div>
    ),
  },
  {
    name: "personType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع شخص</p>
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
    name: "remainingTime",
    title: (
      <div className="w-full flex justify-center">
        <p>مهلت باقیمانده</p>
      </div>
    ),
  },
  {
    name: "operation",
    title: (
      <div className="w-full flex justify-center">
        <p>مشاهده</p>
      </div>
    ),
  },
];

const ProvincialMemberNewRequests = () => {
  // استیت فیلترها / سرچ / تاریخ
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
const navigate= useNavigate();
  // دیتای نمونه جدول
  const tableData1 = [
    {
      row: (
        <div className="w-full flex justify-start">
          <p>1</p>
        </div>
      ),
      fullName: (
        <div className="w-full flex justify-start">
          <p>علی الهیاری</p>
        </div>
      ),
      trackingCode: (
        <div className="w-full flex justify-center">
          <p>۱۲۵۶۹۸۴۵۶۵۶</p>
        </div>
      ),
    
      requestType: (
        <div className="w-full flex justify-center">
          <p>صدور</p>
        </div>
      ),
      personType: (
        <div className="w-full flex justify-center">
          <p>حقیقی</p>
        </div>
      ),
      nationalCode: (
        <div className="w-full flex justify-center">
          <p>۰۰۲۰۳۶۹۸۵۲</p>
        </div>
      ),
      agencyName: (
        <div className="w-full flex flex-col items-center">
          <p>فراپویش نماد</p>
        
        </div>
      ),
      city: (
        <div className="w-full flex justify-center">
          <p>تهران</p>
        </div>
      ),
      lastChangeDate: (
        <div className="w-full flex justify-center">
          <p>1404/05/02</p>
        </div>
      ),
      remainingTime: (
        <div className="w-full flex justify-center">
          <p className="text-[#F65151]">۲ روز</p>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center">
          <button onClick={()=>navigate('/provincialMember/request/detail')} className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
            <Eye color={"#F6AE2D"} />
          </button>
        </div>
      ),
    },
    {
      row: (
        <div className="w-full flex justify-start">
          <p>2</p>
        </div>
      ),
      fullName: (
        <div className="w-full flex justify-start">
          <p>زهرا محمدی</p>
        </div>
      ),
      trackingCode: (
        <div className="w-full flex justify-center">
          <p>۹۸۷۴۵۲۱۰۳۳</p>
        </div>
      ),
   
      requestType: (
        <div className="w-full flex justify-center">
          <p>تمدید</p>
        </div>
      ),
      personType: (
        <div className="w-full flex justify-center">
          <p>حقیقی</p>
        </div>
      ),
      nationalCode: (
        <div className="w-full flex justify-center">
          <p>۰۰۵۷۸۹۶۵۴۲</p>
        </div>
      ),
      agencyName: (
        <div className="w-full flex flex-col items-center">
          <p>توسعه هوشمند</p>
         
        </div>
      ),
      city: (
        <div className="w-full flex justify-center">
          <p>تهران</p>
        </div>
      ),
      lastChangeDate: (
        <div className="w-full flex justify-center">
          <p>1404/05/02</p>
        </div>
      ),
      remainingTime: (
        <div className="w-full flex justify-center">
          <p className="text-[#F65151]">۳ روز</p>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center">
          <button onClick={()=>navigate('/provincialMember/request/detail')} className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
            <Eye color={"#F6AE2D"} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[40px] pb-[70px]">
     
        <div className="flex justify-end mb-4">
          <div>
            <MainButton
              label="گزارش‌گیری"
              icon={<Analysis color={"#86BBD8"} />}
            />
          </div>
        </div>

    
        <div className="w-[50%] mb-4 flex items-center">
        
          <div className="flex-1">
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

        <div className="w-full grid grid-cols-6 gap-2 mt-2">
          <div className="col-span-1">
            <MainInput2
              label={"نوع شخص"}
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

        <div className="w-full mt-6">
          <MainTable2
            data={tableData1}
            columns={tableColumns1}
            count={tableData1.length}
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

export default ProvincialMemberNewRequests;
