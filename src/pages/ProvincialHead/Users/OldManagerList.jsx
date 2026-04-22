import { useMemo, useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../../components";

const OldManagerList = () => {
  // ✅ دیتای دستی دقیقاً مثل عکس
  const [managers] = useState([
    {
      id: 1,
      ostan: "تهران",
      name: "بهزاد",
      family: "سام دلبری",
      sematModir: "مدیرکل تعاون، کار و رفاه اجتماعی استان",
      isActive: true,
    },
  ]);

  // ✅ برای دراپ‌داون پایین صفحه
  const managerOptions = useMemo(
    () =>
      managers.map((m) => ({
        id: m.id,
        name: `${m.name} ${m.family} ${m.sematModir}`,
      })),
    [managers]
  );

  const [selectedManager, setSelectedManager] = useState(managerOptions[0] || null);

  // ✅ ستون‌های جدول طبق تصویر
  const tableColumns = useMemo(
    () => [
      { name: "row", title: <div className="w-full flex justify-center"><p>نام ردیف</p></div> },
      { name: "ostan", title: <div className="w-full flex justify-center"><p>استان</p></div> },
      { name: "name", title: <div className="w-full flex justify-center"><p>نام مدیر</p></div> },
      { name: "family", title: <div className="w-full flex justify-center"><p>نام خانوادگی مدیر</p></div> },
      { name: "sematModir", title: <div className="w-full flex justify-center"><p>سمت مدیر</p></div> },
      { name: "active", title: <div className="w-full flex justify-center"><p>فعال</p></div> },
      { name: "viewSign", title: <div className="w-full flex justify-center"><p>نمایش امضاء</p></div> },
    ],
    []
  );

  // ✅ داده‌های جدول طبق تصویر
  const tableData = useMemo(
    () =>
      managers.map((m, index) => ({
        row: (
          <div className="w-full flex justify-center">
            <p>{index + 1}</p>
          </div>
        ),
        ostan: (
          <div className="w-full flex justify-center">
            <p>{m.ostan}</p>
          </div>
        ),
        name: (
          <div className="w-full flex justify-center">
            <p>{m.name}</p>
          </div>
        ),
        family: (
          <div className="w-full flex justify-center">
            <p>{m.family}</p>
          </div>
        ),
        sematModir: (
          <div className="w-full flex justify-center text-center">
            <p>{m.sematModir}</p>
          </div>
        ),
        active: (
          <div className="w-full flex justify-center">
            <input
              type="checkbox"
              checked={m.isActive}
              readOnly
              className="w-5 h-5 accent-blue-600"
            />
          </div>
        ),
        viewSign: (
          <div className="w-full flex justify-center">
            <button
              type="button"
              className="w-[34px] h-[34px] rounded-full flex items-center justify-center bg-[#EEF4FF] hover:opacity-80"
              onClick={() => console.log("🔍 نمایش امضاء برای:", m)}
              title="نمایش امضاء"
            >
              🔍
            </button>
          </div>
        ),
      })),
    [managers]
  );

  const handlePickSignature = () => {
    console.log("✅ انتخاب امضاء برای:", selectedManager);
  };

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[30px] pb-[70px]">
        {/* ====== بالا: جدول مدیرکل‌های قبلی ====== */}
        <div className="w-full flex justify-start">
          <h2 className="text-[20px]  font-IRANYekanExtra text-black">
            اطلاعات مدیر کل های قبلی
          </h2>
        </div>

        <div className="w-full mt-6" dir="rtl">
          <MainTable2 data={tableData} columns={tableColumns} />
        </div>

        {/* ====== پایین: انتخاب امضاء ====== */}
        <div className="w-full mt-16">
          <div className="w-full flex justify-start">
            <h2 className="text-[20px] font-IRANYekanExtra text-black">
              انتخاب امضا مدیر کل برای درج در مجوز ها
            </h2>
          </div>

          <div className="w-full mt-6 flex items-center justify-between gap-4 flex-wrap">
        
            {/* دراپ‌داون وسط */}
            <div className="flex-1 min-w-[320px]">
              <MainInput2
                listBox
                listItems={managerOptions}
                listBoxHolder="انتخاب کنید"
                value={selectedManager}
                onChange={(item) => setSelectedManager(item)}
              />
            </div>
    {/* دکمه سمت چپ */}
    <div className="w-[150px] mt-2">
              <MainButton label="انتخاب امضاء" onClick={handlePickSignature} />
            </div>

      
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default OldManagerList;
