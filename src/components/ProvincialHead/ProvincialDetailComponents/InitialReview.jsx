

import { useState } from "react";
import { MainTable2, MainRadioInput, MainInput2, MainButton, MainModal, UploadFile } from "../../../components";
import Eye from "../../../assets/icons/UserIcon/Eye";
import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import Download from "../../../assets/icons/UserIcon/Download";
import Date from "../../../assets/icons/UserIcon/Date";
import Clock from "../../../assets/icons/UserIcon/Clock";
import { axiosReq } from "../../../commons/axiosReq";
import Cookies from "universal-cookie";
import { apiUrl } from "../../../commons/inFormTypes";

// const docsTableColumns = [
//   {
//     name: "fileName",
//     title: (
//       <div className="w-full flex justify-start">
//         <p>نام فایل</p>
//       </div>
//     ),
//   },
//   {
//     name: "fileType",
//     title: (
//       <div className="w-full flex justify-center">
//         <p>نوع فایل</p>
//       </div>
//     ),
//   },
//   {
//     name: "operation",
//     title: (
//       <div className="w-full flex justify-center">
//         <p>عملیات</p>
//       </div>
//     ),
//   },
//   {
//     name: "approveStatus",
//     title: (
//       <div className="w-full flex justify-center">
//         <p>تایید یا عدم تایید</p>
//       </div>
//     ),
//   },
//   {
//     name: "description",
//     title: (
//       <div className="w-full flex justify-center">
//         <p>توضیحات</p>
//       </div>
//     ),
//   },
//   {
//     name: "finalApprove",
//     title: (
//       <div className="w-full flex justify-center">
//         <p>تایید نهایی</p>
//       </div>
//     ),
//   },
// ];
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
  }
];

const InitialReview = ({ level, handleApprove, handleReject, data, approveDate, setApproveDate, approveTime, setApproveTime, rejectText, setRejectText, files, setFiles }) => {
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [signPreview, setSignPreview] = useState("");
  const [showPicModal, setShowPicModal] = useState(false);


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



  const download = async (item) => {
    try {
      const cookies = new Cookies();

      // const token = localStorage.getItem('token'); // or wherever you store your token
      const response = await fetch(`${apiUrl}file/download/${encodeURIComponent(item)}`, {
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
      let filename = item;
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

  const tableData = data?.existingUploaded?.map((item) => ({
    fileName: <p className="text-[14px] font-IRANYekanMedium">{item.fileName}</p>,
    fileType: <p className="text-[14px] font-IRANYekanMedium">{item.fileShowName}</p>,
    operation: <div className='flex justify-end items-center pl-[46px]'>
      <button onClick={() => download(item.fileName)} className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button>
      <button onClick={() => { loadSignatureImage(item.fileName); setShowPicModal(true); }} className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center ml-[6px]'><Eye color={'#F6AE2D'} /></button>
    </div>,
  })) || [];
  const tableData2 = data?.existingUploaded
    ?.filter((item) => item.type === 25)
    ?.map((item) => ({
      fileName: <p className="text-[14px] font-IRANYekanMedium">{item.fileName}</p>,
      fileType: <p className="text-[14px] font-IRANYekanMedium">{item.fileShowName}</p>,
      operation: <div className='flex justify-end items-center pl-[46px]'>
        <button onClick={() => download(item.fileName)} className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button>
        <button onClick={() => { loadSignatureImage(item.fileName); setShowPicModal(true); }} className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center ml-[6px]'><Eye color={'#F6AE2D'} /></button>
      </div>,
    })) || [];
  const tableData3 = data?.existingUploaded
    ?.filter((item) => item.type === 17)
    ?.map((item) => ({
      fileName: <p className="text-[14px] font-IRANYekanMedium">{item.fileName}</p>,
      fileType: <p className="text-[14px] font-IRANYekanMedium">{item.fileShowName}</p>,
      operation: <div className='flex justify-end items-center pl-[46px]'>
        <button onClick={() => download(item.fileName)} className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button>
        <button onClick={() => { loadSignatureImage(item.fileName); setShowPicModal(true); }} className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center ml-[6px]'><Eye color={'#F6AE2D'} /></button>
      </div>,
    })) || [];

  // const tableData = docs.map((doc) => ({
  //   fileName: (
  //     <div className="w-full flex justify-start">
  //       <p className="text-[14px] font-IRANYekanMedium">{doc.fileName}</p>
  //     </div>
  //   ),
  //   fileType: (
  //     <div className="w-full flex justify-center">
  //       <p className="text-[14px] font-IRANYekanMedium">{doc.fileType}</p>
  //     </div>
  //   ),
  //   operation: (
  //     <div className="w-full flex justify-center gap-2">
  //       <button
  //         type="button"
  //         className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center"

  //       >
  //         <Eye stroke="#ffb921" />
  //       </button>
  //       <button
  //         type="button"
  //         className="w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center"

  //       >
  //         <Download />
  //       </button>
  //     </div>
  //   ),
  //   // approveStatus: (
  //   //   <div className="w-full flex justify-center gap-3">
  //   //     <button
  //   //       type="button"
  //   //       onClick={() => handleChangeStatus(doc.id, "rejected")}
  //   //       className={`w-[30px] h-[30px] rounded-full flex justify-center items-center  ${
  //   //         doc.status === "rejected" ? "bg-[rgba(192, 0, 0, 0.46)]" : "bg-white"
  //   //       }`}
  //   //     >
  //   //       <RedCross />
  //   //     </button>
  //   //     <button
  //   //       type="button"
  //   //       onClick={() => handleChangeStatus(doc.id, "approved")}
  //   //       className={`w-[30px] h-[30px] rounded-full flex justify-center items-center  ${
  //   //         doc.status === "approved" ? "bg-lightGreen" : "bg-white"
  //   //       }`}
  //   //     >
  //   //       <GreenOk />
  //   //     </button>
  //   //   </div>
  //   // ),
  //   // description: (
  //   //   <div className="w-full flex justify-center">
  //   //     <textarea
  //   //       className="w-full max-w-[350px] h-[60px] border border-borderColor rounded-[8px] p-2 text-[13px] font-IRANYekanMedium focus:outline-none focus:border-mainBlue"
  //   //       placeholder="در صورت نیاز توضیحات خود را درج کنید..."
  //   //       value={doc.description}
  //   //       onChange={(e) =>
  //   //         handleChangeDescription(doc.id, e.target.value)
  //   //       }
  //   //     />
  //   //   </div>
  //   // ),
  //   // finalApprove: (
  //   //   <div className="w-full flex justify-center">
  //   //     <button
  //   //       type="button"
  //   //       onClick={() => handleToggleFinalApprove(doc.id)}
  //   //       className={`w-[30px] h-[30px] rounded-full flex justify-center items-center  ${
  //   //         doc.finalApproved ? "bg-lightGreen" : "bg-white"
  //   //       }`}
  //   //     >
  //   //        <GreenOk />
  //   //     </button>
  //   //   </div>
  //   // ),
  // }));

  return (
    <div className="w-[90%] mx-auto mt-8">
      <p className="text-[16px] font-IRANYekanExtra mb-3 px-1">
        بررسی مدارک و مستندات بارگذاری شده
      </p>
      {level === 4 ? null : level === 5 ? null : level === 6 ? null : level === 2 ?
        <MainTable2
          data={tableData2}
          columns={docsTableColumns}
          count={docs.length}
          page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
          showPagination={false}
        />
        : level === 3 ?
          <MainTable2
            data={tableData3}
            columns={docsTableColumns}
            count={docs.length}
            page={page}
            setPage={setPage}
            row={row}
            setRow={setRow}
            showPagination={false}
          /> :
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

      }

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
          {level === 2 || level === 3 || level === 4 || level === 5 ? null :
            level === 6 ?
              <div className="flex flex-col">
                <span className="font-IRANYekanBold mb-2">
                  بارگذاری فایل صورتجلسه
                </span>
                <UploadFile setFile={setFiles} small />
              </div>
              :
              <MainInput2
                label={"تاریخ  "}
                date={true}
                leftIcon={<Date />}
                value={approveDate}
                onChange={setApproveDate}
              />
          }
          {level === 2 || level === 3 || level === 4 || level === 5 || level === 6 ? null :
            <MainInput2
              label={"ساعت  "}
              time={true}
              leftIcon={<Clock />}
              value={approveTime}
              onChange={setApproveTime}
            />
          }
          {level === 2 || level === 3 || level === 4 || level === 5 ?
            <div>
              <MainButton onClick={() => handleApprove()} label={'تایید'} bgColor="bg-mainOrange" className="mr-5" />
            </div>
            : level === 6 ?
              <div>
                {files ?
                  <MainButton onClick={() => handleApprove()} label={'تایید'} bgColor="bg-mainOrange" className="mr-5" />
                  : null
                }
              </div>
              :
              <div>
                {approveDate && approveTime ?
                  <MainButton onClick={() => handleApprove()} label={'تایید'} bgColor="bg-mainOrange" className="mr-5" />
                  : null
                }
              </div>}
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
          {level === 6 ?
            <div className="flex flex-col mb-8">
              <span className="font-IRANYekanBold text-[13px] mb-2">
                بارگذاری فایل صورتجلسه
              </span>
              <UploadFile setFile={setFiles} type={34} small />
            </div> : null
          }
          {level === 6 ?
            <div className="w-[200px]">
              {rejectText && files ?
                <MainButton onClick={() => handleReject()} label={'ثبت و ارسال'} bgColor="bg-mainOrange" className="" />
                : null
              }
            </div>
            :
            <div className="w-[200px]">
              {rejectText ?
                <MainButton onClick={() => handleReject()} label={'ثبت و ارسال'} bgColor="bg-mainOrange" className="" />
                : null
              }
            </div>
          }

        </div>
      )}


      {showPicModal && (

        <MainModal
          big={true}
          setShowModal={setShowPicModal}
          text={

            <div className='flex flex-col items-center'>
              {signPreview ? (
                <img
                  src={signPreview}
                  alt="فایل"
                  className="max-h-[200px] max-w-full object-contain border border-borderColor rounded-md p-2 bg-[#fafafa]"
                />
              ) : (
                <div className="w-[260px] h-[120px] flex items-center justify-center border border-dashed border-borderColor rounded-md bg-[#fafafa]">
                  <span className="text-[13px] font-IRANYekanMedium text-[#777]">
                    فایل ثبت نشده است.
                  </span>
                </div>
              )}
            </div>
          }

        />
      )
      }
    </div>
  );
};

export default InitialReview;
