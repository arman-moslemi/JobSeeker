// src/pages/Setad/SetadMessageDetail.jsx
import React, { useState,useEffect } from "react";
import { MainInput2, MainTable2, MainModal, MainButton, UploadFile } from "../../components";
import Eye from "../../assets/icons/UserIcon/Eye";
import { axiosReq } from "../../commons/axiosReq";
import { apiUrl } from "../../commons/inFormTypes";
import Cookies from "universal-cookie";

// 👇 لیست استان‌ها برای انتخاب مخاطب
const provinceOptions = [
  { id: 1, name: "تهران" },
  { id: 2, name: "اصفهان" },
  { id: 3, name: "فارس" },
  { id: 4, name: "خراسان رضوی" },
];

// ستون‌های جدول
const messageTableColumns = [
  {
    name: "row",
    title: (
      <div className="w-full flex justify-start">
        <p>ردیف</p>
      </div>
    ),
  },
  {
    name: "title",
    title: (
      <div className="w-full flex justify-start">
        <p>عنوان پیام</p>
      </div>
    ),
  },
  {
    name: "province",
    title: (
      <div className="w-full flex justify-center">
        <p>مخاطب استانی</p>
      </div>
    ),
  },
  {
    name: "date",
    title: (
      <div className="w-full flex justify-center">
        <p>تاریخ ارسال</p>
      </div>
    ),
  },
  {
    name: "operation",
    title: (
      <div className="w-full flex justify-end pl-8">
        <p>عملیات</p>
      </div>
    ),
  },
];

const SetadMessageList = () => {
  // 👇 دیتای نمایشی اولیه برای جدول
  const [messages, setMessages] = useState([
    {
      id: 1,
      title: "ابلاغ دستورالعمل جدید کاریابی‌ها",
      province: "تهران",
      date: "1404/05/20",
      body: "به استحضار می‌رساند دستورالعمل جدید مربوط به نحوه ثبت اطلاعات کاریابی‌ها ابلاغ می‌گردد...",
      attachmentName: "dastoor-alamal.pdf",
    },
    {
      id: 2,
      title: "یادآوری مهلت ارسال گزارش فصلی",
      province: "فارس",
      date: "1404/05/18",
      body: "با توجه به نزدیک شدن مهلت ارسال گزارش فصلی، خواهشمند است نسبت به تکمیل اطلاعات اقدام نمایید.",
      attachmentName: "",
    },
  ]);

  // 👇 استیت‌های مودال ایجاد پیام جدید
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newProvince, setNewProvince] = useState(null);
  const [newBody, setNewBody] = useState("");
  const [data, setData] = useState([]);
  const [files, setFiles] = useState();
  // صرفاً برای نمایش اسم پیوست (اختیاری)
  const [newAttachmentName] = useState("");

  const [signPreview, setSignPreview] = useState("");

  // 👇 استیت‌های مودال مشاهده پیام
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [provincesResData, setProvincesResData] = useState(null);
const [ticketDetails, setTicketDetails] = useState([]);
const [loadingDetails, setLoadingDetails] = useState(false);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  // باز کردن مودال ایجاد پیام جدید
  const handleOpenNewMessageModal = () => {
    setNewTitle("");
    setNewProvince(null);
    setNewBody("");
    setShowNewMessageModal(true);
  };

  // ثبت پیام جدید (نمایشی)
  // const handleSubmitNewMessage = () => {
  //   if (!newTitle.trim() || !newProvince || !newBody.trim()) {
  //     // می‌تونی بعداً ولیدیشن بهتر اضافه کنی
  //     return;
  //   }


  //   const todayFa = new Date().toLocaleDateString("fa-IR");

  //   const newMsg = {
  //     id: messages.length + 1,
  //     title: newTitle.trim(),
  //     province: newProvince.name,
  //     date: todayFa,
  //     body: newBody.trim(),
  //     attachmentName: newAttachmentName || "", // فعلاً فقط نمایشی
  //   };

  //   setMessages((prev) => [newMsg, ...prev]);

  //   setShowNewMessageModal(false);
  //   setNewTitle("");
  //   setNewProvince(null);
  //   setNewBody("");
  // };
const handleSubmitNewMessage = async () => {
  try {
var file=[]
file.push(files)
console.log(newProvince)
    const res = await axiosReq(
      "ticket/CreateTicketForSetad",
      "post",
      {
        tittle: newTitle,
        text: newBody,
        ostanCode: newProvince?.id,
        ticketFiles: file
      }
    );

    if (res?.status === 200) {

      setShowNewMessageModal(false);

      setNewTitle("");
      setNewBody("");
      setNewProvince(null);
      setFiles();
      alert("با موفقیت انجام شد")
getTickets()
    } else {

      console.log(res?.data);

    }

  } catch (err) {

    console.log(
      err?.response?.data || err.message
    );

  }
};
  // باز کردن مودال مشاهده پیام
const handleOpenViewModal = async (msg) => {

  setSelectedMessage(msg);

  setShowViewModal(true);

  loadTicketDetails(msg.ticketId);

};


  // تبدیل دیتای خام به فرمت جدول
  const messageTableData = messages.map((msg, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p className="text-[14px] font-IRANYekanMedium">{index + 1}</p>
      </div>
    ),
    title: (
      <div className="w-full flex justify-start">
        <p className="text-[14px] font-IRANYekanMedium truncate max-w-[260px]">
          {msg.title}
        </p>
      </div>
    ),
    province: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{msg.province}</p>
      </div>
    ),
    date: (
      <div className="w-full flex justify-center">
        <p className="text-[14px] font-IRANYekanMedium">{msg.date}</p>
      </div>
    ),
    operation: (
      <div className="w-full flex justify-end pl-8">
        <button
          type="button"
          onClick={() => handleOpenViewModal(msg)}
          className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center"
        >
          <Eye color="#F6AE2D" />
        </button>
      </div>
    ),
  }));

 const getProvincesList = async () => {
    if (provincesResData) return;
    try {
      const res = await axiosReq("baseInfo/GetAllOstans", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        prov.push( {id: "9999999999", name: "همه استانها"})
        res.data.data.forEach(item => {

          prov.push({ id: item.code, name: item.name })
        });
        setProvincesResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };
    useEffect(() => {
      getProvincesList();
    }, []);
    const getTickets = async (id) => {
             try {
               const response = await axiosReq("ticket/GetTicketsForSetad?&page=" + page +"&pageSize=" + row, "get");
               console.log(555)
         
               if (response?.status === 200 || response?.status === 204) {
                //  var propss = [];
                 console.log(response.data)
               const propss =  response.data?.data?.data?.map((item, index) => ({
  row: (
    <div className="w-full flex justify-start">
      <p className="text-[14px] font-IRANYekanMedium">
        {index + 1}
      </p>
    </div>
  ),

  title: (
    <div className="w-full flex justify-start">
      <p className="text-[14px] font-IRANYekanMedium truncate max-w-[260px]">
        {item.tittle}
      </p>
    </div>
  ),

  province: (
    <div className="w-full flex justify-center">
      <p className="text-[14px] font-IRANYekanMedium">
        {item.ostan}
      </p>
    </div>
  ),

  department: (
    <div className="w-full flex justify-center">
      <p className="text-[14px] font-IRANYekanMedium">
        {item.department}
      </p>
    </div>
  ),

  date: (
    <div className="w-full flex justify-center">
      <p className="text-[14px] font-IRANYekanMedium">
        {item.createDate}
      </p>
    </div>
  ),

  operation: (
    <div className="w-full flex justify-end pl-8 gap-2">
      <button
        type="button"
        onClick={() => handleOpenViewModal(item)}
        className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center"
      >
        <Eye color="#F6AE2D" />
      </button>
    </div>
  ),
}));
console.log(888)
console.log(propss)
                 setData(propss)
                 setCount(response.data?.data?.count)
                 // setSelectedBox(true)
               }
             } catch (error) {
               console.error("Error fetching user data:", error);
             }
           };
            useEffect(() => {
      getTickets();
    }, []);
    const loadTicketDetails = async (ticketId) => {
  try {

    setLoadingDetails(true);

    const res = await axiosReq(
      `ticket/GetTicketDetailsForSetad?ticketId=${ticketId}`,
      "get"
    );

    if (res?.status === 200) {
      setTicketDetails(res.data?.data);
    }

  } catch (err) {

    console.log(err?.response?.data || err.message);

  } finally {
    setLoadingDetails(false);
  }
};
 const handleDownload = async (item) => {
        try {
                   const cookies = new Cookies();
                      
                      // const token = localStorage.getItem('token'); // or wherever you store your token
                      const response = await fetch(`${apiUrl}file/download/${item}`, {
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
        `file/GetBase64?fileName=${encodeURIComponent(fileName)}`,
        "get"
      );

      setSignPreview(res.data.base64);

    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[40px] pb-[50px]">
        {/* هدر صفحه + دکمه ایجاد پیام جدید */}
        <div className="w-full flex md:flex-col-reverse justify-between items-center mb-6">
          <p className="text-[18px] md:w-full md:mt-3 font-IRANYekanExtra">
            پیام‌های ارسالی به استان‌ها
          </p>
          <div className="md:w-full md:flex md: justify-end">
            <div className="w-[200px]">
              <MainButton
                label="ایجاد پیام جدید"
                onClick={handleOpenNewMessageModal}
              />
            </div>
          </div>
        </div>

        {/* جدول لیست پیام‌ها */}
        <MainTable2
          // data={messageTableData}
          data={data}
          columns={messageTableColumns}
          count={count}
          page={page}
          setPage={() => { }}
          row={row}
          setRow={() => { }}
          showPagination={false}
        />
      </div>

      {/* مودال ایجاد پیام جدید + آپلود فایل */}
      {showNewMessageModal && (
        <MainModal
          title="ارسال پیام جدید به استان"
          mid
          setShowModal={setShowNewMessageModal}
          text={
            <div className="w-full flex flex-col gap-4">
              <MainInput2
                label="عنوان پیام"
                holder="مثلاً ابلاغ دستورالعمل جدید..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />

              <MainInput2
                label="مخاطب استانی"
                listBox
                listItems={provincesResData}
                listBoxHolder="استان مورد نظر را انتخاب کنید"
                onChange={(item) => setNewProvince(item)}
              />

              <MainInput2
                label="متن پیام"
                longText
                value={newBody}
                holder="متن پیام خود را اینجا وارد کنید..."
                onChange={(e) => setNewBody(e.target.value)}
              />

              {/* 👇 بخش آپلود فایل پیوست */}
              <div className="w-full mt-2">
                <p className="text-[14px] font-IRANYekanBold mb-2">
                  بارگذاری فایل پیوست (اختیاری)
                </p>
                <UploadFile  setFile={ setFiles}/>
              </div>
            </div>
          }
          modalButton={
            <div className="w-full flex justify-center gap-3 mt-4">
              <div className="w-[120px]">
                <MainButton
                  label="انصراف"
                  bgColor="bg-[#E5E5E5]"
                  textColor="text-black"
                  onClick={() => setShowNewMessageModal(false)}
                />
              </div>
              <div className="w-[160px]">
                <MainButton
                  label="ارسال پیام"
                  onClick={handleSubmitNewMessage}
                />
              </div>
            </div>
          }
        />
      )}

      {/* مودال مشاهده جزئیات پیام + آپلود فایل مثل بخش اعتراض */}
    {showViewModal && selectedMessage && (
  <MainModal
    title="مشاهده جزئیات پیام"
    mid
    setShowModal={setShowViewModal}
    text={
      <div className="w-full flex flex-col gap-3">
  {loadingDetails && (
          <p className="text-center text-[14px]">
            در حال دریافت اطلاعات...
          </p>
        )}

        {!loadingDetails &&
<>
        <div className="w-full flex justify-between items-center mb-2">
          <p className="text-[15px] font-IRANYekanBold">
            عنوان پیام:
            <span className="font-IRANYekanMedium mr-1">
              {ticketDetails[0].tittle}
            </span>
          </p>

          {ticketDetails[0].date && (
            <p className="text-[13px] font-IRANYekanMedium text-[#666]">
              تاریخ ارسال: {ticketDetails[0].date}
            </p>
          )}
        </div>

        <p className="text-[14px] font-IRANYekanMedium">
          مخاطب استانی:
          <span className="mr-1">
            {ticketDetails[0].ostan}
          </span>
        </p>

        <div className="w-full mt-2 bg-[#F9FAFB] border border-borderColor rounded-[8px] p-3">
          <p className="text-[14px] font-IRANYekanMedium leading-relaxed text-justify">
            {ticketDetails[0].text}
          </p>
        </div>

        {/* فایل‌های پیوست */}
        {ticketDetails[0].ticketFiles?.length > 0 && (
          <div className="w-full mt-3">
            <p className="text-[14px] font-IRANYekanBold mb-2">
              فایل‌های پیوست‌شده:
            </p>

            <div className="flex flex-wrap gap-2">
              {ticketDetails[0].ticketFiles.map((file, index) => (
                <div
                  key={index}
                  onClick={()=>handleDownload(file)}
                  className="h-[33px] inline-flex bg-mainBlue rounded-full px-4 items-center cursor-pointer"
                >
                  <p className="text-[14px] text-white font-IRANYekanMedium">
                    {file}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* آپلود فایل جدید */}
        {/* <div className="w-full mt-4">
          <p className="text-[14px] font-IRANYekanBold mb-2">
            بارگذاری فایل جدید (در صورت نیاز)
          </p>
          <UploadFile />
        </div> */}

</>}
      </div>
    }
    modalButton={
      <div className="w-full flex justify-center mt-6">
        <div className="w-[140px]">
          <MainButton
            label="بستن"
            onClick={() => setShowViewModal(false)}
          />
        </div>
      </div>
    }
  />
)}

    </div>
  );
};

export default SetadMessageList;
