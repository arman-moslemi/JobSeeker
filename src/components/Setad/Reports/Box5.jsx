// src/components/Boxes/Box5.jsx
import React, { useState, useMemo } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../../components";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

// گزینه‌های نوع تخصص (موک)
const specialtyOptions = [
  { id: 1, name: "همه تخصص‌ها" },
  { id: 2, name: "فنی و مهندسی" },
  { id: 3, name: "پزشکی" },
  { id: 4, name: "مدیریت و بازرگانی" },
  { id: 5, name: "هنر و رسانه" },
];

// دیتای تستی بر اساس استان
const mockSpecialtyByProvince = {
  tehran: [
    { code: "101", title: "فنی و مهندسی", count: 12 },
    { code: "102", title: "پزشکی", count: 5 },
  ],
  isfahan: [
    { code: "101", title: "فنی و مهندسی", count: 7 },
    { code: "103", title: "مدیریت و بازرگانی", count: 3 },
  ],
  default: [
    { code: "101", title: "فنی و مهندسی", count: 1 },
    { code: "104", title: "هنر و رسانه", count: 1 },
  ],
};

const Box5 = ({ provinceKey, provinceName }) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);

  const rows = useMemo(() => {
    const base =
      mockSpecialtyByProvince[provinceKey] ||
      mockSpecialtyByProvince.default;

    if (!selectedSpecialty || selectedSpecialty.name === "همه تخصص‌ها") {
      return base;
    }
    return base.filter((r) => r.title === selectedSpecialty.name);
  }, [provinceKey, selectedSpecialty]);

  const columns = [
    {
      name: "row",
      title: (
        <div className="w-full flex justify-start">
          <p>ردیف</p>
        </div>
      ),
    },
    {
      name: "code",
      title: (
        <div className="w-full flex justify-start">
          <p>کد تخصص</p>
        </div>
      ),
    },
    {
      name: "title",
      title: (
        <div className="w-full flex justify-start">
          <p>عنوان تخصص</p>
        </div>
      ),
    },
    {
      name: "count",
      title: (
        <div className="w-full flex justify-center">
          <p>تعداد</p>
        </div>
      ),
    },
  ];

  const data = rows.map((item, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{index + 1}</p>
      </div>
    ),
    code: (
      <div className="w-full flex justify-start">
        <p>{item.code}</p>
      </div>
    ),
    title: (
      <div className="w-full flex justify-start">
        <p>{item.title}</p>
      </div>
    ),
    count: (
      <div className="w-full flex justify-center">
        <p>{item.count}</p>
      </div>
    ),
  }));

  const handleDownloadExcel = () => {
    console.log("Box5 Excel", {
      provinceKey,
      provinceName,
      specialty: selectedSpecialty,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px]">
        {/* فیلتر بالا */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[240px]">
              <MainInput2
                label="نوع تخصص"
                listBox
                listItems={specialtyOptions}
                listBoxHolder="انتخاب کنید"
                onChange={setSelectedSpecialty}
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

        {/* عنوان و جدول */}
        <p className="font-IRANYekanBold text-[15px] mb-3">
          کاریابی‌های تخصصی به تفکیک گرایش - استان {provinceName}
        </p>
        <MainTable2 data={data} columns={columns} />
      </div>
    </div>
  );
};

export default Box5;
