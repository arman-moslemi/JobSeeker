// TicketShow.jsx (function-based)
import React, { useEffect, useMemo, useRef, useState, } from "react";
import TicketCreateForm from "./UserTicketCreateForm"; // مسیر را متناسب پروژه تنظیم کن
import { ChatBubble, ChatList, MainButton } from "../.."
import { Link, useLocation } from "react-router-dom";
import TableLeft from "../../../assets/icons/UserIcon/TableLeft";
import { axiosReq } from "../../../commons/axiosReq";
import Cookies from "universal-cookie";
function HistoryIcon(props) { return (<svg width="34" height="33" viewBox="0 0 34 33" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}> <path fillRule="evenodd" clipRule="evenodd" d="M17.4507 0.822754H20.4653C22.4657 0.822747 24.034 0.822742 25.2946 0.92573C26.5781 1.0306 27.6385 1.24768 28.5982 1.73671C30.1761 2.54065 31.4589 3.82345 32.2628 5.40127C32.7518 6.36104 32.9689 7.42141 33.0738 8.70495C33.1768 9.96546 33.1768 11.5338 33.1768 13.5342V19.7495C33.1768 23.3913 30.2245 26.3436 26.5827 26.3436H25.7051C25.3427 26.3436 25.0949 26.7096 25.2295 27.0461C26.2309 29.5495 23.3477 31.8128 21.1537 30.2456L18.4461 28.3117C17.8399 28.527 17.1944 28.6576 16.524 28.6898C16.3633 28.6975 16.1625 28.6975 15.8459 28.6975H15.8068L15.7231 28.6976C14.7925 28.7036 13.8846 28.998 13.1213 29.5432L13.0668 29.5825L10.1056 31.7266C8.15385 33.1397 5.71949 31.071 6.56096 28.9386C6.58541 28.8767 6.57706 28.8179 6.54341 28.7675C6.51019 28.7178 6.46777 28.6975 6.41859 28.6975H5.73604C2.75537 28.6975 0.364258 26.2523 0.364258 23.2674L0.364258 18.3585C0.36425 16.7889 0.364243 15.545 0.445061 14.5424C0.527686 13.5173 0.70008 12.6492 1.09891 11.8557C1.74547 10.5695 2.7786 9.52097 4.05269 8.86294C4.31184 8.72909 4.57896 8.62026 4.85713 8.53145C4.96742 7.32287 5.18784 6.31462 5.65321 5.40127C6.45715 3.82345 7.73996 2.54065 9.31778 1.73671C10.2775 1.24768 11.3379 1.0306 12.6215 0.92573C13.882 0.822742 15.4503 0.822747 17.4507 0.822754ZM7.09906 8.1697C8.01827 8.11432 9.10469 8.11436 10.4101 8.11442L12.8492 8.11442C14.3961 8.11441 15.6248 8.1144 16.6158 8.19647C17.6303 8.28049 18.4922 8.45608 19.28 8.86294C20.5541 9.52097 21.5872 10.5695 22.2338 11.8557C22.6326 12.6492 22.805 13.5173 22.8876 14.5424C22.9684 15.545 22.9684 16.789 22.9684 18.3585V21.5419C22.9684 21.8319 22.9684 22.0163 22.9609 22.178C22.8683 24.1598 21.9456 25.9222 20.5322 27.1134L22.4251 28.4656C22.8414 28.7629 23.3885 28.3335 23.1985 27.8585C22.4891 26.0851 23.7951 24.1561 25.7051 24.1561H26.5827C29.0164 24.1561 30.9893 22.1832 30.9893 19.7495V13.5832C30.9893 11.5233 30.9884 10.0441 30.8935 8.88308C30.7997 7.73482 30.6194 6.99438 30.3137 6.39437C29.7195 5.22816 28.7714 4.28 27.6051 3.68579C27.0051 3.38007 26.2647 3.19978 25.1164 3.10596C23.9554 3.0111 22.4762 3.01025 20.4163 3.01025H17.4997C15.4398 3.01025 13.9606 3.0111 12.7996 3.10596C11.6513 3.19978 10.9109 3.38007 10.3109 3.68579C9.14467 4.28 8.19651 5.22816 7.60229 6.39438C7.36409 6.86186 7.2031 7.41177 7.09906 8.1697ZM10.5321 10.3019C8.3382 10.3019 7.03671 10.3063 6.08673 10.4782C5.65631 10.5561 5.33249 10.664 5.05649 10.8065C4.19634 11.2508 3.49426 11.9611 3.05338 12.8382C2.83407 13.2745 2.6974 13.826 2.62549 14.7181C2.55259 15.6226 2.55176 16.7784 2.55176 18.406V23.2674C2.55176 25.0722 3.99133 26.51 5.73604 26.51H6.41859C8.09612 26.51 9.19899 28.2129 8.59576 29.7416C8.57027 29.8062 8.57698 29.8408 8.58262 29.8596C8.59082 29.887 8.61152 29.9215 8.64785 29.9504C8.68423 29.9793 8.71786 29.9882 8.73684 29.9893C8.74616 29.9898 8.77224 29.9913 8.82272 29.9547L11.784 27.8107L11.8498 27.7632C12.9784 26.9571 14.3251 26.5191 15.7089 26.5101L15.8068 26.51C16.1751 26.51 16.3183 26.5096 16.4191 26.5048C17.0276 26.4756 17.603 26.3268 18.1248 26.0812C19.6273 25.3738 20.6924 23.8606 20.7758 22.0759C20.7806 21.972 20.7809 21.8427 20.7809 21.5089V18.406C20.7809 16.7784 20.7801 15.6226 20.7072 14.7181C20.6353 13.826 20.4986 13.2745 20.2793 12.8382C19.8384 11.9611 19.1363 11.2508 18.2762 10.8065C17.8508 10.5868 17.3121 10.4491 16.4352 10.3765C15.5451 10.3028 14.407 10.3019 12.8006 10.3019H10.5321Z" fill="#111111" /> <path d="M8.74968 19.4165C8.74968 20.2219 8.09676 20.8748 7.29134 20.8748C6.48593 20.8748 5.83301 20.2219 5.83301 19.4165C5.83301 18.6111 6.48593 17.9582 7.29134 17.9582C8.09676 17.9582 8.74968 18.6111 8.74968 19.4165Z" fill="#111111" /> <path d="M13.1247 19.4165C13.1247 20.2219 12.4718 20.8748 11.6663 20.8748C10.8609 20.8748 10.208 20.2219 10.208 19.4165C10.208 18.6111 10.8609 17.9582 11.6663 17.9582C12.4718 17.9582 13.1247 18.6111 13.1247 19.4165Z" fill="#111111" /> <path d="M17.4997 19.4165C17.4997 20.2219 16.8468 20.8748 16.0413 20.8748C15.2359 20.8748 14.583 20.2219 14.583 19.4165C14.583 18.6111 15.2359 17.9582 16.0413 17.9582C16.8468 17.9582 17.4997 18.6111 17.4997 19.4165Z" fill="#111111" /> </svg>); }
function formatFaDate(d) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleString("fa-IR", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch { return String(d); }
}

function TicketHeader({ title, department, createdAt }) {
  const hasMeta = Boolean(department && createdAt); // فقط وقتی هر دو وجود دارند نشان بده

  return (
    <div className="mb-4 border-b p-4 flex flex-row justify-between gap-2" dir="rtl">
      <div className="flex items-center gap-2">
        <HistoryIcon className="text-blue-600" />
        <h1 className="text-xl sm:text-2xl font-IRANYekanBold text-gray-800">
          {title || "ایجاد تیکت جدید"}
        </h1>
      </div>

      {hasMeta && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-flex font-IRANYekanMedium items-center gap-1 rounded-full border px-2 py-0.5 bg-gray-50 border-gray-200 text-gray-700">
            دپارتمان: {department}
          </span>
          <span className="inline-flex font-IRANYekanMedium items-center gap-1 rounded-full border px-2 py-0.5 bg-gray-50 border-gray-200 text-gray-700">
            تاریخ ثبت: {formatFaDate(createdAt)}
          </span>
        </div>
      )}
    </div>
  );
}



function SuccessModal({ open, onClose, autoCloseMs = 2500 }) {
  useEffect(() => {
    if (!open || !autoCloseMs) return;
    const t = setTimeout(onClose, autoCloseMs);
    return () => clearTimeout(t);
  }, [open, autoCloseMs, onClose]);

  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);


  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl border border-gray-200 px-6 py-5 w-[90%] max-w-md
                      translate-y-2 opacity-0 animate-[fadeIn_.2s_ease-out_forwards]">
        <div className="flex items-center justify-center" dir="rtl">
          <h3 className="text-base sm:text-lg font-IRANYekanBold text-gray-800 text-center">
            تیکت شما با موفقیت ارسال شد
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-gray-600 mt-2 font-IRANYekanBold text-center" dir="rtl">
          به‌زودی توسط کارشناسان بررسی می‌شود.
        </p>
        <div className="mt-4 flex items-center justify-center gap-2" dir="rtl">
          <button onClick={onClose}
            className="h-10 px-4 font-IRANYekanBold rounded-xl border border-gray-300 bg-white text-sm hover:bg-gray-50 active:scale-95">
            بستن
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// TicketShow.jsx (فقط بخش‌های لازم)

const UserTicketShow = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [meta, setMeta] = useState({ title: "", department: "", createdAt: null });
  const [messages, setMessages] = useState([]);
  const [isReplyMode, setIsReplyMode] = useState(false);
    const isClosed = meta.status === "بسته شده";
function StatusBadge({ value = "" }) {
  const map = {
    "در انتظار بررسی": { bg: "#FFF4CC", text: "#854D0E", br: "#FDE68A" }, // لیمویی
    "پاسخ داده شد":    { bg: "#E6F4EA", text: "#166534", br: "#86EFAC" }, // سبز
    "بسته شده":        { bg: "#FEE2E2", text: "#991B1B", br: "#FCA5A5" }, // قرمز
  };
  const c = map[value] || { bg: "#F3F4F6", text: "#374151", br: "#E5E7EB" };
  return (
    <span
      className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-IRANYekanBold"
      style={{ background: c.bg, color: c.text, borderColor: c.br }}
    >
      {value}
    </span>
  );
}
  const { state } = useLocation();
  console.log(9900)
  console.log(state)
  // const isReplyMode = Boolean(meta.title && meta.department);
  const cookies = new Cookies();
      const userNationalCode = cookies.get("userNationalCode");
  const handleSubmit = async (payload) => {
    // payload در حالت ساخت: { title, body, department, files }
    // در حالت پاسخ: { body, files }
    console.log(888)
    const title = payload.title ?? meta.title;
    const department = payload.department ?? meta.department;
    const idm = payload.idm ?? meta.idm;

    console.log(999)
    console.log(payload)
    const { body, files = [] } = payload;

    // شبیه‌سازی API
    await new Promise((r) => setTimeout(r, 400));

    // اگر اولین باره، متادیتا رو ست کن
    if (!meta.title || !meta.department) {
      setMeta({ title, department, createdAt: new Date().toISOString() });
    }

    const now = new Date();
    const datePart = now.toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" });
    const timePart = now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
    const stamp = `${datePart}، ${timePart}`;



    try {
    
      const response = await axiosReq(isReplyMode ? "ticket/CreateSubTicket" : "ticket/CreateTicket", "post", {
        Tittle: title, DepartmentId: department == "فنی" ? 2 : 1, Text: body, TicketFiles: payload.ticketFileNames, TicketId: state?.id, NationalCode: userNationalCode.toString(),idm:idm
      });
      console.log(555)
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var propss = [];
        console.log(response.data)
        setIsReplyMode(true)
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), side: "user", text: body, files: files.map(f => ({ name: f.name })), time: stamp },
        ]);

      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }

  };
  const getTickets = async () => {
    try {
      const cookies = new Cookies();
      const userNationalCode = cookies.get("userNationalCode");
      const response = await axiosReq("ticket/GetTicketDetails?ticketId=" + state?.id + "&&nationalCode=" + userNationalCode, "get");
      console.log(555)
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var propss = [];
        console.log(response.data?.data)
        response.data?.data?.map((item, index) => {
          propss.push({
            id: index + 1,
            side: item.isUser ? "user" : "admin",
            text: item.text,
            title: item.tittle,
            files: item.ticketFiles,
            time: item.createDate,


          })
        })
        setIsReplyMode(true)
        setMeta({ title: state?.title, department: "", createdAt: new Date().toISOString() });
        setMessages(propss)
        // setSelectedBox(true)
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    getTickets();

  }, []);
 const closeTicket = async () => {
        try {
          // const response = await axiosReq("ticket/CloseTicket?ticketId=" +state?.id, "put");
          const response = await axiosReq("ticket/CloseTicket?ticketId=" +state?.id, "post");
          console.log(555)
          console.log(response)
    
          if (response?.status === 200 || response?.status === 204) {
                setMeta((m) => ({ ...m, status: "بسته شده" }));

           

            // setSelectedBox(true)

          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      };
  return (
    <div >
   
      <div >
           <div className="bg-white rounded-2xl shadow-sm">
      
        {/* هدر بالا */}
        <div className="flex items-center justify-between flex-wrap gap-3 p-4 border-b border-b-dGray">
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-IRANYekanBold text-gray-800">
              {meta.title}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-700">
              <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 bg-gray-50 border-dGray">
                دپارتمان: {meta.department}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 bg-gray-50 border-dGray">
                تاریخ ثبت: {formatFaDate(meta.createdAt)}
              </span>
              <StatusBadge value={meta.status} />
            </div>
          </div>

          <button
            type="button"
            onClick={closeTicket}
            disabled={isClosed}
            className={`h-10 px-4 rounded-lg text-sm font-IRANYekanBold transition
              ${isClosed
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-rose-600 text-white hover:opacity-95 active:scale-95"}`}
            title="بستن تیکت"
          >
            {isClosed ? "تیکت بسته شده" : "بستن تیکت"}
          </button>
        </div>

        {/* لیست چت */}
        <ChatList
          messages={messages}
          emptyState={<div className="p-6 text-center text-gray-500 font-IRANYekanMedium">هنوز پیامی ثبت نشده</div>}
        />

        {/* باکس پاسخِ کارشناس */}
        <div className="p-4 border-t border-dGray">
          {isClosed ? (
            <div className="rounded-xl bg-gray-50 border border-dGray p-4 text-sm text-gray-600 font-IRANYekanBold text-center">
              این تیکت بسته شده است و امکان ثبت پاسخ جدید وجود ندارد.
            </div>
          ) : (
            <TicketCreateForm
            className="p-0 w-full"
            replyMode={isReplyMode}          // 👈 فقط متن و فایل‌ها در پاسخ
            defaultDepartment={meta.department} // اختیاری: اگر لازم شد
            onSubmit={handleSubmit}
            onSuccess={() => setShowSuccess(true)}
            status={state?.status}
            nationalCode={userNationalCode.toString()}
            />
          )}
        </div>
      </div>
   

        {/* <ChatList
          messages={messages}
          emptyState={<div className="p-6 text-center text-gray-500">هنوز پیامی ثبت نشده</div>}
        />

        <div className="px-4">
       

          <TicketCreateForm
            className="p-0 w-full"
            replyMode={isReplyMode}          // 👈 فقط متن و فایل‌ها در پاسخ
            defaultDepartment={meta.department} // اختیاری: اگر لازم شد
            onSubmit={handleSubmit}
            onSuccess={() => setShowSuccess(true)}
            status={state?.status}
          />
        </div> */}
      </div>
           <Link to={'/user/support'} className='mr-auto w-fit pb-2 border-b border-dashed flex justify-center items-center'>
            <p className='text-[17px] font-IRANYekanExtra text-mainBlue ml-1'>بازگشت به لیست تیکت‌ها </p>


          </Link>
      {/* <div className="flex justify-end px-4">
      <div className="w-[180px]">
          <MainButton label={'ثبت تیکت'}/>
        </div>
      
      </div> */}
      <SuccessModal open={showSuccess} onClose={() => setShowSuccess(false)} autoCloseMs={2500} />
    </div>
  );
};

export default UserTicketShow;
