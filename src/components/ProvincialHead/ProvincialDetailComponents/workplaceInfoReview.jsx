import { useState } from "react";
import { MainTable2, MainInput2, MainRadioInput, MainButton } from "../..";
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
    name: "approveStatus",
    title: (
      <div className="w-full flex justify-center">
        <p>تایید یا عدم تایید</p>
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

const WorkplaceInfoReview = ({ handleApprove, handleReject, data, rejectText, setRejectText }) => {
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [decision,
    setDecision] = useState("");

  const [docs, setDocs] = useState([
    {
      id: 1,
      fileName: "Pic.png",
      fileType: "اساسنامه",
      status: null,        // "approved" | "rejected"
      description: "",
      finalApproved: true, // مثل عکس تیک سبز فعال هست
    },
  ]);

  const handleRadioChange = (value) => {
    setDecision(value); // value یکی از "approved" یا "rejected"
  };

  const handleChangeStatus = (id, status) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d))
    );
  };

  const handleChangeDescription = (id, value) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, description: value } : d))
    );
  };

  const handleToggleFinalApprove = (id) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, finalApproved: !d.finalApproved } : d
      )
    );
  };

  const tableData = docs.map((doc) => ({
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
    approveStatus: (
      <div className="w-full flex justify-center gap-3">
        <button
          type="button"
          onClick={() => handleChangeStatus(doc.id, "rejected")}
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${doc.status === "rejected"
            ? "bg-[rgba(192,0,0,0.46)]"
            : "bg-white"
            }`}
        >
          <RedCross />
        </button>
        <button
          type="button"
          onClick={() => handleChangeStatus(doc.id, "approved")}
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${doc.status === "approved" ? "bg-lightGreen" : "bg-white"
            }`}
        >
          <GreenOk />
        </button>
      </div>
    ),
    description: (
      <div className="w-full flex justify-center">
        <input
          type="text"
          className="w-full max-w-[350px] h-[40px] border border-borderColor rounded-[8px] px-3 text-[13px] font-IRANYekanMedium focus:outline-none focus:border-mainBlue"
          value={doc.description}
          onChange={(e) => handleChangeDescription(doc.id, e.target.value)}
        />
      </div>
    ),
    finalApprove: (
      <div className="w-full flex justify-center">
        <button
          type="button"
          onClick={() => handleToggleFinalApprove(doc.id)}
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${doc.finalApproved ? "bg-lightGreen" : "bg-white"
            }`}
        >
          {doc.finalApproved && <GreenOk />}
        </button>
      </div>
    ),
  }));

  return (
    <div className="w-[90%] mx-auto mt-8">
      {/* این دو تا اینپوت بالای جدول */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="col-span-1">
          <MainInput2
            label={"نام کاریابی"}
            value={data?.karyabiname}
            disable={true}
          />
        </div>
        <div className="col-span-1">
          <MainInput2
            label={"آدرس کاریابی"}
            value={data?.addres}
            disable={true}
          />
        </div>
      </div>

      <div className="mb-[20px] mt-10">
        <span className="font-IRANYekanBold text-[15px] text-black mt-[50px]">
          ثبت نتیجه نهایی جلسه هیئت استانی
        </span>
      </div>
      <MainRadioInput radioName={"finalDecision"} onChange={handleRadioChange} // ✅ این‌بار تابع
        selectedValue={decision} text1={"مورد تایید است"} text2={"مورد تایید نیست"} value1={"approved"} value2={"rejected"} smallBlack={true} />
      {/* اگر تایید شد → اینپوت تاریخ */}
      {decision === "approved" && (

        <div className="w-[220px]">

          <MainButton
            onClick={handleApprove}
            label={'ثبت و ارسال برای متقاضی'}
            bgColor="bg-mainOrange"
            className="mr-[20px] mt-[10px]" />


        </div>
      )}

      {/* اگر عدم تایید شد → تکست باکس توضیح */}
      {decision === "rejected" && (
        <div className="my-4 w-[90%] mx-auto ">
          <p className="font-IRANYekanBold text-[14px] mb-2">
            علت عدم تایید
          </p>
          <textarea
            className="w-full h-[80px] mb-4 border border-borderColor rounded-[8px] p-2 text-[13px] font-IRANYekanMedium focus:outline-none focus:border-mainBlue"
            placeholder="علت عدم تایید را وارد کنید..."
            value={rejectText}
            onChange={(e) => setRejectText(e.target.value)} />
          <div className="w-[200px]">
            {rejectText ?
              <MainButton onClick={handleReject} label={'ثبت و ارسال'} bgColor="bg-mainOrange" className="" />
              : null}
          </div>

        </div>
      )}
    </div>
  );
};

export default WorkplaceInfoReview;
