import React, { useEffect, useState } from "react";
import { IranMap } from "react-iran-map";
import { MainButton } from "../../../components";
import ProvinceTable from "./ProvinceTable";
import AllProvincesTable from "./AllProvincesTable";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

const ostanList = {
  ardabil: "2400000000",
  isfahan: "1000000000",
  alborz: "9900000000",
  ilam: "1600000000",
  eastAzerbaijan: "0300000000",
  westAzerbaijan: "0400000000",
  bushehr: "1800000000",
  tehran: "2300000000",
  chaharmahalandBakhtiari: "1400000000",
  southKhorasan: "2900000000",
  razaviKhorasan: "0900000000",
  northKhorasan: "2800000000",
  khuzestan: "0600000000",
  zanjan: "1900000000",
  semnan: "2000000000",
  sistanAndBaluchestan: "1100000000",
  fars: "0700000000",
  qazvin: "2600000000",
  qom: "2500000000",
  kurdistan: "1200000000",
  kerman: "0800000000",
  kohgiluyehAndBoyerAhmad: "1700000000",
  kermanshah: "0500000000",
  golestan: "2700000000",
  gilan: "0100000000",
  lorestan: "1500000000",
  mazandaran: "0200000000",
  markazi: "0000000000",
  hormozgan: "2200000000",
  hamadan: "1300000000",
  yazd: "2100000000",
};
// ✅ لیست استان‌ها برای نمایش فارسی
export const provinceFaNames = {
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

// ✅ مقدار اولیه برای رنگ نقشه (مجموع مجوزها)
export const initialProvincesTotal = {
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

// 🔹 دیتای تستی (بعداً می‌تونی اینجا axios بزنی)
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

const ProvinceSignatureList = () => {
  const [mapData, setMapData] = useState(initialProvincesTotal);       // مجموع مجوزها برای رنگ نقشه
  const [detailsByProvince, setDetailsByProvince] = useState({});     // جزئیات هر استان
  const [selectedProvince, setSelectedProvince] = useState("tehran"); // استان انتخاب‌شده
  const [viewMode, setViewMode] = useState("map");                    // "map" | "all"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ostanCode, setOstanCode] = useState("");

  // گرفتن دیتا (فعلاً تستی)
  useEffect(() => {
    setLoading(true);
    setError("");

    // 🔹 اینجا بعداً بجای mockStatsRows می‌تونی:
    // const res = await axios.get("/api/licenses/by-province");
    // const rows = res.data;
    const rows = mockStatsRows;

    const detailsObj = {};
    const totalsObj = { ...initialProvincesTotal };

    rows.forEach((item) => {
      const key = item.provinceKey;
      if (!key || !totalsObj.hasOwnProperty(key)) return;

      const stats = {
        foreign: item.foreignCount || 0,
        internalPhysical: item.internalPhysicalCount || 0,
        internalElectronic: item.internalElectronicCount || 0,
        internalSea: item.internalSeaCount || 0,
        oldAgencies: item.oldAgenciesCount || 0,
      };

      detailsObj[key] = stats;

      const total =
        stats.foreign +
        stats.internalPhysical +
        stats.internalElectronic +
        stats.internalSea +
        stats.oldAgencies;

      totalsObj[key] = total;
    });

    setDetailsByProvince(detailsObj);
    setMapData(totalsObj);
    setLoading(false);
  }, []);

  const provinceFaToKey = Object.fromEntries(
  Object.entries(provinceFaNames).map(([key, value]) => [value, key])
);
  const getOstans = async() => {
     setLoading(true);
    setError("");

    const res = await axiosReq("setad/GetKaryabiMapRequestReport", "get");

try {
  

      const rows = res?.data?.data || res?.data || [];
console.log(res)
      const totalsObj = { ...initialProvincesTotal };

      rows.forEach((item) => {
        const faName = item.provinceName?.trim();
        const total = item.total || 0;

        const key = provinceFaToKey[faName];
        if (!key || !totalsObj.hasOwnProperty(key)) return;

        totalsObj[key] = total;
      });

      setMapData(totalsObj);
      setLoading(false);
}
    catch{
      setError("خطا در دریافت اطلاعات");
      setLoading(false);
    };
  
  }

  useEffect(() => {
   getOstans()
}, []);
  // کلیک روی استان در نقشه
  const handleSelectProvince = (province) => {
    if (province?.name) {
      setSelectedProvince(province.name);
            setOstanCode(ostanList[province?.name])

      // setActiveSection(null); // با انتخاب استان جدید، دکمه قبلی ریست شود
      setViewMode("map");
    }
  };
  // IranMap آبجکت اینطوری می‌فرسته: { faName: "...", name: "tehran" }
  // const handleSelectProvince = (province) => {
  //   if (province?.name) {
  //     setSelectedProvince(province.name);
  //     setViewMode("map");
  //   }
  // };

  const faName =
    selectedProvince && provinceFaNames[selectedProvince]
      ? provinceFaNames[selectedProvince]
      : "";

  const selectedStats =
    (selectedProvince && detailsByProvince[selectedProvince]) || {
      foreign: 0,
      internalPhysical: 0,
      internalElectronic: 0,
      internalSea: 0,
      oldAgencies: 0,
    };

  const total = mapData[selectedProvince] ?? 0;

  return (
    <>
      {/* هدر و دکمه نمایش همه استان‌ها / بازگشت به نقشه */}
      <div className="flex flex-col items-center justify-between mb-4">
        <p className="font-IRANYekanBold w-full text-[18px]">
          استان مورد نظر خود را انتخاب کنید و یا برای نمایش کل استان ها روی دکمه نمایش کل کلیک کنید.
        </p>
        <div className="w-full flex justify-end mt-4">
          <div className="w-[240px]">
            {viewMode === "map" ? (
              <MainButton
                label="نمایش کل استان‌ها"
                icon={<Analysis />}
                onClick={() => setViewMode("all")}
              />
            ) : (
              <MainButton
                label="بازگشت به نقشه"
                onClick={() => setViewMode("map")}
              />
            )}
          </div>
        </div>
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
          {viewMode === "map" && (
            <div className="w-full overflow-x-auto flex flex-col items-center relative">
              {/* نقشه ایران */}
              <IranMap
                data={mapData}
                width={650}
                colorRange="51, 101, 138"
                tooltipTitle="مجموع مجوزها: "
                deactiveProvinceColor="#E5E7EB"
                selectedProvinceColor="#F6AE2D"
                defaultSelectedProvince="tehran"
                textColor="#000"
                selectProvinceHandler={handleSelectProvince}
              />



              {/* جدول مربوط به استان انتخاب‌شده */}
              {selectedProvince && (
                <ProvinceTable provinceKey={ostanCode} />
              )}
            </div>
          )}

          {viewMode === "all" && <AllProvincesTable mapData={mapData} />}
        </>
      )}
    </>
  );
};

export default ProvinceSignatureList;

