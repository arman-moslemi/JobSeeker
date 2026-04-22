// CentralDocumentsCheck.jsx
import { useState } from "react";
import {
  MainTable2,
  MainModal,
  MainInput2,
  MainButton,
} from "../../../components";
import Eye from "../../../assets/icons/UserIcon/Eye";
import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import Download from "../../../assets/icons/UserIcon/Download";
const docsTableColumns = [
  {
    name: "fileName",
    title: (
      <div className="w-full flex justify-start">
        <p>نام فایل</p>
      </div>
    ),
  },
  {
    name: "fileType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع فایل</p>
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
  {
    name: "description",
    title: (
      <div className="w-full flex justify-center">
        <p>توضیحات</p>
      </div>
    ),
  },
  {
    name: "finalApprove",
    title: (
      <div className="w-full flex justify-center">
        <p>تایید نهایی</p>
      </div>
    ),
  },
];

const CentralDocumentsCheck = ({ onFinalApproveChange, onMeetingConfirm }) => {
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [docs, setDocs] = useState([
    {
      id: 1,
      fileName: "Pic.png",
      fileType: "قبض مالیاتی",
      description: "",
      decision: null, // "approved" | "rejected" | null
      rejectReason: "",
    },
  ]);

 
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [activeDocId, setActiveDocId] = useState(null);
  const [rejectText, setRejectText] = useState("");


  const [showMeetingForm, setShowMeetingForm] = useState(false);
  const [meetingDate, setMeetingDate] = useState(null);
  const [meetingTime, setMeetingTime] = useState("");

  const handleChangeDescription = (id, value) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, description: value } : d))
    );
  };


  const handleApprove = (id) => {
    setDocs((prev) => {
      const updated = prev.map((d) =>
        d.id === id
          ? {
              ...d,
              decision: d.decision === "approved" ? null : "approved", // دوباره کلیک → خنثی
              // اگر از approved خارج شد، علت رد را دست نمی‌زنیم
            }
          : d
      );

      const hasAnyApproved = updated.some((d) => d.decision === "approved");

      if (typeof onFinalApproveChange === "function") {
        onFinalApproveChange(hasAnyApproved);
      }

      // اگر حداقل یکی تایید شده باشد، فرم جلسه را نشان بده
      setShowMeetingForm(hasAnyApproved);

      return updated;
    });
  };

  // ✅ باز کردن مودال رد
  const openRejectModal = (doc) => {
    setActiveDocId(doc.id);
    setRejectText(doc.rejectReason || "");
    setShowRejectModal(true);
  };

  // ✅ ثبت علت رد در مودال
  const handleSubmitReject = () => {
    if (!activeDocId) return;

    setDocs((prev) => {
      const updated = prev.map((d) =>
        d.id === activeDocId
          ? {
              ...d,
              decision: "rejected",
              rejectReason: rejectText,
            }
          : d
      );

      const hasAnyApproved = updated.some((d) => d.decision === "approved");

      if (typeof onFinalApproveChange === "function") {
        // چون رد شده، اگر دیگه مورد تایید نمانده باشه → false
        onFinalApproveChange(hasAnyApproved);
      }

      // اگر دیگر هیچ‌کدام تایید نباشند، فرم جلسه هم مخفی شود
      setShowMeetingForm(hasAnyApproved);

      return updated;
    });

    setShowRejectModal(false);
    setActiveDocId(null);
    setRejectText("");
  };

  // ✅ کلیک روی دکمه "تایید تاریخ و ساعت جلسه"
  const handleConfirmMeeting = () => {
    if (typeof onMeetingConfirm === "function") {
      onMeetingConfirm({
        date: meetingDate,
        time: meetingTime,
      });
    }
    // اگر دوست داشته باشی می‌تونی بعد از تایید فرم جلسه رو ببندی:
    // setShowMeetingForm(false);
  };

  const tableData = docs.map((doc) => {
    const isApproved = doc.decision === "approved";
    const isRejected = doc.decision === "rejected";

    return {
      fileName: (
        <div className="w-full flex justify-start">
          <p className="text-[14px] font-IRANYekanMedium">{doc.fileName}</p>
        </div>
      ),
      fileType: (
        <div className="w-full flex justify-center">
          <p className="text-[14px] font-IRANYekanMedium">{doc.fileType}</p>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center gap-2">
          <button
            type="button"
            className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center"
          >
            <Eye stroke="#ffb921" />
          </button>
          <button
            type="button"
            className="w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center"
          >
            <Download />
          </button>
        </div>
      ),
      description: (
        <div className="w-full flex justify-center">
          <input
            type="text"
            className="w-full max-w-[350px] h-[40px] border border-borderColor rounded-[8px] px-3 text-[13px] font-IRANYekanMedium focus:outline-none focus:border-mainBlue"
            placeholder=""
            value={doc.description}
            onChange={(e) => handleChangeDescription(doc.id, e.target.value)}
          />
        </div>
      ),
      finalApprove: (
        <div className="w-full flex justify-center gap-3">
          {/* دکمه رد */}
          <button
            type="button"
            onClick={() => openRejectModal(doc)}
            className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${
              isRejected ? "bg-[rgba(192,0,0,0.4)]" : "bg-white"
            }`}
          >
            <RedCross />
          </button>

          {/* دکمه تایید */}
          <button
            type="button"
            onClick={() => handleApprove(doc.id)}
            className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${
              isApproved ? "bg-lightGreen" : "bg-white"
            }`}
          >
            <GreenOk />
          </button>
        </div>
      ),
    };
  });

  return (
    <div className="w-[90%] mx-auto mt-8">
      <p className="text-[16px] font-IRANYekanExtra mb-3 px-1">
        بررسی مدارک و مستندات بارگذاری شده
      </p>

      <MainTable2
        data={tableData}
        columns={docsTableColumns}
        count={docs.length}
        page={page}
        setPage={setPage}
        row={row}
        setRow={setRow}
        showPagination={false}
      />

      {/* فرم تعیین تاریخ و ساعت جلسه (بعد از تایید) */}
      {showMeetingForm && (
        <div className="w-full max-w-[700px] mt-6 flex flex-wrap items-end justify-start gap-4 px-1">
          <div className="w-[220px]">
            <MainInput2
              label="تاریخ جلسه هیئت"
              date
              value={meetingDate}
              onChange={setMeetingDate}
              holder="مثلاً 1404/06/20"
            />
          </div>

          <div className="w-[200px]">
          <MainInput2
  label="ساعت جلسه"
  time
  value={meetingTime}
  onChange={setMeetingTime}
/>
          </div>

          <div className="w-[230px]">
            <MainButton
                bgColor="bg-mainOrange"
              label="تایید تاریخ و ساعت جلسه"
              onClick={handleConfirmMeeting}
            />
          </div>
        </div>
      )}

      {/* مودال علت رد درخواست */}
      {showRejectModal && (
        <MainModal
          mid
          setShowModal={setShowRejectModal}
          title="ثبت علت رد درخواست"
          text={
            <div className="w-full">
              <p className="text-[14px] font-IRANYekanMedium mb-3">
                لطفاً علت رد درخواست را وارد کنید:
              </p>
              <MainInput2
                longText
                value={rejectText}
                onChange={setRejectText}
                holder="علت رد درخواست..."
              />
            </div>
          }
          modalButton={
            <div className="w-full flex justify-center gap-3 mt-4">
              <div className="w-[120px]">
                <MainButton
                  label="انصراف"
                  bgColor="bg-[#E5E5E5]"
                  textColor="text-black"
                  onClick={() => {
                    setShowRejectModal(false);
                    setActiveDocId(null);
                    setRejectText("");
                  }}
                />
              </div>
              <div className="w-[120px]">
                <MainButton label="ثبت" onClick={handleSubmitReject} />
              </div>
            </div>
          }
        />
      )}
    </div>
  );
};

export default CentralDocumentsCheck;
