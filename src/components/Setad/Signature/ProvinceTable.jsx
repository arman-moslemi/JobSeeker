import React, { useState } from "react";
import { MainTable2, MainModal, UploadFile, MainButton } from "../../../components";
import { provinceFaNames } from "./ProvinceSignatureList";

import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import YellowPencil from "../../../assets/icons/UserIcon/YellowPencil";
import Block from "../../../assets/icons/UserIcon/Block";
import Download from "../../../assets/icons/UserIcon/Download";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Trash from "../../../assets/icons/UserIcon/Trash";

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

const ProvinceTable = ({ provinceKey }) => {
  const rows = provinceRowsMock[provinceKey] || [];
  const faName = provinceFaNames[provinceKey] || "-";

  // --- state برای مودال امضا ---
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [modalMode, setModalMode] = useState(null); // "view" | "edit"
  const [selectedManager, setSelectedManager] = useState(null);

  // --- state برای مودال حذف امضا ---
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [managerToDelete, setManagerToDelete] = useState(null);

  const openSignatureModal = (mode, manager) => {
    setModalMode(mode);
    setSelectedManager(manager);
    setShowSignatureModal(true);
  };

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
      name: "firstName",
      title: (
        <div className="w-full flex justify-start">
          <p>نام مدیر</p>
        </div>
      ),
    },
    {
      name: "lastName",
      title: (
        <div className="w-full flex justify-start">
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
      name: "signatureStatus",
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

  const data = rows.map((item, index) => {
    let statusIcon = item.signatureStatus === "فعال" ? <GreenOk /> : <RedCross />;

    return {
      row: (
        <div className="w-full flex justify-start">
          <p>{index + 1}</p>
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
          {/* مشاهده امضا */}
          <button
            className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center"
            onClick={() => openSignatureModal("view", item)}
          >
            <Eye color={"#F6AE2D"} />
          </button>

          {/* دانلود فایل امضا */}
          <button className="w-[40px] h-[40px] rounded-full bg-lightBlue flex justify-center items-center">
            <Download />
          </button>

          {/* بلاک / غیرفعالسازی  – فعلاً فقط UI */}
          <button className="w-[40px] h-[40px] rounded-full bg-[#E5E5E5] flex justify-center items-center">
            <Block />
          </button>

          {/* ویرایش / تعریف امضا */}
          <button
            className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center"
            onClick={() => openSignatureModal("edit", item)}
          >
            <YellowPencil />
          </button>

          {/* حذف */}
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

  if (data.length === 0) {
    return (
      <div className="w-full mt-6">
        <p className="font-IRANYekanBold text-[14px] text-center text-[#777]">
          برای استان {faName} داده‌ای ثبت نشده است.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full mt-6">
      <p className="font-IRANYekanBold text-[16px] mb-3">
        لیست مدیرکل‌های استان {faName}
      </p>

      <MainTable2 data={data} columns={columns} />

      {/* مودال امضا (مشاهده / ویرایش) */}
      {showSignatureModal && (
        <MainModal
          modalButton={
            <div className="w-[180px] mx-auto">
              <MainButton
                onClick={() => setShowSignatureModal(false)}
                label={"ثبت"}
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
                  {selectedManager?.signatureUrl ? (
                    <img
                      src={selectedManager.signatureUrl}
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
                  <UploadFile small />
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
                    onClick={() => {
                      setShowDeleteModal(false);
                    }}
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
