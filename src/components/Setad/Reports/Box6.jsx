// src/components/Boxes/Box6.jsx
import React, { useState, useMemo } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../../components";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

const referralTypeOptions = [
  { id: 1, name: "همه معرفی‌نامه‌ها" },
  { id: 2, name: "معرفی‌نامه اداره کار" },
  { id: 3, name: "معرفی‌نامه دانشگاه" },
  { id: 4, name: "معرفی‌نامه سایر دستگاه‌ها" },
];

const mockReferralsByProvince = {
  tehran: [
    {
      referralType: "معرفی‌نامه اداره کار",
      authorityName: "اداره کل تعاون، کار و رفاه اجتماعی تهران",
      authorityPosition: "1",
    },
  ],
  isfahan: [
    {
      referralType: "معرفی‌نامه دانشگاه",
      authorityName: "دانشگاه اصفهان",
      authorityPosition: "12",
    },
  ],
  default: [
    {
      referralType: "معرفی‌نامه اداره کار",
      authorityName: "اداره کل تعاون، کار و رفاه اجتماعی استان",
      authorityPosition: "5",
    },
  ],
};

const Box6 = ({ provinceKey, provinceName }) => {
  const [selectedReferralType, setSelectedReferralType] = useState(null);

  const rows = useMemo(() => {
    const base =
      mockReferralsByProvince[provinceKey] ||
      mockReferralsByProvince.default;

    if (
      !selectedReferralType ||
      selectedReferralType.name === "همه معرفی‌نامه‌ها"
    ) {
      return base;
    }
    return base.filter(
      (r) => r.referralType === selectedReferralType.name
    );
  }, [provinceKey, selectedReferralType]);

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
      name: "authorityName",
      title: (
        <div className="w-full flex justify-center">
          <p>معرفی شده از</p>
        </div>
      ),
    },
    {
      name: "authorityPosition",
      title: (
        <div className="w-full flex justify-center">
          <p>مقدار</p>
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
    authorityName: (
      <div className="w-full flex justify-center text-center">
        <p>{item.authorityName}</p>
      </div>
    ),
    authorityPosition: (
      <div className="w-full flex justify-center text-center">
        <p>{item.authorityPosition}</p>
      </div>
    ),
  }));

  const handleDownloadExcel = () => {
    console.log("Box6 Excel", {
      provinceKey,
      provinceName,
      referralType: selectedReferralType,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px]">
        {/* فیلتر بالا */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[250px]">
              <MainInput2
                label="نوع معرفی‌نامه"
                listBox
                listItems={referralTypeOptions}
                listBoxHolder="انتخاب کنید"
                onChange={setSelectedReferralType}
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
          کاریابی‌ها به تفکیک معرفی‌نامه - استان {provinceName}
        </p>
        <MainTable2 data={data} columns={columns} />
      </div>
    </div>
  );
};

export default Box6;
