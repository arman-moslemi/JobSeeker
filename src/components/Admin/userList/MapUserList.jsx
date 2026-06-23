import React, { useEffect, useState } from "react";
import { IranMap } from "react-iran-map";
import { MainTable2, MainButton, MainInput2, MainModal } from "../../../components";
import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import { useNavigate, useLocation } from "react-router-dom";
import Block from "../../../assets/icons/UserIcon/Block";
import YellowPencil from "../../../assets/icons/UserIcon/YellowPencil";
import Trash from "../../../assets/icons/UserIcon/Trash";
// import { axiosReq } from "../../commons/axiosReq";
import UnBlock from "../../../assets/icons/UserIcon/UnBlock";
import { axiosReq } from "../../../commons/axiosReq";
import { useMemo } from "react";
import ExportExcel from "../../../components/Setad/ExcelExportModal";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
/* =========================
   لیست نام فارسی استان‌ها
========================= */
// const provinceFaNames = {
//   ardabil: "اردبیل",
//   isfahan: "اصفهان",
//   alborz: "البرز",
//   ilam: "ایلام",
//   eastAzerbaijan: "آذربایجان شرقی",
//   westAzerbaijan: "آذربایجان غربی",
//   bushehr: "بوشهر",
//   tehran: "تهران",
//   chaharmahalandBakhtiari: "چهارمحال و بختیاری",
//   southKhorasan: "خراسان جنوبی",
//   razaviKhorasan: "خراسان رضوی",
//   northKhorasan: "خراسان شمالی",
//   khuzestan: "خوزستان",
//   zanjan: "زنجان",
//   semnan: "سمنان",
//   sistanAndBaluchestan: "سیستان و بلوچستان",
//   fars: "فارس",
//   qazvin: "قزوین",
//   qom: "قم",
//   kurdistan: "کردستان",
//   kerman: "کرمان",
//   kohgiluyehAndBoyerAhmad: "کهگیلویه و بویراحمد",
//   kermanshah: "کرمانشاه",
//   golestan: "گلستان",
//   gilan: "گیلان",
//   lorestan: "لرستان",
//   mazandaran: "مازندران",
//   markazi: "مرکزی",
//   hormozgan: "هرمزگان",
//   hamadan: "همدان",
//   yazd: "یزد",
// };

/* برای رنگ‌دهی نقشه */
// const initialProvincesTotal = {
//   ardabil: 0,
//   isfahan: 0,
//   alborz: 0,
//   ilam: 0,
//   eastAzerbaijan: 0,
//   westAzerbaijan: 0,
//   bushehr: 0,
//   tehran: 0,
//   chaharmahalandBakhtiari: 0,
//   southKhorasan: 0,
//   razaviKhorasan: 0,
//   northKhorasan: 0,
//   khuzestan: 0,
//   zanjan: 0,
//   semnan: 0,
//   sistanAndBaluchestan: 0,
//   fars: 0,
//   qazvin: 0,
//   qom: 0,
//   kurdistan: 0,
//   kerman: 0,
//   kohgiluyehAndBoyerAhmad: 0,
//   kermanshah: 0,
//   golestan: 0,
//   gilan: 0,
//   lorestan: 0,
//   mazandaran: 0,
//   markazi: 0,
//   hormozgan: 0,
//   hamadan: 0,
//   yazd: 0,
// };

/* دیتای تستی برای نقشه */
// const mockStatsRows = [
//   {
//     provinceKey: "tehran",
//     foreignCount: 12,
//     internalPhysicalCount: 5,
//     internalElectronicCount: 8,
//     internalSeaCount: 2,
//     oldAgenciesCount: 3,
//   },
//   {
//     provinceKey: "isfahan",
//     foreignCount: 4,
//     internalPhysicalCount: 3,
//     internalElectronicCount: 6,
//     internalSeaCount: 1,
//     oldAgenciesCount: 1,
//   },
//   {
//     provinceKey: "mazandaran",
//     foreignCount: 2,
//     internalPhysicalCount: 4,
//     internalElectronicCount: 3,
//     internalSeaCount: 0,
//     oldAgenciesCount: 2,
//   },
// ];

/* دیتای تستی جدول کاربران ستادیِ استانی */
// const provinceRowsMock = {
//   tehran: [
//     {
//       id: 1,
//       fullName: "علیرضا جعفرزاده",
//       managerTitle: "سرپرست اداره کل تعاون، کار و رفاه اجتماعی استان",
//       status: "active",
//     },
//   ],
//   isfahan: [
//     {
//       id: 1,
//       fullName: "زهرا احمدی",
//       managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
//       status: "inactive",
//     },
//   ],
//   mazandaran: [
//     {
//       id: 1,
//       fullName: "علی شریفی",
//       managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
//       status: "pending",
//     },
//   ],
// };

/* فلت‌شده‌ی همه استان‌ها برای حالت "کاربران کل استان‌ها" */
// const allProvinceRowsMock = Object.entries(provinceRowsMock).flatMap(
//   ([provinceKey, rows]) =>
//     rows.map((row) => ({
//       ...row,
//       provinceKey,
//     }))
// );

/* دیتای تستی کاربران ستاد مرکزی */
// const setadUsersMock = [
//   {
//     id: 1,
//     fullName: "سارا محمدی",
//     username: "s.mohammadi",
//     role: "ادمین سامانه",
//     status: "active",
//   },
//   {
//     id: 2,
//     fullName: "حسین نادری",
//     username: "h.naderi",
//     role: "کارشناس پشتیبانی",
//     status: "inactive",
//   },
// ];

/* گزینه‌های فیلتر نقش (نقش = سمت) */
// const roleOptions = [
//   { id: "all", name: "همه نقش‌ها" },
//   {
//     id: "سرپرست اداره کل تعاون، کار و رفاه اجتماعی استان",
//     name: "سرپرست اداره کل",
//   },
//   {
//     id: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
//     name: "مدیر کل تعاون، کار و رفاه استان",
//   },
// ];

const MapUserList = ({ users,
  count,
  page,
  setPage,
  row,
  setRow,
  searchText,
  setSearchText,
  getUsers,
  moteghazi,
  setadUser,
  usersLoading,
}) => {
  // const [mapData, setMapData] = useState(initialProvincesTotal);
  // const [selectedProvince, setSelectedProvince] = useState(null);
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [showUnBlockModal, setShowUnBlockModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [limitLoading, setLimitLoading] = useState(false);
  const [limitError, setLimitError] = useState(null);
const [excelOpen, setExcelOpen] = useState(false);
  const handleConfirmBlock = async () => {
    if (!selectedUser?.id || limitLoading) return;

    const ok = await limitUserApi(selectedUser.id);
    if (!ok) return;

    setShowBlockModal(false);
    setSelectedUser(null);

    await getUsers();
  };
const exportUrl = useMemo(() => {
  const searchParam = encodeURIComponent(searchText || "");

  if (moteghazi) {
    return (
      "setad/AllMoteghazis" +
      "?search=" +
      searchParam +
      "&pageNumber=1" +
      "&karyabiType=0" +
      "&pageSize=100000"
    );
  }
  if (setadUser) {
    return (
      "expert/GetAdminUsersForAdmin" +
      "?search=" +
      searchParam +
      "&page=1" +
      "&roleId=2" +
      "&sematId=0" +
      "&pageSize=100000"
    );
  }

  return (
    "expert/GetAdminUsersForAdmin" +
    "?search=" +
    searchParam +
    "&page=1" +
    "&roleId=3" +
    "&sematId=1" +
    "&pageSize=100000"
  );
}, [searchText, moteghazi, setadUser]);

  const handleConfirmUnBlock = async () => {
    if (!selectedUser?.id || limitLoading) return;

    const ok = await limitUserApi(selectedUser.id);
    if (!ok) return;

    setShowUnBlockModal(false);
    setSelectedUser(null);

    await getUsers();
  };

  const limitUserApi = async (userId) => {
    setLimitLoading(true);
    setLimitError(null);

    try {
      // const res = await axiosReq("expert/LimitHeiatOstan?userId=" + userId, "put");
      const res = await axiosReq("expert/LimitHeiatOstan?userId=" + userId, "post");

      console.log("✅ LimitHeiatOstan response:", res);

      if (res === "BadRequest") {
        setLimitError("درخواست نامعتبر است");
        return false;
      }

      if (res?.data?.isSuccess === false) {
        setLimitError(res?.data?.error || "عملیات ناموفق بود");
        return false;
      }

      if (res?.status === 200 || res?.status === 201) {
        return true;
      }

      return false;

    } catch (err) {
      console.error("❌ LimitHeiatOstan error:", err);

      const errorData = err?.data || err?.response?.data || err;
      const msg = errorData?.error ||
        errorData?.message ||
        "خطا در تغییر وضعیت کاربر";

      setLimitError(String(msg));
      return false;
    } finally {
      setLimitLoading(false);
    }
  };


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
      name: "userName",
      title: (
        <div className="w-full flex justify-center">
          <p>نام کاربری</p>
        </div>
      ),
    },
    {
      name: "province",
      title: (
        <div className="w-full flex justify-center">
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

  const provinceColumns2 = [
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
        <div className="w-full flex justify-center">
          <p>استان</p>
        </div>
      ),
    },
    {
      name: "city",
      title: (
        <div className="w-full flex justify-center">
          <p>شهرستان</p>
        </div>
      ),
    },
    {
      name: "name",
      title: (
        <div className="w-full flex justify-center">
          <p>نام و نام خانوادگی</p>
        </div>
      ),
    },
    {
      name: "character",
      title: (
        <div className="w-full flex justify-center">
          <p>نوع شخصیت</p>
        </div>
      ),
    },
    {
      name: "Code",
      title: (
        <div className="w-full flex justify-center">
          <p>کد ملی / شناسه ملی</p>
        </div>
      ),
    },
   
  ];

  const provinceColumns3 = [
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
        <div className="w-full flex justify-center">
          <p>نام کاربری</p>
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

  const tableData1 = users.map((user, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{(page - 1) * row + index + 1}</p>
      </div>
    ),
    userName: (
      <div className="w-full flex justify-center">
        <p>{user?.username}</p>
      </div>
    ),
    province: (
      <div className="w-full flex justify-center">
        <p>{user?.ostanName}</p>
      </div>
    ),
    firstName: (
      <div className="w-full flex justify-center">
        <p>{user?.name}</p>
      </div>
    ),
    lastName: (
      <div className="w-full flex justify-center">
        <p>{user?.family}</p>
      </div>
    ),
 
    status: (
      <div className="w-full flex justify-center">
        {user?.active ? <GreenOk /> : <RedCross />}
      </div>
    ),
    operation: (
      <div className="w-full flex justify-center gap-2">

        <button
          className={`
              w-[30px] h-[30px] rounded-full flex justify-center items-center
              bg-lightBlue
            `}
          onClick={() => {
            setSelectedUser(user);
            if (user?.active) {
              setShowBlockModal(true);
            } else {
              setShowUnBlockModal(true);
            }
          }}
        >
          {user.active ? (

            <Block />
          ) : (

            <UnBlock />
          )}
        </button>


        <button
         
          onClick={() => {
            navigate("/admin/usersList/add", {
              state: {
                user: user,
                isSetad: setadUser ? true : false // اضافه کردن مقدار جدید
              },
            });
          }}
          className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
          <YellowPencil />
        </button>


      </div>
    ),

  }));

  const tableData2 = users.map((user, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{(page - 1) * row + index + 1}</p>
      </div>
    ),
    province: (
      <div className="w-full flex justify-center">
        <p>{user?.ostanName}</p>
      </div>
    ),
    city: (
      <div className="w-full flex justify-center">
        <p>{user?.city}</p>
      </div>
    ),
    name: (
      <div className="w-full flex justify-center">
        <p>{user?.fullName}</p>
      </div>
    ),
    character: (
      <div className="w-full flex justify-center">
        <p>{user?.noeShakhsCo === "1" ? "حقوقی" : "حقیقی"}</p>
      </div>
    ),
    Code: (
      <div className="w-full flex justify-center text-center">
        <p>{user?.noeShakhsCo === "1" ? user?.shMelli : user?.nationalCode}</p>

      </div>
    ),
    
  }));

  const tableData3 = users.map((user, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{(page - 1) * row + index + 1}</p>
      </div>
    ),
     province: (
       <div className="w-full flex justify-center">
         <p>{user?.username}</p>
       </div>
    ),
    firstName: (
      <div className="w-full flex justify-center">
        <p>{user?.name}</p>
      </div>
    ),
    lastName: (
      <div className="w-full flex justify-center">
        <p>{user?.family}</p>
      </div>
    ),

    status: (
      <div className="w-full flex justify-center">
        {user?.active ? <GreenOk /> : <RedCross />}
      </div>
    ),
    operation: (
      <div className="w-full flex justify-center gap-2">

        <button
          className={`
              w-[30px] h-[30px] rounded-full flex justify-center items-center
              bg-lightBlue
            `}
          onClick={() => {
            setSelectedUser(user);
            if (user?.active) {
              setShowBlockModal(true);
            } else {
              setShowUnBlockModal(true);
            }
          }}
        >
          {user.active ? (

            <Block />
          ) : (

            <UnBlock />
          )}
        </button>


        <button
     
          onClick={() => {
            navigate("/admin/usersList/add", {
              state: {
                user: user,
                isSetad: setadUser ? true : false // اضافه کردن مقدار جدید
              },
            });
          }}
          className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
          <YellowPencil />
        </button>


      
      </div>
    ),

  }));

 
const excelColumns =
  moteghazi
    ? provinceColumns2
    : setadUser
    ? provinceColumns3.filter(c => c.name !== "operation")
    : provinceColumns.filter(c => c.name !== "operation");

  return (
    <div className="w-full px-[23px] pt-[32px] pb-[40px]">
      <div className="w-full bg-white rounded-[15px] px-[24px] pt-[32px] pb-[40px]">
       
          <div className="w-full flex items-end justify-between mb-4 mt-2">

            <div className="w-[400px]">
              <MainInput2
                label={moteghazi ? "جستجو" : "جستجو بر اساس نام و نام خانوادگی"}
                holder={"مثلاً علیرضا جعفرزاده"}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            

            <div className=" flex items-center justify-end">
              {moteghazi ? null :
                <div className="min-w-[180px] ml-2">
                  <MainButton
                    label={"+ افزودن کاربر"}
                    onClick={() => navigate("/admin/usersList/add", { state: { isSetad: setadUser ? true : false } })}
                  />
                </div>
              }
               <div className="min-w-[180px]">
                <MainButton
  label={"دانلود خروجی اکسل"}
  icon={<Analysis />}
  onClick={() => setExcelOpen(true)}
/>

              </div>
            </div>
          </div>


         
          {moteghazi ?
            <MainTable2
              data={tableData2}
              columns={provinceColumns2}
              count={count}
              page={page}
              setPage={setPage}
              row={row}
              setRow={setRow}
              loading={usersLoading}
            />
            :
            setadUser ?
              <MainTable2
                data={tableData3}
                columns={provinceColumns3}
                count={count}
                page={page}
                setPage={setPage}
                row={row}
                setRow={setRow}
                loading={usersLoading}
              />
              :
              <MainTable2
                data={tableData1}
                columns={provinceColumns}
                count={count}
                page={page}
                setPage={setPage}
                row={row}
                setRow={setRow}
                loading={usersLoading}
              />
          }
      

      </div>
 {excelOpen && (
  <MainModal
    mid
    setShowModal={setExcelOpen}
    title="انتخاب ستون‌های خروجی اکسل"
    text={
      <ExportExcel
        apiUrl={exportUrl}
        columns={excelColumns}
        fileName={
          moteghazi
            ? "فهرست متقاضیان.xlsx"
            : setadUser
            ? "فهرست کاربران ستاد.xlsx"
            : "فهرست کاربران استانی.xlsx"
        }
        onClose={() => setExcelOpen(false)}
        mapData={(apiData) =>
          apiData.map((u, idx) => ({
            row: idx + 1,

            ...(moteghazi
              ? {
                  province: u.ostanName,
                  city: u.city,
                  name: u.fullName,
                  character:
                    u.noeShakhsCo === "1" ? "حقوقی" : "حقیقی",
                  Code:
                    u.noeShakhsCo === "1"
                      ? u.shMelli
                      : u.nationalCode,
                }
              : {}),

            ...(setadUser && !moteghazi
              ? {
                  province: u.userName,
                  firstName: u.name,
                  lastName: u.family,
                  status:
                    u.active === true || u.active === 1
                      ? "فعال"
                      : "غیرفعال",
                }
              : {}),

            ...(!moteghazi && !setadUser
              ? {
                  userName: u.userName,
                  province: u.ostanName,
                  firstName: u.name,
                  lastName: u.family,
                  status:
                    u.active === true || u.active === 1
                      ? "فعال"
                      : "غیرفعال",
                }
              : {}),
          }))
        }
      />
    }
  />
)}



      {showBlockModal && selectedUser && (
        <MainModal
          title={"غیر فعال‌سازی کاربر"}
          mid={true}
          setShowModal={setShowBlockModal}
          text={
            <div className="flex flex-col w-full">
              <div className="w-full mt-[10px]">
                <p className="font-IRANYekanBold text-[15px] text-center text-black">
                  آیا از غیر فعال‌سازی کاربر انتخاب شده اطمینان دارید؟
                </p>
              </div>
              <div className="w-full flex justify-center items-center gap-4 mt-6">
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-transparent"
                    textColor="text-black"
                    onClick={() => setShowBlockModal(false)}
                    label={"انصراف"}
                  />
                </div>
                <div className="w-[160px] h-[48px]">
                  <MainButton
                    bgColor="bg-darkRed"
                    textColor="text-white"
                    onClick={handleConfirmBlock}
                    label={limitLoading ? "در حال غیر فعال‌سازی..." : "غیر فعال‌سازی"}
                    disabled={limitLoading}
                  />
                </div>
              </div>
            </div>
          }
        />
      )}


      {showUnBlockModal && selectedUser && (
        <MainModal
          title={"فعال‌سازی کاربر"}
          mid={true}
          setShowModal={setShowUnBlockModal}
          text={
            <div className="flex flex-col w-full">
              <div className="w-full mt-[10px]">
                <p className="font-IRANYekanBold text-[15px] text-center text-black">
                  آیا از فعال‌سازی کاربر انتخاب شده اطمینان دارید؟
                </p>
              </div>
              <div className="w-full flex justify-center items-center gap-4 mt-6">
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-transparent"
                    textColor="text-black"
                    onClick={() => setShowUnBlockModal(false)}
                    label={"انصراف"}
                  />
                </div>
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-mainGreen"
                    textColor="text-white"
                    onClick={handleConfirmUnBlock}
                    label={limitLoading ? "در حال فعال‌سازی..." : "فعال‌سازی"}
                    disabled={limitLoading}
                  />
                </div>
              </div>
            </div>
          }
        />
      )}
    </div>
  );
};

export default MapUserList;
