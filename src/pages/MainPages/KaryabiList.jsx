
import React, { useState, useMemo } from "react";
import {
  MainHeader,
  LoginNavbar,
  BottomBox,
  MainInput2,
  MainTable2,
} from "../../components";


const statusOptions = [
  { id: "all", name: "همه وضعیت‌ها" },
  { id: "active", name: "فعال" },
  { id: "suspended", name: "تعلیق شده" },
  { id: "revoked", name: "ابطال شده" },
];

const personTypeOptions = [
  { id: "all", name: "همه انواع شخص" },
  { id: "حقیقی", name: "حقیقی" },
  { id: "حقوقی", name: "حقوقی" },
];

const jobTypeOptions = [
  { id: "all", name: "همه انواع کاریابی" },
  { id: "کاریابی داخلی-فیزیکی", name: "کاریابی داخلی-فیزیکی" },
  { id: "کاریابی داخلی-دریایی", name: "کاریابی داخلی-دریایی" },
  { id: "کاریابی داخلی-الکترونیکی", name: "کاریابی داخلی-الکترونیکی" },
  { id: "کاریابی خارجی", name: "کاریابی خارجی" },
];

const provinceOptions = [
  { id: "all", name: "همه استان‌ها" },
  { id: 1, name: "تهران" },
  { id: 2, name: "فارس" },
  { id: 3, name: "مازندران" },
  { id: 4, name: "خراسان رضوی" },
];

const countyOptionsByProvince = {
  تهران: [
    { id: 1, name: "تهران" },
    { id: 2, name: "ری" },
    { id: 3, name: "اسلامشهر" },
    { id: 4, name: "شهریار" },
  ],
  فارس: [
    { id: 1, name: "شیراز" },
    { id: 2, name: "مرودشت" },
  ],
  مازندران: [
    { id: 1, name: "ساری" },
    { id: 2, name: "بابل" },
  ],
  "خراسان رضوی": [
    { id: 1, name: "مشهد" },
    { id: 2, name: "نیشابور" },
  ],
};

const allAgenciesMock = [
  {
    id: 1,
    agencyName: "توسعه هوشمند ورنا ایرانیان",
    province: "تهران",
    county: "تهران",
    jobType: "کاریابی داخلی-الکترونیکی",
    personType: "حقوقی",
    nationalId: "14001234567",
    status: "active",
    issueDate: "1402/01/20",
    expireDate: "1405/01/20",
    address: "تهران، خیابان ولیعصر، کوچه ۱۰، پلاک ۸",
    phone: "021-12345678",
    website: "www.verna-job.ir",
    managerName: "علی حاتمی",
  },
  {
    id: 2,
    agencyName: "رهپویان کار پارس",
    province: "فارس",
    county: "شیراز",
    jobType: "کاریابی داخلی-فیزیکی",
    personType: "حقیقی",
    nationalId: "0087654321",
    status: "suspended",
    issueDate: "1401/06/05",
    expireDate: "1404/06/05",
    address: "شیراز، بلوار معالی‌آباد، خیابان ۱۲",
    phone: "071-33221100",
    website: "www.parsjob.ir",
    managerName: "مریم رضایی",
  },
  {
    id: 3,
    agencyName: "کارآفرینان شمال",
    province: "مازندران",
    county: "ساری",
    jobType: "کاریابی داخلی-دریایی",
    personType: "حقوقی",
    nationalId: "14005553331",
    status: "revoked",
    issueDate: "1400/03/10",
    expireDate: "1403/03/10",
    address: "ساری، میدان امام، خیابان فرهنگ",
    phone: "011-33445566",
    website: "www.northjob.ir",
    managerName: "حسین احمدی",
  },
];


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
    name: "agencyName",
    title: (
      <div className="w-full flex justify-start">
        <p>نام کاریابی</p>
      </div>
    ),
  },
  {
    name: "province",
    title: (
      <div className="w-full flex justify-center">
        <p>استان</p>
      </div>
    ),
  },
  {
    name: "county",
    title: (
      <div className="w-full flex justify-center">
        <p>شهرستان</p>
      </div>
    ),
  },
  {
    name: "jobType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع کاریابی</p>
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
    name: "nationalId",
    title: (
      <div className="w-full flex justify-center">
        <p>شناسه/کد ملی</p>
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
  {
    name: "issueDate",
    title: (
      <div className="w-full flex justify-center">
        <p>تاریخ صدور/دریافت مجوز</p>
      </div>
    ),
  },
  {
    name: "expireDate",
    title: (
      <div className="w-full flex justify-center">
        <p>تاریخ اعتبار مجوز</p>
      </div>
    ),
  },
  {
    name: "address",
    title: (
      <div className="w-full flex justify-start">
        <p>آدرس</p>
      </div>
    ),
  },
  {
    name: "phone",
    title: (
      <div className="w-full flex justify-center">
        <p>تلفن</p>
      </div>
    ),
  },
  {
    name: "website",
    title: (
      <div className="w-full flex justify-center">
        <p>وب‌سایت</p>
      </div>
    ),
  },
];

const KaryabiList = () => {

  const [statusFilter, setStatusFilter] = useState(statusOptions[0]); 
  const [personTypeFilter, setPersonTypeFilter] = useState(personTypeOptions[0]);
  const [jobTypeFilter, setJobTypeFilter] = useState(jobTypeOptions[0]);
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [searchText, setSearchText] = useState(""); 


  let currentCountyOptions = [];
  if (selectedProvince && selectedProvince.id !== "all") {
    const base =
      countyOptionsByProvince[selectedProvince.name] || [];
    currentCountyOptions = [
      { id: "all", name: "همه شهرستان‌ها" },
      ...base,
    ];
  }

  const handleStatusChange = (option) => {
    setStatusFilter(option);
  };

  const handlePersonTypeChange = (option) => {
    setPersonTypeFilter(option);
  };

  const handleJobTypeChange = (option) => {
    setJobTypeFilter(option);
  };

  const handleProvinceChange = (option) => {
    setSelectedProvince(option);
    setSelectedCounty(null); 
  };

  const handleCountyChange = (option) => {
    setSelectedCounty(option);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };


  const filteredData = useMemo(() => {
    return allAgenciesMock.filter((item) => {

      if (statusFilter && statusFilter.id !== "all") {
        if (item.status !== statusFilter.id) return false;
      }


      if (personTypeFilter && personTypeFilter.id !== "all") {
        if (item.personType !== personTypeFilter.id) return false;
      }


      if (jobTypeFilter && jobTypeFilter.id !== "all") {
        if (item.jobType !== jobTypeFilter.id) return false;
      }

      if (
        selectedProvince &&
        selectedProvince.id !== "all" &&
        item.province !== selectedProvince.name
      ) {
        return false;
      }

      if (
        selectedCounty &&
        selectedCounty.id !== "all" &&
        item.county !== selectedCounty.name
      ) {
        return false;
      }


      if (searchText) {
        const s = searchText.toLowerCase();
        const byAgency = item.agencyName.toLowerCase().includes(s);
        const byManager = item.managerName.toLowerCase().includes(s);
        if (!byAgency && !byManager) return false;
      }

      return true;
    });
  }, [
    statusFilter,
    personTypeFilter,
    jobTypeFilter,
    selectedProvince,
    selectedCounty,
    searchText,
  ]);

  const tableData = filteredData.map((item, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p className="text-[14px] font-IRANYekanMedium">{index + 1}</p>
      </div>
    ),
    agencyName: (
      <div className="w-full flex justify-start">
        <p className="text-[14px] font-IRANYekanMedium">{item.agencyName}</p>
      </div>
    ),
    province: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.province}</p>
      </div>
    ),
    county: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.county}</p>
      </div>
    ),
    jobType: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.jobType}</p>
      </div>
    ),
    personType: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.personType}</p>
      </div>
    ),
    nationalId: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.nationalId}</p>
      </div>
    ),
    status: (
      <div className="w-full flex justify-center">
        <span
          className={`px-3 w-[72px] h-[26px] rounded-full flex items-center justify-center text-[10px] font-IRANYekanMedium text-white
          ${
            item.status === "active"
              ? "bg-mainGreen"
              : item.status === "suspended"
              ? "bg-mainYellow"
              : "bg-darkRed"
          }`}
        >
          {item.status === "active"
            ? "فعال"
            : item.status === "suspended"
            ? "تعلیق شده"
            : "ابطال شده"}
        </span>
      </div>
    ),
    issueDate: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.issueDate}</p>
      </div>
    ),
    expireDate: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.expireDate}</p>
      </div>
    ),
    address: (
      <div className="w-full flex justify-start">
        <p className="text-[14px] font-IRANYekanMedium">{item.address}</p>
      </div>
    ),
    phone: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{item.phone}</p>
      </div>
    ),
    website: (
      <div className="w-full flex justify-center">
        <a
          href={`https://${item.website.replace(/^https?:\/\//, "")}`}
          target="_blank"
          rel="noreferrer"
          className="text-[13px] font-IRANYekanMedium text-mainBlue underline"
        >
          {item.website}
        </a>
      </div>
    ),
  }));

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  return (
    <>
      <MainHeader />
      <div className="c550:hidden">
        <LoginNavbar />
      </div>

      <div className="px-[25px] mb-4 py-[25px] w-[90%] mx-auto bg-white rounded-[10px]">

        <p className="text-[20px] font-IRANYekanExtra mb-5">
          فهرست کاریابی‌های مجاز
        </p>


        <div className="grid grid-cols-5 gap-3 mb-6">

          <div className="col-span-5">
            <MainInput2
              label={"جستجو بر اساس نام کاریابی و یا نام مدیر کاریابی"}
              holder={"مثلاً توسعه هوشمند ورنا ایرانیان یا علی حاتمی"}
              value={searchText}
              onChange={handleSearchChange}
            />
          </div>

  
          <div className="col-span-1">
            <MainInput2
              label={"وضعیت کاریابی"}
              listBox={true}
              listItems={statusOptions}
              listBoxHolder={"همه وضعیت‌ها"}
              onChange={handleStatusChange}
            />
          </div>

        
          <div className="col-span-1">
            <MainInput2
              label={"نوع شخص"}
              listBox={true}
              listItems={personTypeOptions}
              listBoxHolder={"همه انواع شخص"}
              onChange={handlePersonTypeChange}
            />
          </div>


          <div className="col-span-1">
            <MainInput2
              label={"نوع کاریابی"}
              listBox={true}
              listItems={jobTypeOptions}
              listBoxHolder={"همه انواع کاریابی"}
              onChange={handleJobTypeChange}
            />
          </div>

   
          <div className="col-span-1">
            <MainInput2
              label={"استان"}
              listBox={true}
              listItems={provinceOptions}
              listBoxHolder={"همه استان‌ها"}
              onChange={handleProvinceChange}
            />
          </div>

  
          <div className="col-span-1">
            <MainInput2
              label={"شهرستان"}
              listBox={true}
              listItems={currentCountyOptions}
              disable={
                !selectedProvince || selectedProvince.id === "all"
              }
              listBoxHolder={
                selectedProvince && selectedProvince.id !== "all"
                  ? "همه شهرستان‌ها"
                  : "ابتدا استان را انتخاب کنید"
              }
              onChange={handleCountyChange}
            />
          </div>
        </div>


        <MainTable2
          data={tableData}
          columns={tableColumns}
          page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
          count={tableData.length}
        />
      </div>

      <BottomBox />
    </>
  );
};

export default KaryabiList;
