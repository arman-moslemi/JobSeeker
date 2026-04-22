

import { useState } from "react";
import { MainTable2,MainRadioInput,MainInput2, MainButton } from "../../../components";
import Eye from "../../../assets/icons/UserIcon/Eye";
import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import Download from "../../../assets/icons/UserIcon/Download";
import Date from "../../../assets/icons/UserIcon/Date";
import Clock from "../../../assets/icons/UserIcon/Clock";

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

const InitialReview = () => {
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [docs, setDocs] = useState([
    {
      id: 1,
      fileName: "Pic.png",
      fileType: "عکس پرسنلی ۳*۴",
      status: null, 
      description: "",
      finalApproved: false,
    },
  ]);
  const [decision, setDecision] = useState("");          
  const [approveDate, setApproveDate] = useState(null);  
  const [rejectText, setRejectText] = useState("");      

  const handleRadioChange = (value) => {
    setDecision(value);   // value یکی از "approved" یا "rejected"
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
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center  ${
            doc.status === "rejected" ? "bg-[rgba(192, 0, 0, 0.46)]" : "bg-white"
          }`}
        >
          <RedCross />
        </button>
        <button
          type="button"
          onClick={() => handleChangeStatus(doc.id, "approved")}
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center  ${
            doc.status === "approved" ? "bg-lightGreen" : "bg-white"
          }`}
        >
          <GreenOk />
        </button>
      </div>
    ),
    description: (
      <div className="w-full flex justify-center">
        <textarea
          className="w-full max-w-[350px] h-[60px] border border-borderColor rounded-[8px] p-2 text-[13px] font-IRANYekanMedium focus:outline-none focus:border-mainBlue"
          placeholder="در صورت نیاز توضیحات خود را درج کنید..."
          value={doc.description}
          onChange={(e) =>
            handleChangeDescription(doc.id, e.target.value)
          }
        />
      </div>
    ),
    finalApprove: (
      <div className="w-full flex justify-center">
        <button
          type="button"
          onClick={() => handleToggleFinalApprove(doc.id)}
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center  ${
            doc.finalApproved ? "bg-lightGreen" : "bg-white"
          }`}
        >
           <GreenOk />
        </button>
      </div>
    ),
  }));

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

      <div className="border-t border-t-lightBlue py-4 mt-[50px]">
        <div className="mb-[20px]">
        <span className="font-IRANYekanBold text-[15px] text-black mt-[50px]">
            با توجه به اطلاعات ثبت شده و مدارک و مستندات نظر خود را ثبت کنید.
        </span>
        </div>
        <MainRadioInput
            radioName={"finalDecision"}
            onChange={handleRadioChange}   // ✅ این‌بار تابع
            selectedValue={decision}
            text1={"تایید"}
            text2={"عدم تایید"}
            value1={"approved"}
            value2={"rejected"}
            smallBlack={true}
          />
      </div>
       {/* اگر تایید شد → اینپوت تاریخ */}
       {decision === "approved" && (
          <div className="mt-4 max-w-[50%] flex items-end gap-2">
            <MainInput2
              label={"تاریخ  "}
              date={true}
              leftIcon={<Date />}
              value={approveDate}
              onChange={setApproveDate}
              holder={"مثلاً 1404/06/20"}
            />
               <MainInput2
              label={"ساعت  "}
            time={true}
              leftIcon={<Clock />}
              value={approveDate}
              onChange={setApproveDate}
              holder={"مثلاً 1404/06/20"}
            />
            <div>
            <MainButton label={'تایید'} bgColor="bg-mainOrange" className="mr-5"/>
            </div>
          </div>
        )}

        {/* اگر عدم تایید شد → تکست باکس توضیح */}
        {decision === "rejected" && (
          <div className="my-4 max-w-[400px] ">
            <p className="font-IRANYekanBold text-[14px] mb-2">
              علت عدم تایید
            </p>
            <textarea
              className="w-full h-[80px] mb-4 border border-borderColor rounded-[8px] p-2 text-[13px] font-IRANYekanMedium focus:outline-none focus:border-mainBlue"
              placeholder="علت عدم تایید را وارد کنید..."
              value={rejectText}
              onChange={(e) => setRejectText(e.target.value)}
            />
                      <div className="w-[200px]">
                      <MainButton label={'ثبت و ارسال'} bgColor="bg-mainOrange" className=""/>
                        </div>

          </div>
        )}
    </div>
  );
};

export default InitialReview;
