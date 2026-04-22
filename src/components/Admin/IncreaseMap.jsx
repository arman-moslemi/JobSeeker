// src/pages/.../MapDaysPerProvince.jsx
import React, { useEffect, useState } from "react";
import { IranMap } from "react-iran-map";
import {MainButton,MainInput2} from "../../components"

/* =========================
   نام فارسی استان‌ها
========================= */
const provinceFaNames = {
  ardabil: "اردبیل",
  isfahan: "اصفهان",
  alborz: "البرز",
  ilam: "ایلام",
  eastAzerbaijan: "آذربایجان شرقی",
  westAzerbaijan: "آذربایجان غربی",
  bushehr: "بوشهر",
  tehran: "تهران",
  chaharmahalandBakhtiari: "چهارمحال و بختیاری",
  southKhorasan: "خراسان جنوبی",
  razaviKhorasan: "خراسان رضوی",
  northKhorasan: "خراسان شمالی",
  khuzestan: "خوزستان",
  zanjan: "زنجان",
  semnan: "سمنان",
  sistanAndBaluchestan: "سیستان و بلوچستان",
  fars: "فارس",
  qazvin: "قزوین",
  qom: "قم",
  kurdistan: "کردستان",
  kerman: "کرمان",
  kohgiluyehAndBoyerAhmad: "کهگیلویه و بویراحمد",
  kermanshah: "کرمانشاه",
  golestan: "گلستان",
  gilan: "گیلان",
  lorestan: "لرستان",
  mazandaran: "مازندران",
  markazi: "مرکزی",
  hormozgan: "هرمزگان",
  hamadan: "همدان",
  yazd: "یزد",
};

/* =========================
   داده‌ی اولیه برای رنگ نقشه
========================= */
const initialProvincesTotal = {
  ardabil: 0,
  isfahan: 0,
  alborz: 0,
  ilam: 0,
  eastAzerbaijan: 0,
  westAzerbaijan: 0,
  bushehr: 0,
  tehran: 0,
  chaharmahalandBakhtiari: 0,
  southKhorasan: 0,
  razaviKhorasan: 0,
  northKhorasan: 0,
  khuzestan: 0,
  zanjan: 0,
  semnan: 0,
  sistanAndBaluchestan: 0,
  fars: 0,
  qazvin: 0,
  qom: 0,
  kurdistan: 0,
  kerman: 0,
  kohgiluyehAndBoyerAhmad: 0,
  kermanshah: 0,
  golestan: 0,
  gilan: 0,
  lorestan: 0,
  mazandaran: 0,
  markazi: 0,
  hormozgan: 0,
  hamadan: 0,
  yazd: 0,
};

/* =========================
   دیتای تستی فقط برای رنگ شدت استان‌ها
========================= */
const mockStatsRows = [
  {
    provinceKey: "tehran",
    foreignCount: 12,
    internalPhysicalCount: 5,
    internalElectronicCount: 8,
    internalSeaCount: 2,
    oldAgenciesCount: 3,
  },
  {
    provinceKey: "isfahan",
    foreignCount: 4,
    internalPhysicalCount: 3,
    internalElectronicCount: 6,
    internalSeaCount: 1,
    oldAgenciesCount: 1,
  },
  {
    provinceKey: "mazandaran",
    foreignCount: 2,
    internalPhysicalCount: 4,
    internalElectronicCount: 3,
    internalSeaCount: 0,
    oldAgenciesCount: 2,
  },
];

/* =========================
   گزینه‌های سلکت تعداد روز
========================= */
const dayOptions = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  name: `${index + 1} روز`,
}));

const IncreaseMap = () => {
  const [mapData, setMapData] = useState(initialProvincesTotal);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // "map" | "allProvinces"
  const [viewMode, setViewMode] = useState("map");

  // برای حالت نقشه
  const [selectedProvince, setSelectedProvince] = useState(null); // key
  const [selectedDayForProvince, setSelectedDayForProvince] = useState(null);

  // برای حالت اعمال روی همه استان‌ها
  const [selectedDayForAll, setSelectedDayForAll] = useState(null);

  /* محاسبه‌ی رنگ نقشه مثل قبل */
  useEffect(() => {
    setLoading(true);
    setError("");

    const totalsObj = { ...initialProvincesTotal };

    mockStatsRows.forEach((item) => {
      const key = item.provinceKey;
      if (!key || !totalsObj.hasOwnProperty(key)) return;

      const total =
        (item.foreignCount || 0) +
        (item.internalPhysicalCount || 0) +
        (item.internalElectronicCount || 0) +
        (item.internalSeaCount || 0) +
        (item.oldAgenciesCount || 0);

      totalsObj[key] = total;
    });

    setMapData(totalsObj);
    setLoading(false);
  }, []);

  /* انتخاب استان از روی نقشه */
  const handleSelectProvince = (province) => {
    if (province?.name) {
      setSelectedProvince(province.name);
      setSelectedDayForProvince(null); // ریست سلکت روز
    }
  };

  const faName =
    selectedProvince && provinceFaNames[selectedProvince]
      ? provinceFaNames[selectedProvince]
      : "";

  /* اکشن ثبت برای یک استان */
  const handleSubmitProvince = () => {
    if (!selectedProvince) {
      alert("لطفاً ابتدا یک استان را از روی نقشه انتخاب کنید.");
      return;
    }
    if (!selectedDayForProvince) {
      alert("لطفاً تعداد روز را انتخاب کنید.");
      return;
    }

    console.log(
      "ثبت برای استان:",
      selectedProvince,
      "روز:",
      selectedDayForProvince.id
    );
    // اینجا بعداً درخواست به بک‌اند می‌زنی
  };

  /* اکشن اعمال روی همه استان‌ها */
  const handleSubmitAll = () => {
    if (!selectedDayForAll) {
      alert("لطفاً تعداد روز را انتخاب کنید.");
      return;
    }

    console.log("اعمال روی همه استان‌ها، روز:", selectedDayForAll.id);
    // اینجا هم بعداً درخواست بک‌اند
  };

  return (
    <div className="w-full px-[23px] pt-[32px] pb-[40px]">
      <div className="w-full bg-white rounded-[15px] px-[24px] pt-[32px] pb-[40px]">
        {/* هدر بالا */}
        <div className="flex items-center justify-between mb-6">
            {/* سمت راست: متن راهنما */}
            {viewMode === "map" ? (
            <p className="font-IRANYekanBold text-[16px]">
              استان مورد نظر خود را انتخاب کنید
            </p>
          ) : (
            <p className="font-IRANYekanBold text-[16px]">
              تعداد روز مورد نظر را برای اعمال روی همه استان‌ها انتخاب کنید
            </p>
          )}
          {viewMode === "map" ? (
            <div className="w-[190px]">
              <MainButton
                label={"نمایش کل استان‌ها"}
                onClick={() => setViewMode("allProvinces")}
              />
            </div>
          ) : (
            <div className="w-[190px] flex justify-start">
              <button
                type="button"
                className="text-[14px] font-IRANYekanBold text-mainOrange pb-[2px] border-b border-dashed border-mainOrange"
                onClick={() => setViewMode("map")}
              >
                 بازگشت به نقشه ← 
              </button>
            </div>
          )}

      
        </div>

        {loading && (
          <p className="text-center mt-6 font-IRANYekanMedium">
            در حال بارگذاری اطلاعات نقشه...
          </p>
        )}

        {error && !loading && (
          <p className="text-center mt-4 text-[#f70d1a] text-[14px] font-IRANYekanBold">
            {error}
          </p>
        )}

        {!loading && (
          <>
            {/* حالت نقشه (انتخاب برای یک استان) */}
            {viewMode === "map" && (
              <>
                {/* نقشه */}
                <div className="w-full flex flex-col items-center">
                  <IranMap
                    data={mapData}
                    width={650}
                    colorRange="51, 101, 138"
                    tooltipTitle="مجموع مجوزها: "
                    deactiveProvinceColor="#E5E7EB"
                    selectedProvinceColor="#F6AE2D"
                    textColor="#000"
                    selectProvinceHandler={handleSelectProvince}
                  />
                </div>

                {/* اگر هنوز استانی انتخاب نشده */}
                {!selectedProvince && (
                  <p className="text-center text-[14px] font-IRANYekanMedium text-gray-600 mt-6">
                    لطفاً روی یکی از استان‌ها در نقشه کلیک کنید.
                  </p>
                )}

                {/* اگر استان انتخاب شده؛ سلکت + دکمه سمت راست پایین */}
                {selectedProvince && (
                  <div className="mt-10 flex items-end justify-start gap-4">
                    <div className="flex flex-col items-start">
                      <p className="text-[14px] font-IRANYekanMedium mb-2">
                        تعداد روز را برای استان{" "}
                        <span className="font-IRANYekanBold">{faName}</span>{" "}
                        انتخاب کنید:
                      </p>
                      <div className="flex items-end gap-3">
                        <div className="w-[210px]">
                          <MainInput2
                            label={""}
                            listBox={true}
                            listItems={dayOptions}
                            listBoxHolder={"انتخاب کنید"}
                            onChange={(option) =>
                              setSelectedDayForProvince(option)
                            }
                          />
                        </div>
                        <div className="w-[180px]">
                          <MainButton
                            label={"ثبت نهایی"}
                            onClick={handleSubmitProvince}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* حالت اعمال روی همه استان‌ها */}
            {viewMode === "allProvinces" && (
              <div className="mt-8 flex flex-col items-end">
                <div className="flex flex-col items-start ml-auto">
                  <p className="text-[14px] font-IRANYekanMedium mb-2">
                    تعداد روز را برای اعمال روی{" "}
                    <span className="font-IRANYekanBold">همه استان‌ها</span>{" "}
                    انتخاب کنید:
                  </p>
                  <div className="flex items-end gap-3">
                    <div className="w-[210px]">
                      <MainInput2
                        label={""}
                        listBox={true}
                        listItems={dayOptions}
                        listBoxHolder={"انتخاب کنید"}
                        onChange={(option) => setSelectedDayForAll(option)}
                      />
                    </div>
                    <div className="w-[250px]">
                      <MainButton
                        label={"اعمال برای همه استان‌ها"}
                        onClick={handleSubmitAll}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default IncreaseMap;
