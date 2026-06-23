import React, { useState, useCallback, useEffect } from "react";
import { MainTable2, MainModal, UploadFile, MainButton } from "../../../components";
import { provinceFaNames } from "./ProvinceSignatureList";

import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import YellowPencil from "../../../assets/icons/UserIcon/YellowPencil";
import UnBlock from "../../../assets/icons/UserIcon/UnBlock";
import Download from "../../../assets/icons/UserIcon/Download";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Trash from "../../../assets/icons/UserIcon/Trash";
import { axiosReq } from "../../../commons/axiosReq";
import { apiUrl } from "../../../commons/inFormTypes";
import Cookies from "universal-cookie";

// ✅ دیتای تستی جدول هر استان (اکسپورت شده)
export const provinceRowsMock = {
  tehran: [
    {
      id: 1,
      province: "تهران",
      firstName: "محمدرضا",
      lastName: "جعفرزاده",
      managerTitle: "سربرست اداره کل تعاون، کار و رفاه اجتماعی استان",
      signatureStatus: "فعال",
      // signatureUrl: "/some/path/sign-tehran.png"
    },
  ],
  isfahan: [
    {
      id: 1,
      province: "اصفهان",
      firstName: "زهرا",
      lastName: "احمدی",
      managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
      signatureStatus: "غیرفعال",
    },
  ],
  mazandaran: [
    {
      id: 1,
      province: "مازندران",
      firstName: "اکبر",
      lastName: "علی‌اصغری",
      managerTitle: "مدیر کل تعاون، کار و رفاه اجتماعی استان",
      signatureStatus: "فعال",
    },
  ],
};

const ProvinceTable = ({ provinceKey, provinceName }) => {
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);
  const [fileName, setFileName] = useState("");

  const [loading, setLoading] = useState(false);

  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [modalMode, setModalMode] = useState(null);
  const [selectedManager, setSelectedManager] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [managerToDelete, setManagerToDelete] = useState(null);
  const [signPreview, setSignPreview] = useState("");

  const openSignatureModal = async (manager, mode) => {

    setSelectedManager(manager);

    setModalMode(mode);

    setShowSignatureModal(true);
console.log(manager)
    if (manager?.raw?.fileName) {
      // await loadSignatureImage(manager.raw.fileName);
      setSignPreview(manager?.raw?.fileName)
      
    }
  };
  const closeModal = () => {
    setShowSignatureModal(false);
    setSignPreview("");
  };


  /* ---------------- Load Data ---------------- */

  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const url =
        "setad/GetSigns" +
        "?ostanCode=" + (provinceKey ?? "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => ({
        id: item.id,

        row: (page - 1) * row + index + 1,

        province: item.province,

        firstName: item.modirName,

        lastName: item.modirFamily,

        managerTitle: item.semat,

        isValid: item.isValid,

        city: item.city,

        raw: item
      }));

      setRows(mapped);
      setCount(total);
    } catch (err) {
      console.log("❌ GetSigns API Error:", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, [provinceKey, page, row]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* ---------------- Table Columns ---------------- */

  const columns = [
    {
      name: "row",
      title: <div className="w-full flex justify-start"><p>ردیف</p></div>,
    },
    {
      name: "province",
      title: <div className="w-full flex justify-start"><p>استان</p></div>,
    },
    {
      name: "firstName",
      title: <div className="w-full flex justify-start"><p>نام مدیر</p></div>,
    },
    {
      name: "lastName",
      title: <div className="w-full flex justify-start"><p>نام خانوادگی مدیر</p></div>,
    },
    {
      name: "managerTitle",
      title: <div className="w-full flex justify-center"><p>سمت مدیر</p></div>,
    },
    {
      name: "signatureStatus",
      title: <div className="w-full flex justify-center"><p>وضعیت</p></div>,
    },
    {
      name: "operation",
      title: <div className="w-full flex justify-center"><p>عملیات</p></div>,
    },
  ];

  const data = rows.map((item) => {
    let statusIcon = item.isValid ? <GreenOk /> : <RedCross />;



    return {
      row: (
        <div className="w-full flex justify-start">
          <p>{item.row}</p>
        </div>
      ),

      province: (
        <div className="w-full flex justify-start">
          <p>{item.province}</p>
        </div>
      ),

      firstName: (
        <div className="w-full flex justify-start">
          <p>{item.firstName}</p>
        </div>
      ),

      lastName: (
        <div className="w-full flex justify-start">
          <p>{item.lastName}</p>
        </div>
      ),

      managerTitle: (
        <div className="w-full flex justify-center text-center">
          <p>{item.managerTitle}</p>
        </div>
      ),

      signatureStatus: (
        <div className="w-full flex justify-center items-center">
          {statusIcon}
        </div>
      ),

      operation: (
        <div className="w-full flex justify-center gap-2">

          <button
            className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center"
            onClick={() => openSignatureModal(item,"view" )}
          >
            <Eye color={"#F6AE2D"} />
          </button>

          <button onClick={() => handleDownload(item )}  className="w-[40px] h-[40px] rounded-full bg-lightBlue flex justify-center items-center">
            <Download />
          </button>

          <button   onClick={() => handleValid(item )} className="w-[40px] h-[40px] rounded-full bg-[#E5E5E5] flex justify-center items-center">
            <UnBlock />
          </button>

          <button
            className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center"
            onClick={() => openSignatureModal( item,"edit")}
          >
            <YellowPencil />
          </button>

          <button
            className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center"
            onClick={() => {
              setManagerToDelete(item);
              setShowDeleteModal(true);
            }}
          >
            <Trash />
          </button>

        </div>
      ),
    };
  });

  const handleEdit = async () => {
  try {

    const res = await axiosReq(
      "setad/EditSign",
      // "put",
      "post",
      {
        code: selectedManager.raw.code,
        filename: fileName,
        id:selectedManager.raw.id
      }
    );

    if (res?.status === 200) {

      setShowSignatureModal(false);

      setFileName("");

      loadData();

    } else {

      console.log(res?.data);

    }

  } catch (err) {

    console.log(
      err?.response?.data || err.message || "EditSign Error"
    );

  }
};

  const handleDelete = async () => {
  try {

    const res = await axiosReq(
      "setad/DeleteSign",
      // "put",
      "post",
      {
        code: managerToDelete.raw.code,
                id:managerToDelete.raw.id

      }
    );

    if (res?.status === 200) {

      setShowDeleteModal(false);

      loadData();

    } else {

      console.log(res?.data);

    }

  } catch (err) {

    console.log(
      err?.response?.data || err.message || "DeleteSign Error"
    );

  }
};
  const handleValid = async (item) => {
  try {

    const res = await axiosReq(
      "setad/ValidateSign",
      // "put",
      "post",
      {
        id:item.id
      }
    );

    if (res?.status === 200) {
alert("با موفقیت به عنوان امضای اصلی انتخاب شد")
      setShowSignatureModal(false);

      setFileName("");

      loadData();

    } else {

      console.log(res?.data);

    }

  } catch (err) {

    console.log(
      err?.response?.data || err.message || "EditSign Error"
    );

  }
};
// const handleDownload = async (item) => {
//   try {
// console.log(item)
//     const res = await axiosReq(
//       "file/Download/"+item.raw.fileName,
//       "get"
//     );

//     if (res?.status === 200) {

//       setShowSignatureModal(false);

//       setFileName("");

//       loadData();

//     } else {

//       console.log(res?.data);

//     }

//   } catch (err) {

//     console.log(
//       err?.response?.data || err.message || "EditSign Error"
//     );

//   }
// };

 const handleDownload = async (item) => {
        try {
                   const cookies = new Cookies();
                      
                      // const token = localStorage.getItem('token'); // or wherever you store your token
                      const response = await fetch(`${apiUrl}file/download/${item.raw.fileName}`, {
                          method: 'GET',
                          headers: {
                               'Authorization': `Bearer ${cookies.get('token')}`, // if needed
                              'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                          }
                      });
              
                      if (!response.ok) {
                          throw new Error(`HTTP error! status: ${response.status}`);
                      }
              
                      const blob = await response.blob();
                      
                      // Get filename from Content-Disposition header
                      const contentDisposition = response.headers.get('content-disposition');
                      let filename = item.raw.fileName;
                      if (contentDisposition) {
                          const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
                          if (filenameMatch && filenameMatch[1]) {
                              filename = filenameMatch[1].replace(/['"]/g, '');
                          }
                      }
              
                      // Ensure filename has correct extension
                      // if (!filename.endsWith('.xlsx') && !filename.endsWith('.xls')) {
                      //     filename += '.xlsx';
                      // }
              
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = filename;
                      document.body.appendChild(a);
                      a.click();
                      
                      // Cleanup
                      setTimeout(() => {
                          document.body.removeChild(a);
                          window.URL.revokeObjectURL(url);
                      }, 100);
                      
                  } catch (error) {
                      console.error("Error downloading file:", error);
                  }
    };
  const loadSignatureImage = async (fileName) => {
    try {

      const res = await axiosReq(
        `file/GetBase64?fileName=${fileName}`,
        "get"
      );

      setSignPreview(res.data.base64);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-full mt-6">

      <p className="font-IRANYekanBold text-[16px] mb-3">
       لیست مدیران کل{provinceName}
      </p>

      <MainTable2
        data={data}
        columns={columns}
        count={count}
        page={page}
        setPage={setPage}
        row={row}
        setRow={setRow}
        loading={loading}
      />
      {showSignatureModal && (
        <MainModal
          modalButton={
            <div className="w-[180px] mx-auto">
              <MainButton
                onClick={() => {
                  if (modalMode === "edit"|| fileName) {
                    handleEdit();
                  } else {
                    setShowSignatureModal(false);
                  }
                }} label={"ثبت"}
                className="px-[23px] h-[48px] rounded-[5px] border-none flex justify-center items-center"
              />
            </div>
          }
          mid={true}
          setShowModal={setShowSignatureModal}
          title={
            modalMode === "view"
              ? "مشاهده نمونه امضای مدیر"
              : "تعریف / ویرایش نمونه امضای مدیر"
          }
          text={
            <div className="w-full">
              {selectedManager && (
                <p className="text-[14px] font-IRANYekanBold mb-4 text-center">
                  {selectedManager.firstName} {selectedManager.lastName} –{" "}
                  {selectedManager.province}
                </p>
              )}

              {modalMode === "view" && (
                <div className="w-full mb-4 flex justify-center">
                  {/* {selectedManager?.signatureUrl ? (
                    <img
                      src={selectedManager.signatureUrl}
                      alt="نمونه امضا" */}
                  {signPreview ? (
                    <img
                      src={signPreview}
                      alt="نمونه امضا"
                      className="max-h-[200px] max-w-full object-contain border border-borderColor rounded-md p-2 bg-[#fafafa]"
                    />
                  ) : (
                  <div className="w-[260px] h-[120px] flex items-center justify-center border border-dashed border-borderColor rounded-md bg-[#fafafa]">
                    <span className="text-[13px] font-IRANYekanMedium text-[#777]">
                      نمونه امضایی برای این مدیر ثبت نشده است.
                    </span>
                  </div>
                  )}
                </div>
              )}

              <div className="w-full">
                <p className="text-[14px] font-IRANYekanBold mb-2 text-center">
                  {modalMode === "view"
                    ? "در صورت نیاز می‌توانید امضای جدید بارگذاری کنید:"
                    : "فایل امضای مدیر را بارگذاری کنید:"}
                </p>
                <div className="flex justify-center">
                  <UploadFile small setFile={setFileName} />
                </div>
              </div>
            </div>
          }
        />
      )}

      {showDeleteModal && (
        <MainModal
          mid={true}
          setShowModal={setShowDeleteModal}
          title={"حذف نمونه امضای مدیر"}
          text={
            <div className="w-full">
              {managerToDelete && (
                <p className="text-[14px] font-IRANYekanBold mb-6 text-center">
                  آیا از حذف نمونه امضای مدیر{" "}
                  <span className="font-IRANYekanExtra">
                    {managerToDelete.firstName} {managerToDelete.lastName}
                  </span>{" "}
                  در استان {managerToDelete.province} اطمینان دارید؟
                </p>
              )}

              <div className="w-full flex justify-center gap-4">
                <div className="w-[140px]">
                  <MainButton
                    label="انصراف"
                    bgColor="bg-transparent"
                    textColor="text-black"
                    onClick={() => setShowDeleteModal(false)}
                  />
                </div>
                <div className="w-[140px]">
                  <MainButton
                    label="حذف امضا"
                    bgColor="bg-darkRed"
                    textColor="text-white"
                    // onClick={() => {
                    //   setShowDeleteModal(false);
                    // }}
                    onClick={handleDelete}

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


export default ProvinceTable;

