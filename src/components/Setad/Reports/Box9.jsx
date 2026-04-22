import React, { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

// نوع کاریابی
const jobTypeOptions = [
  { id: 1, name: "همه انواع کاریابی" },
  { id: 2, name: "داخلی" },
  { id: 3, name: "خارجی" },
];

// نوع درخواست
const requestTypeOptions = [
  { id: 1, name: "همه درخواست‌ها" },
  { id: 2, name: "صدور" },
  { id: 3, name: "تمدید" },
  { id: 4, name: "تغییرات" },
];

/**
 * ستون‌های جدول – سعی کردم متن‌ها شبیه هدر آبی توی عکس باشه.
 * اگر خواستی دقیقاً متن خودتون رو بذاری، فقط همین titleها رو ویرایش کن.
 */
const statusColumns = [
  { key: "k1", title: "ثبت نام" },

  {
    key: "k2",
    title: "در انتظار بررسی مدارک در اداره کل استان",
  },
  {
    key: "k3",
    title: "عدم تایید مدارک متقاضی توسط اداره کل استان / برگشت به متقاتضی",
  },
  {
    key: "k4",
    title: "تایید مدارک متقاضی توسط اداره کل استان"
  },

  {
    key: "k5",
    title:"عدم تایید شرایط متقاضی / عدم صدور مجوز"
  },
  {
    key: "k6",
    title: "تایید شرایط متقاضی / در انتظار پرداخت قبض مالیاتی توسط متقاضی"
  },
  {
    key: "k7",
    title: "بارگذاری قبض مالیاتی / در انتظار بررسی قبض مالیاتی"
  },

  {
    key: "k8",
    title: "صدور مجوز کاریابی جدید"
  },
  {
    key: "k9",
    title:"ابطال مجوز کاریابی"
  },
  {
    key: "k10",
    title: "عدم تایید نهایی تقاضا به صورت خودکار توسط سیستم پس از گذشت زمان معین"
  },

  {
    key: "k11",
    title: "عدم تایید درخواست توسط هیئت استانی"
  },
  {
    key: "k12",
    title: "تایید تقاضا در هیئت استانی / در انتظار بررسی صلاحیت فردی در اداره حراست استان"
  },
  {
    key: "k13",
    title: "عدم تایید صلاحیت فردی توسط حراست استانی / عدم صدور مجوز"
  },
  {
    key: "k14",
    title: "تایید شرایط متقاضی / در انتظار تایید مکان تهیه شده دفتر کاریابی"
  },
  {
    key: "k15",
    title: "بررسی درخواست متقاضی توسط هیئت مرکزی"
  },
  {
    key: "k16",
    title: "عدم تایید اعتراض توسط هیئت مرکزی"
  },
  {
    key: "k17",
    title: "ابطال و رد درخواست و ارسال به درگاه ملی"
  },
  {
    key: "k18",
    title: "تایید مدارک متقاضی توسط اداره کل استان / در انتظار بررسی در هیئت استانی"
  },
];

/**
 * دیتای تستی بر اساس استان – ترکیبش رو شبیه اعداد عکس گذاشتم.
 * بعداً وقتی به بک وصل شدی فقط این آبجکت رو با دیتای واقعی جایگزین کن.
 */
const mockStatusByProvince = {
  tehran: {
    k1: 12,
    k2: 31,
    k3: 2,
    k4: 3,
    k5: 5,
    k6: 0,
    k7: 4,
    k8: 7,
    k9: 10,
    k10: 1,
    k11: 20,
    k12: 11,
    k13: 0,
    k14: 1,
    k15: 20,
    k16: 11,
    k17: 0,
    k18: 0,
  },
  isfahan: {
    k1: 12,
    k2: 31,
    k3: 2,
    k4: 3,
    k5: 5,
    k6: 0,
    k7: 4,
    k8: 7,
    k9: 10,
    k10: 1,
    k11: 20,
    k12: 11,
    k13: 0,
    k14: 1,
    k15: 20,
    k16: 11,
    k17: 0,
    k18: 0,
  },
  mazandaran: {
    k1: 12,
    k2: 31,
    k3: 2,
    k4: 3,
    k5: 5,
    k6: 0,
    k7: 4,
    k8: 7,
    k9: 10,
    k10: 1,
    k11: 20,
    k12: 11,
    k13: 0,
    k14: 1,
    k15: 20,
    k16: 11,
    k17: 0,
    k18: 0,
  },
};

/* =========================
   خود کامپوننت Box9
========================= */

const Box9 = ({ provinceKey, provinceName }) => {
  const [jobType, setJobType] = useState(null);
  const [requestType, setRequestType] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const stats = mockStatusByProvince[provinceKey] || {};
  const total =
    statusColumns.reduce(
      (sum, st) => sum + (stats[st.key] || 0),
      0
    ) || 0;

  // ستون‌های جدول
  const columns = [
    {
      name: "row",
      title: (
        <div className="w-full flex justify-start">
          <p className="text-[10px]">ردیف</p>
        </div>
      ),
    },
    {
      name: "province",
      title: (
        <div className="w-full flex justify-start">
          <p className="text-[10px]">استان</p>
        </div>
      ),
    },
    ...statusColumns.map((st) => ({
      name: st.key,
      title: (
        <div className="w-full flex justify-center">
          <p className="text-[10px]">{st.title}</p>
        </div>
      ),
    })),
    {
      name: "total",
      title: (
        <div className="w-full flex justify-center">
          <p className="text-[10px]">جمع کل</p>
        </div>
      ),
    },
  ];

  const data = [
    {
      row: (
        <div className="w-full flex justify-start">
          <p className="text-[10px]">1</p>
        </div>
      ),
      province: (
        <div className="w-full flex justify-start">
          <p className="text-[10px]">{provinceName}</p>
        </div>
      ),
      ...Object.fromEntries(
        statusColumns.map((st) => [
          st.key,
          (
            <div className="w-full flex justify-center">
              <p className="text-[10px]">{stats[st.key] || 0}</p>
            </div>
          ),
        ])
      ),
      total: (
        <div className="w-full flex justify-center">
          <p className="text-[10px]">{total}</p>
        </div>
      ),
    },
  ];

  const handleDownloadExcel = () => {
    console.log("BOX 9 / Requests Status Excel", {
      provinceKey,
      provinceName,
      jobType,
      requestType,
      fromDate,
      toDate,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      {/* فیلتر بالا */}
      <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-4 justify-start">
          <div className="w-[200px]">
            <MainInput2
              label="نوع کاریابی"
              listBox
              listItems={jobTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={setJobType}
            />
          </div>

          <div className="w-[200px]">
            <MainInput2
              label="نوع درخواست"
              listBox
              listItems={requestTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={setRequestType}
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
            label="دانلود خروجی اکسل"
            icon={<Analysis />}
            onClick={handleDownloadExcel}
          />
        </div>
      </div>

      {/* جدول وضعیت تقاضاها */}
      <MainTable2 data={data} columns={columns} />
    </div>
  );
};

export default Box9;
