import React, { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";


const jobTypeOptions = [
  { id: 1, name: "همه انواع کاریابی" },
  { id: 2, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 5, name: "کاریابی خارجی" },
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
    name: "province",
    title: (
      <div className="w-full flex justify-start">
        <p>استان</p>
      </div>
    ),
  },
  // صدور
  {
    name: "issueNewSystem",
    title: (
      <div className="w-full flex justify-center">
        <p>سامانه جدید (صدور)</p>
      </div>
    ),
  },
  {
    name: "issueOldSystem",
    title: (
      <div className="w-full flex justify-center">
        <p>مجوز قدیمی (صدور)</p>
      </div>
    ),
  },
  {
    name: "issueTotal",
    title: (
      <div className="w-full flex justify-center">
        <p>جمع (صدور)</p>
      </div>
    ),
  },
  // تمدید
  {
    name: "extendNewSystem",
    title: (
      <div className="w-full flex justify-center">
        <p>سامانه جدید (تمدید)</p>
      </div>
    ),
  },
  {
    name: "extendOldSystem",
    title: (
      <div className="w-full flex justify-center">
        <p>مجوز قدیمی (تمدید)</p>
      </div>
    ),
  },
  {
    name: "extendTotal",
    title: (
      <div className="w-full flex justify-center">
        <p>جمع (تمدید)</p>
      </div>
    ),
  },
];

// دیتای تستی جدول
const mockTableData = (provinceName) => {
  if (!provinceName) return [];

  // الان فقط یک ردیف تستی می‌سازیم؛
  // بعداً می‌تونی اینجا رو با دیتای واقعی بک‌اند پر کنی
  return [
    {
      row: (
        <div className="w-full flex justify-start">
          <p>1</p>
        </div>
      ),
      province: (
        <div className="w-full flex justify-start">
          <p>{provinceName}</p>
        </div>
      ),
      issueNewSystem: (
        <div className="w-full flex justify-center">
          <p>25</p>
        </div>
      ),
      issueOldSystem: (
        <div className="w-full flex justify-center">
          <p>10</p>
        </div>
      ),
      issueTotal: (
        <div className="w-full flex justify-center">
          <p>35</p>
        </div>
      ),
      extendNewSystem: (
        <div className="w-full flex justify-center">
          <p>27</p>
        </div>
      ),
      extendOldSystem: (
        <div className="w-full flex justify-center">
          <p>23</p>
        </div>
      ),
      extendTotal: (
        <div className="w-full flex justify-center">
          <p>60</p>
        </div>
      ),
    },
  ];
};
const Box1 = ({provinceKey,provinceName}) => {
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const tableData = mockTableData(provinceName)
  const handleDownloadExcel = () => {

    console.log("Download Excel with filters:", {
      jobType: selectedJobType,
      fromDate,
      toDate,
    });
  };

  return (
    <div className="w-full  pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px]  pt-[32px] pb-[40px]">
     
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
  
          <div className="flex flex-wrap gap-4  justify-start ">
            <div className="w-[250px]">
              <MainInput2
                label="نوع کاریابی"
                listBox
                listItems={jobTypeOptions}
                listBoxHolder="انتخاب کنید"
                onChange={setSelectedJobType}
              />
            </div>

            <div className="w-[160px]">
              <MainInput2
                label="از تاریخ"
                date
                value={fromDate}
                onChange={setFromDate}
              />
            </div>

            <div className="w-[160px]">
              <MainInput2
                label="تا تاریخ"
                date
                value={toDate}
                onChange={setToDate}
              />
            </div>
          </div>

       
          <div className="w-[200px]">
            <MainButton
              label="دانلود اکسل"
           
               icon={<Analysis />}
              onClick={handleDownloadExcel}
            />
            
          </div>
        </div>


        <MainTable2 data={tableData} columns={tableColumns} />
      </div>
    </div>
  );
};

export default Box1;
