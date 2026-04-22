// src/components/Boxes/Box7.jsx
import React, { useState, useMemo } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../../components";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

const mockOrgByProvince = {
  tehran: [
    { orgName: "اداره کل تعاون، کار و رفاه اجتماعی تهران", count: 5 },
    { orgName: "سازمان صنعت، معدن و تجارت تهران", count: 2 },
  ],
  isfahan: [
    { orgName: "اداره کل تعاون، کار و رفاه اجتماعی اصفهان", count: 3 },
  ],
  default: [
    { orgName: "اداره کل تعاون، کار و رفاه اجتماعی استان", count: 1 },
  ],
};

const Box7 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const rows = useMemo(() => {
    // فعلاً فیلتر تاریخی روی دیتای تستی اعمال نمی‌کنیم
    return (
      mockOrgByProvince[provinceKey] || mockOrgByProvince.default
    );
  }, [provinceKey]);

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
      name: "province",
      title: (
        <div className="w-full flex justify-start">
          <p>استان</p>
        </div>
      ),
    },
    {
      name: "orgName",
      title: (
        <div className="w-full flex justify-center">
          <p>مؤسسه / اداره / سازمان صادرکننده مجوز</p>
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
    province: (
      <div className="w-full flex justify-start">
        <p>{provinceName}</p>
      </div>
    ),
    orgName: (
      <div className="w-full flex justify-center text-center">
        <p>{item.orgName}</p>
      </div>
    ),
    count: (
      <div className="w-full flex justify-center">
        <p>{item.count}</p>
      </div>
    ),
  }));

  const handleDownloadExcel = () => {
    console.log("Box7 Excel", {
      provinceKey,
      provinceName,
      fromDate,
      toDate,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px]">
        {/* فیلتر بالا: از تاریخ / تا تاریخ + اکسل */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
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

        {/* جدول */}
        <p className="font-IRANYekanBold text-[15px] mb-3">
          کاریابی‌ها به تفکیک دستگاه صادرکننده مجوز - استان {provinceName}
        </p>
        <MainTable2 data={data} columns={columns} />
      </div>
    </div>
  );
};

export default Box7;
