import { useState } from "react";
import { MainTable2, MainInput2 } from "../../../components";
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

const WorkplaceInfoReview = () => {
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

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
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${
            doc.status === "rejected"
              ? "bg-[rgba(192,0,0,0.46)]"
              : "bg-white"
          }`}
        >
          <RedCross />
        </button>
        <button
          type="button"
          onClick={() => handleChangeStatus(doc.id, "approved")}
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${
            doc.status === "approved" ? "bg-lightGreen" : "bg-white"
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
          className={`w-[30px] h-[30px] rounded-full flex justify-center items-center ${
            doc.finalApproved ? "bg-lightGreen" : "bg-white"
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
            value={"توسعه هوشمند ویزا ایرانیان"}
            disable={true}
          />
        </div>
        <div className="col-span-1">
          <MainInput2
            label={"آدرس کاریابی"}
            value={"تهران، خیابان ولیعصر، نبش خیابان دوم پلاک ۱"}
            disable={true}
          />
        </div>
      </div>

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
    </div>
  );
};

export default WorkplaceInfoReview;
