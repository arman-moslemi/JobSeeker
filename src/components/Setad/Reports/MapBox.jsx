import React, { useEffect, useState } from "react";
import { IranMap } from "react-iran-map";
import { MainButton, MainTable2, Box1, Box2, Box3, Box4, Box5, Box6, Box7, Box8, Box9, Box10 } from "../../../components";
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

/* =========================
   لیست نام فارسی استان‌ها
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
   مقدار اولیه مجموع مجوزها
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
   دیتای تستی برای مجوزها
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
   دیتای تستی جدول مدیرکل‌ها
========================= */
const provinceRowsMock = {
  tehran: [
    {
      id: 1,
      fullName: "محمد رضایی",
      managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
      signatureStatus: "بارگذاری شده",
    },
  ],
  isfahan: [
    {
      id: 1,
      fullName: "زهرا احمدی",
      managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
      signatureStatus: "در انتظار بارگذاری",
    },
  ],
  mazandaran: [
    {
      id: 1,
      fullName: "علی شریفی",
      managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
      signatureStatus: "بارگذاری نشده",
    },
  ],
};

/* =========================
   جدول همه استان‌ها
========================= */
const AllProvincesTable = ({ mapData }) => {
  const keys = Object.keys(provinceFaNames);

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
      name: "total",
      title: (
        <div className="w-full flex justify-center">
          <p>مجموع مجوزها</p>
        </div>
      ),
    },
    {
      name: "operation",
      title: (
        <div className="w-full flex justify-center">
          <p>عملیات</p>
        </div>
      ),
    },
  ];

  const data = keys.map((key, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{index + 1}</p>
      </div>
    ),
    province: (
      <div className="w-full flex justify-start">
        <p>{provinceFaNames[key]}</p>
      </div>
    ),
    total: (
      <div className="w-full flex justify-center">
        <p>{mapData[key] ?? 0}</p>
      </div>
    ),
    operation: (
      <div className="w-full flex justify-center">
        <button className="px-3 py-[4px] rounded-full bg-lightBlue text-mainBlue text-[12px] font-IRANYekanBold">
          مشاهده جزئیات استان
        </button>
      </div>
    ),
  }));

  return (
    <div className="w-full mt-6">
      <p className="font-IRANYekanBold text-[16px] mb-3">
        لیست وضعیت استان‌ها
      </p>
      <MainTable2 data={data} columns={columns} />
    </div>
  );
};

/* =========================
   گرید ۸ دکمه زیر نقشه
========================= */
const actionButtons = [
  {
    key: "licenseReceiversAgency",
    label: "گزارش دریافت‌کنندگان مجوز کاریابی",
  },
  // {
  //   key: "licenseReceiversProvincial",
  //   label: "گزارش دریافت‌کنندگان مجوز استانی",
  // },
  {
    key: "issuedByAgencyType",
    label: "مجوزهای صادره به تفکیک نوع کاریابی",
  },
  {
    key: "issuedByPersonType",
    label: "مجوزهای صادره به تفکیک نوع شخصیت",
  },
  {
    key: "specialAgenciesByField",
    label: "کاریابی‌های تخصصی به تفکیک گرایش",
  },
  {
    key: "agenciesByReferral",
    label: "کاریابی‌ها به تفکیک معرفی‌نامه",
  },
  {
    key: "internalRequest",
    label: "مجوزهای سیستمی صادره داخلی(تخصصی)",
  }, {
    key: "agenciesByGender",
    label: "کاریابی‌ها به تفکیک جنسیت",
  },
  {
    key: "requestsStatus",
    label: "وضعیت تقاضاها",
  },

  {
    key: "uniqueIdApplicants",
    label: "کاریابی‌های متقاضی اخذ شناسه یکتا  درگاه ملی",
  },
];


/* =========================
   placeholder برای هر دکمه
   (بعداً اینو با کامپوننت واقعی عوض کن)
========================= */
const SectionPlaceholder = ({ title, provinceName }) => {
  return (
    <div className="w-full mt-6 p-4 rounded-[12px] border border-[#E5E5E5] bg-[#F9FAFB]">
      <p className="font-IRANYekanBold text-[15px] mb-2">
        {title} - استان {provinceName}
      </p>
      <p className="text-[13px] text-[#555] font-IRANYekanMedium">
        اینجا می‌تونی کامپوننت مخصوص این بخش رو رندر کنی
        (مثلاً جدول یا نمودار). فقط به‌جای SectionPlaceholder
        کامپوننت خودت رو صدا بزن.
      </p>
    </div>
  );
};

/* =========================
   کامپوننت اصلی MapBox
========================= */
const MapBox = () => {
  const [mapData, setMapData] = useState(initialProvincesTotal);
  const [detailsByProvince, setDetailsByProvince] = useState({});
  const [selectedProvince, setSelectedProvince] = useState(null); // دیفالت نداره
  const [activeSection, setActiveSection] = useState(null); // کدوم دکمه فعاله
  const [viewMode, setViewMode] = useState("map"); // "map" | "all"
  const [ostanCode, setOstanCode] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const faName =
    selectedProvince && provinceFaNames[selectedProvince]
      ? provinceFaNames[selectedProvince]
      : "";
  const renderActiveSection = () => {
    if (!activeSection || !selectedProvince) return null;

    switch (activeSection) {
      // 🔹 دکمه اول: گزارش دریافت‌کنندگان مجوز کاریابی
      case "licenseReceiversAgency":
        return (
          <Box1
            provinceKey={ostanCode}
            provinceName={faName}        // مثلاً "تهران"
          />
        );
      case "licenseReceiversProvincial":
        return (
          <Box2
            provinceKey={ostanCode}
            provinceName={faName}
          />
        );
      case "issuedByAgencyType":
        return (
          <Box3
            provinceKey={ostanCode}
            provinceName={faName}
          />
        );
      case "issuedByPersonType":
        return (
          <Box4
            provinceKey={ostanCode}
            provinceName={faName}
          />
        );
      case "specialAgenciesByField":
        return <Box5 provinceKey={ostanCode}
          provinceName={faName} />;

      case "agenciesByReferral":
        return <Box6 provinceKey={ostanCode}
          provinceName={faName} />;

      case "internalRequest": // یا هر کی‌ای که برای باکس ۷ می‌خوای
        return <Box7 p provinceKey={ostanCode}
          provinceName={faName} />;
      case "agenciesByGender":
        return (
          <Box8
            provinceKey={ostanCode}
            provinceName={faName}
          />
        );

      case "requestsStatus":
        return (
          <Box9
            provinceKey={ostanCode}
            provinceName={faName}
          />
        );

      case "uniqueIdApplicants":
        return (
          <Box10
            provinceKey={ostanCode}
            provinceName={faName}
          />
        );

      // بقیه دکمه‌ها فعلاً همان placeholder باشند
      default:
        return (
          <SectionPlaceholder
            title={
              actionButtons.find((b) => b.key === activeSection)?.label || ""
            }
            provinceName={faName}
          />
        );
    }
  };

  // شبیه اتصال به بک‌اند (فعلاً دیتای تستی)
  // useEffect(() => {
  //   setLoading(true);
  //   setError("");

  //   const detailsObj = {};
  //   const totalsObj = { ...initialProvincesTotal };

  //   mockStatsRows.forEach((item) => {
  //     const key = item.provinceKey;
  //     if (!key || !totalsObj.hasOwnProperty(key)) return;

  //     const stats = {
  //       foreign: item.foreignCount || 0,
  //       internalPhysical: item.internalPhysicalCount || 0,
  //       internalElectronic: item.internalElectronicCount || 0,
  //       internalSea: item.internalSeaCount || 0,
  //       oldAgencies: item.oldAgenciesCount || 0,
  //     };

  //     detailsObj[key] = stats;

  //     const total =
  //       stats.foreign +
  //       stats.internalPhysical +
  //       stats.internalElectronic +
  //       stats.internalSea +
  //       stats.oldAgencies;

  //     totalsObj[key] = total;
  //   });

  //   setDetailsByProvince(detailsObj);
  //   setMapData(totalsObj);
  //   setLoading(false);
  // }, []);
  const provinceFaToKey = Object.fromEntries(
    Object.entries(provinceFaNames).map(([key, value]) => [value, key])
  );
  const getOstans = async () => {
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
    catch {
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

      setActiveSection(null); // با انتخاب استان جدید، دکمه قبلی ریست شود
      setViewMode("map");
    }
  };


  return (
    <div className="w-full px-[23px] pt-[32px] pb-[40px]">
      <div className="w-full bg-white rounded-[15px] px-[24px] pt-[32px] pb-[40px]">
        {/* هدر و دکمه‌ی تغییر نما */}
        <div className="flex flex-col items-center justify-between mb-4">
          <p className="font-IRANYekanBold w-full text-[18px]">
            استان مورد نظر خود را انتخاب کنید و یا برای نمایش کل استان‌ها روی
            دکمه نمایش کل استان‌ها کلیک کنید.
          </p>
          <div className="w-full flex justify-end mt-4">
            <div className="w-[270px]">
              {viewMode === "map" ? (
                <MainButton
                  label="نمایش همه استان‌ها"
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
              <div className="w-full overflow-x-auto flex flex-col items-center">
                {/* نقشه ایران */}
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

                {/* اگر استانی انتخاب شد، گرید ۸ دکمه را نشان بده */}
                {selectedProvince && (
                  <>
                    <div className="w-full max-w-[100%] mt-6">
                      <div className="grid grid-cols-3 sm:grid-cols-1 gap-3">
                        {actionButtons.map((btn) => {
                          const isActive = activeSection === btn.key;

                          return (
                            <div
                              key={btn.key}
                              onClick={() => setActiveSection(btn.key)}
                              className={`w-full rounded-[15px] shadow-mainBlueButtonShadow py-[20px] px-[12px] font-IRANYekanMedium transition-colors hover:cursor-pointer
        ${isActive
                                  ? "bg-mainBlue text-white"          // استایل دکمه‌ی فعال
                                  : "bg-white text-black hover:bg-lightBlue" // استایل دکمه‌های غیرفعال
                                }`}
                            >
                              <span>{btn.label}</span>
                            </div>
                          );
                        })}

                      </div>
                    </div>

                    {/* اینجا کامپوننت مربوط به دکمه‌ فعال نمایش داده می‌شود */}
                    {activeSection && renderActiveSection()}
                  </>
                )}

              </div>
            )}

            {viewMode === "all" && <AllProvincesTable mapData={mapData} />}
          </>
        )}
      </div>
    </div>
  );
};

export default MapBox;
