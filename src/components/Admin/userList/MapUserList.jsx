import React, { useEffect, useState } from "react";
import { IranMap } from "react-iran-map";
import { MainTable2, MainButton, MainInput2 } from "../../../components";
import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import Block from "../../../assets/icons/UserIcon/Block";
import YellowPencil from "../../../assets/icons/UserIcon/YellowPencil";
import Trash from "../../../assets/icons/UserIcon/Trash";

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

/* برای رنگ‌دهی نقشه */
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

/* دیتای تستی برای نقشه */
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

/* دیتای تستی جدول کاربران ستادیِ استانی */
const provinceRowsMock = {
  tehran: [
    {
      id: 1,
      fullName: "علیرضا جعفرزاده",
      managerTitle: "سرپرست اداره کل تعاون، کار و رفاه اجتماعی استان",
      status: "active",
    },
  ],
  isfahan: [
    {
      id: 1,
      fullName: "زهرا احمدی",
      managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
      status: "inactive",
    },
  ],
  mazandaran: [
    {
      id: 1,
      fullName: "علی شریفی",
      managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
      status: "pending",
    },
  ],
};

/* فلت‌شده‌ی همه استان‌ها برای حالت "کاربران کل استان‌ها" */
const allProvinceRowsMock = Object.entries(provinceRowsMock).flatMap(
  ([provinceKey, rows]) =>
    rows.map((row) => ({
      ...row,
      provinceKey,
    }))
);

/* دیتای تستی کاربران ستاد مرکزی */
const setadUsersMock = [
  {
    id: 1,
    fullName: "سارا محمدی",
    username: "s.mohammadi",
    role: "ادمین سامانه",
    status: "active",
  },
  {
    id: 2,
    fullName: "حسین نادری",
    username: "h.naderi",
    role: "کارشناس پشتیبانی",
    status: "inactive",
  },
];

/* گزینه‌های فیلتر نقش (نقش = سمت) */
const roleOptions = [
  { id: "all", name: "همه نقش‌ها" },
  {
    id: "سرپرست اداره کل تعاون، کار و رفاه اجتماعی استان",
    name: "سرپرست اداره کل",
  },
  {
    id: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
    name: "مدیر کل تعاون، کار و رفاه استان",
  },
];

const MapUserList = () => {
  const [mapData, setMapData] = useState(initialProvincesTotal);
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // viewMode: "map" | "allProvinces" | "setad"
  const [viewMode, setViewMode] = useState("map");

  // فیلترهای جدول‌های استانی
  const [searchText, setSearchText] = useState("");
  const [selectedRole, setSelectedRole] = useState(roleOptions[0]);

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

  const handleSelectProvince = (province) => {
    if (province?.name) {
      setSelectedProvince(province.name);
    }
  };

  const faName =
    selectedProvince && provinceFaNames[selectedProvince]
      ? provinceFaNames[selectedProvince]
      : "";

  const provinceRowsSelected =
    selectedProvince && provinceRowsMock[selectedProvince]
      ? provinceRowsMock[selectedProvince].map((r) => ({
          ...r,
          provinceKey: selectedProvince,
        }))
      : [];

  // داده‌هایی که روی آن‌ها فیلتر اعمال می‌شود (یا یک استان، یا همه استان‌ها)
  const rowsForFilters =
    viewMode === "allProvinces" ? allProvinceRowsMock : provinceRowsSelected;

  const filteredRows = rowsForFilters.filter((item) => {
    if (selectedRole && selectedRole.id !== "all") {
      if (item.managerTitle !== selectedRole.id) return false;
    }

    if (searchText) {
      const s = searchText.trim().toLowerCase();
      const full = (item.fullName || "").toLowerCase();
      if (!full.includes(s)) return false;
    }

    return true;
  });

  /* ستون‌های جدول استان‌ها (و بعداً برای ستاد هم از همین استفاده می‌کنیم) */
  const provinceColumns = [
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
      name: "firstName",
      title: (
        <div className="w-full flex justify-center">
          <p>نام مدیر</p>
        </div>
      ),
    },
    {
      name: "lastName",
      title: (
        <div className="w-full flex justify-center">
          <p>نام خانوادگی مدیر</p>
        </div>
      ),
    },
    {
      name: "managerTitle",
      title: (
        <div className="w-full flex justify-center">
          <p>سمت مدیر</p>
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
      name: "operation",
      title: (
        <div className="w-full flex justify-center">
          <p>عملیات</p>
        </div>
      ),
    },
  ];

  /* دیتا برای جدول استان‌ها / همه استان‌ها */
  const provinceTableData = filteredRows.map((item, index) => {
    const parts = (item.fullName || "").trim().split(" ");
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ");
    const provinceNameFa = provinceFaNames[item.provinceKey] || "";

    let statusIcon = null;

    if (item.status === "active") {
      statusIcon = <GreenOk />;
    } else {
      statusIcon = <RedCross />;
    }

    return {
      row: (
        <div className="w-full flex justify-start">
          <p className="text-[14px] font-IRANYekanMedium">{index + 1}</p>
        </div>
      ),
      province: (
        <div className="w-full flex justify-start">
          <p className="text-[14px] font-IRANYekanMedium">{provinceNameFa}</p>
        </div>
      ),
      firstName: (
        <div className="w-full flex justify-center">
          <p className="text-[14px] font-IRANYekanMedium">{firstName}</p>
        </div>
      ),
      lastName: (
        <div className="w-full flex justify.center">
          <p className="text-[14px] font-IRANYekanMedium">{lastName}</p>
        </div>
      ),
      managerTitle: (
        <div className="w-full flex justify-center">
          <p className="text-[13px] font-IRANYekanMedium text-center">
            {item.managerTitle}
          </p>
        </div>
      ),
      status: (
        <div className="w-full flex justify-center items-center gap-2">
          <div className="w-[30px] h-[30px] rounded-full flex justify-center items-center">
            {statusIcon}
          </div>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center gap-2">
          <button className="w-[40px] h-[40px] rounded-full bg-[#E5E5E5] flex justify-center items-center">
            <Block />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center">
            <YellowPencil />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center">
            <Trash />
          </button>
        </div>
      ),
    };
  });

  /* جدول ستاد: از همان ستون‌های جدول استان‌ها استفاده می‌کند */
  const setadColumns = provinceColumns;

  const setadTableData = setadUsersMock.map((user, index) => {
    const parts = (user.fullName || "").trim().split(" ");
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ");

    let statusIcon = null;

    if (user.status === "active") {
      statusIcon = <GreenOk />;
    } else {
      statusIcon = <RedCross />;
    }

    return {
      row: (
        <div className="w-full flex justify-start">
          <p className="text-[14px] font-IRANYekanMedium">{index + 1}</p>
        </div>
      ),
      province: (
        <div className="w-full flex justify-start">
          {/* برای ستاد، یک مقدار ثابت نمایش می‌دهیم */}
          <p className="text-[14px] font-IRANYekanMedium">ستاد مرکزی</p>
        </div>
      ),
      firstName: (
        <div className="w-full flex justify-center">
          <p className="text-[14px] font-IRANYekanMedium">{firstName}</p>
        </div>
      ),
      lastName: (
        <div className="w-full flex justify-center">
          <p className="text-[14px] font-IRANYekanMedium">{lastName}</p>
        </div>
      ),
      managerTitle: (
        <div className="w-full flex justify-center">
          <p className="text-[13px] font-IRANYekanMedium text-center">
            {user.role}
          </p>
        </div>
      ),
      status: (
        <div className="w-full flex justify-center items-center gap-2">
          <div className="w-[30px] h-[30px] rounded-full flex justify-center items-center">
            {statusIcon}
          </div>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center gap-2">
          <button className="w-[40px] h-[40px] rounded-full bg-[#E5E5E5] flex justify-center items-center">
            <Block />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center">
            <YellowPencil />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center">
            <Trash />
          </button>
        </div>
      ),
    };
  });

  return (
    <div className="w-full px-[23px] pt-[32px] pb-[40px]">
      <div className="w-full bg-white rounded-[15px] px-[24px] pt-[32px] pb-[40px]">
        {/* هدر اصلی */}
        <div className="flex items-center justify-between mb-4">
          <p className="font-IRANYekanBold text-[14px]">
            استان مورد نظر خود را از روی نقشه انتخاب کنید یا کاربران ستاد / کل
            استان‌ها را مشاهده کنید.
          </p>

          {/* دکمه‌های بالای صفحه:
              در حالت allProvinces نمایش داده نمی‌شوند */}
          {viewMode !== "allProvinces" && (
            <div className="flex gap-2">
              <MainButton
                label={"نمایش کاربران ستاد"}
                onClick={() =>
                  setViewMode((prev) => (prev === "setad" ? "map" : "setad"))
                }
              />
              <MainButton
                label={"نمایش کاربران کل استان‌ها"}
                onClick={() => setViewMode("allProvinces")}
              />
            </div>
          )}
        </div>

        {/* دکمه بازگشت مخصوص حالت نمایش کل استان‌ها - بالا، سمت چپ */}
        {viewMode === "allProvinces" && (
          <div className="w-[180px] flex justify-end mr-auto mb-4">
            <p
              className="font-IRANYekanBold text-mainOrange pb-2 border-b border-dashed cursor-pointer"
              onClick={() => setViewMode("map")}
            >
              بازگشت به نقشه -&gt;
            </p>
          </div>
        )}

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
            {/* حالت نقشه + کاربران استانی */}
            {viewMode === "map" && (
              <>
                <div className="w-full flex flex-col items-center mb-6">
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

                {!selectedProvince && (
                  <p className="text-center text-[14px] font-IRANYekanMedium text-gray-600">
                    لطفاً روی یکی از استان‌ها در نقشه کلیک کنید.
                  </p>
                )}

                {selectedProvince && (
                  <>
                    {/* فیلترها و اکشن‌ها زیر نقشه */}
                    <div className="w-full flex items-end justify-between mb-4 mt-4">
                      <div className="w-full grid grid-cols-6 gap-3 items-end">
                        <div className="col-span-2">
                          <MainInput2
                            label={"جستجو بر اساس نام و نام خانوادگی"}
                            holder={"مثلاً علیرضا جعفرزاده"}
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                          />
                        </div>

                        <div className="col-span-1">
                          <MainInput2
                            label={"نقش"}
                            listBox={true}
                            listItems={roleOptions}
                            listBoxHolder={"همه نقش‌ها"}
                            onChange={(option) => setSelectedRole(option)}
                          />
                        </div>

                        <div className="col-span-3 flex items-center gap-2 ml-0 justify-end">
                          <div className="min-w-[180px]">
                            <MainButton
                              label={"+ افزودن کاربر"}
                              onClick={() => {}}
                            />
                          </div>
                          <div className="min-w-[180px]">
                            <MainButton
                              label={"دانلود اکسل"}
                              onClick={() => {}}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-[16px] font-IRANYekanBold mb-2">
                      لیست کاربران ستادی استان {faName}
                    </p>

                    {filteredRows.length === 0 ? (
                      <p className="text-[14px] font-IRANYekanMedium text-gray-600">
                        موردی با این شرایط پیدا نشد.
                      </p>
                    ) : (
                      <MainTable2
                        data={provinceTableData}
                        columns={provinceColumns}
                        showPagination={false}
                      />
                    )}
                  </>
                )}
              </>
            )}

            {/* حالت کاربران کل استان‌ها */}
            {viewMode === "allProvinces" && (
              <>
                <div className="w-full flex items-end justify-between mb-4 mt-2">
                  <div className="w-full grid grid-cols-6 gap-3 items-end">
                    <div className="col-span-2">
                      <MainInput2
                        label={"جستجو بر اساس نام و نام خانوادگی"}
                        holder={"مثلاً علیرضا جعفرزاده"}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                      />
                    </div>

                    <div className="col-span-1">
                      <MainInput2
                        label={"نقش"}
                        listBox={true}
                        listItems={roleOptions}
                        listBoxHolder={"همه نقش‌ها"}
                        onChange={(option) => setSelectedRole(option)}
                      />
                    </div>

                    <div className="col-span-3 flex items-center gap-2 ml-4 justify-end">
                      <div className="min-w-[180px]">
                        <MainButton
                          label={"+ افزودن کاربر"}
                          onClick={() => {}}
                        />
                      </div>
                      <div className="min-w-[180px]">
                        <MainButton
                          label={"دانلود اکسل"}
                          onClick={() => {}}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[16px] font-IRANYekanBold mb-2">
                  لیست کاربران ستادی همه استان‌ها
                </p>

                {filteredRows.length === 0 ? (
                  <p className="text-[14px] font-IRANYekanMedium text-gray-600">
                    موردی با این شرایط پیدا نشد.
                  </p>
                ) : (
                  <MainTable2
                    data={provinceTableData}
                    columns={provinceColumns}
                    showPagination={false}
                  />
                )}
              </>
            )}

            {/* حالت کاربران ستاد مرکزی */}
            {viewMode === "setad" && (
              <>
                <p className="text-[16px] font-IRANYekanBold mb-4">
                  لیست کاربران ستاد مرکزی
                </p>

                <MainTable2
                  data={setadTableData}
                  columns={setadColumns}
                  showPagination={false}
                />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MapUserList;
