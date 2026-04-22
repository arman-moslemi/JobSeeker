// src/pages/Setad/SetadMessageDetail.jsx
import React, { useState } from "react";
import { MainInput2, MainTable2, MainModal, MainButton, UploadFile } from "../../components";
import Eye from "../../assets/icons/UserIcon/Eye";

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
  // صرفاً برای نمایش اسم پیوست (اختیاری)
  const [newAttachmentName] = useState("");

  // 👇 استیت‌های مودال مشاهده پیام
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // باز کردن مودال ایجاد پیام جدید
  const handleOpenNewMessageModal = () => {
    setNewTitle("");
    setNewProvince(null);
    setNewBody("");
    setShowNewMessageModal(true);
  };

  // ثبت پیام جدید (نمایشی)
  const handleSubmitNewMessage = () => {
    if (!newTitle.trim() || !newProvince || !newBody.trim()) {
      // می‌تونی بعداً ولیدیشن بهتر اضافه کنی
      return;
    }

    const todayFa = new Date().toLocaleDateString("fa-IR");

    const newMsg = {
      id: messages.length + 1,
      title: newTitle.trim(),
      province: newProvince.name,
      date: todayFa,
      body: newBody.trim(),
      attachmentName: newAttachmentName || "", // فعلاً فقط نمایشی
    };

    setMessages((prev) => [newMsg, ...prev]);

    setShowNewMessageModal(false);
    setNewTitle("");
    setNewProvince(null);
    setNewBody("");
  };

  // باز کردن مودال مشاهده پیام
  const handleOpenViewModal = (msg) => {
    setSelectedMessage(msg);
    setShowViewModal(true);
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
          data={messageTableData}
          columns={messageTableColumns}
          count={messages.length}
          page={1}
          setPage={() => { }}
          row={10}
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
                listItems={provinceOptions}
                listBoxHolder="استان مورد نظر را انتخاب کنید"
                onChange={(item) => setNewProvince(item)}
              />

              <MainInput2
                label="متن پیام"
                longText
                holder="متن پیام خود را اینجا وارد کنید..."
                onChange={(e) => setNewBody(e.target.value)}
              />

              {/* 👇 بخش آپلود فایل پیوست */}
              <div className="w-full mt-2">
                <p className="text-[14px] font-IRANYekanBold mb-2">
                  بارگذاری فایل پیوست (اختیاری)
                </p>
                <UploadFile />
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
              <div className="w-full flex justify-between items-center mb-2">
                <p className="text-[15px] font-IRANYekanBold">
                  عنوان پیام:
                  <span className="font-IRANYekanMedium mr-1">
                    {selectedMessage.title}
                  </span>
                </p>
                <p className="text-[13px] font-IRANYekanMedium text-[#666]">
                  تاریخ ارسال: {selectedMessage.date}
                </p>
              </div>

              <p className="text-[14px] font-IRANYekanMedium">
                مخاطب استانی:
                <span className="mr-1">{selectedMessage.province}</span>
              </p>

              <div className="w-full mt-2 bg-[#F9FAFB] border border-borderColor rounded-[8px] p-3">
                <p className="text-[14px] font-IRANYekanMedium leading-relaxed text-justify">
                  {selectedMessage.body}
                </p>
              </div>

              {/* اگر پیوست داشت، مثل ویو اعتراض، برچسب فایل را نشان بده */}
              {selectedMessage.attachmentName && (
                <div className="w-full mt-3">
                  <p className="text-[14px] font-IRANYekanBold mb-2">
                    فایل‌های پیوست‌شده:
                  </p>
                  <div className="h-[33px] inline-flex bg-mainBlue rounded-full px-4 items-center">
                    {/* اگر آیکن TagFile داری می‌تونی اینجا استفاده کنی */}
                    {/* <TagFile /> */}
                    <p className="text-[14px] text-white font-IRANYekanMedium mr-[6px]">
                      {selectedMessage.attachmentName}
                    </p>
                  </div>
                </div>
              )}

              {/* 👇 امکان آپلود فایل جدید در ویو اعتراض/پیام */}
              <div className="w-full mt-4">
                <p className="text-[14px] font-IRANYekanBold mb-2">
                  بارگذاری فایل جدید (در صورت نیاز)
                </p>
                <UploadFile />
              </div>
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
