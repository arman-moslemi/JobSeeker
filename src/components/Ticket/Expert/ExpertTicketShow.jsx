



// AgentTicketPage.jsx (function-based)
import React, { useState ,useEffect} from "react";
import { TicketCreateForm,ChatList, MainButton } from "../..";              // فرم پاسخ (replyMode)
import { Link,useLocation } from "react-router-dom";
import { axiosReq } from "../../../commons/axiosReq";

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
        
        <div className="mt-4 flex items-center justify-center gap-2" dir="rtl">
          <button onClick={onClose}
            className="h-10 px-4 font-IRANYekanBold rounded-xl border border-gray-300text-sm hover:bg-gray-50 active:scale-95">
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

// استایل وضعیت‌ها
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

function formatFaDate(d) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleString("fa-IR", {
      year: "numeric", month: "long", day: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  } catch {
    return String(d);
  }
}

export default function ExpertTicketShow() {
    const [showSuccess, setShowSuccess] = useState(false);
  
  // متادیتا (در عمل از API می‌آید)
  const [meta, setMeta] = useState({
    title: "اختلال ورود به سامانه",
    department: "فنی",
    createdAt: new Date().toISOString(),
    status: "در انتظار بررسی",
  });
  const [isReplyMode, setIsReplyMode] = useState(false);
  const { state } = useLocation();
console.log(9900)
console.log(state)
  // پیام‌ها (نمایشی)
  const [messages, setMessages] = useState([
    {
      id: 1,
      side: "user",
      text: <p className="font-IRANYekanMedium"></p>,
      files: [{ name: "screenshot.png" }],
      time: new Date().toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" })
            + "، " + new Date().toLocaleTimeString("fa-IR", { hour:"2-digit", minute:"2-digit" }),
    },
  ]);

  const isClosed = meta.status === "بسته شده";

  // بستن تیکت
  // const closeTicket = () => {
  //   if (isClosed) return;
  //   setMeta((m) => ({ ...m, status: "بسته شده" }));
  // };

  // ارسال پاسخ کارشناس (فقط body + files)
  const handleReply = async ({ body, files = [] }) => {
    // TODO: اینجا API واقعی‌ات را صدا بزن (POST /agent/ticket/:id/replies)
    await new Promise((r) => setTimeout(r, 300));

    const now = new Date();
    const stamp =
      now.toLocaleDateString("fa-IR", { year: "numeric", month: "long", day: "numeric" }) +
      "، " +
      now.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        side: "agent",
        text: body,
        files: files.map((f) => ({ name: f.name })),
        time: stamp,
      },
    ]);

    // اگر لاجیکِ تغییر وضعیت بعد از پاسخ داری، اینجا تنظیم کن:
    // setMeta((m) => ({ ...m, status: "پاسخ داده شد" }));
  };


    const handleSubmit = async (payload) => {
      // payload در حالت ساخت: { title, body, department, files }
      // در حالت پاسخ: { body, files }
      const title = payload.title ?? meta.title;
      const department = payload.department ?? meta.department;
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
          Tittle: title, DepartmentId: department == "فنی" ? 2 : 1, Text: body, TicketFiles: payload.ticketFileNames,TicketId:state?.id
        });
        console.log(555)
        console.log(response)
  
        if (response?.status === 200 || response?.status === 204) {
          var propss = [];
          console.log(response.data)
          setIsReplyMode(true)
          setMessages((prev) => [
            ...prev,
            { id: Date.now(), side: "admin", text: body, files: files.map(f => ({ name: f.name })), time: stamp },
          ]);
          
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
  
    };
      const getTickets = async () => {
        try {
          const response = await axiosReq("ticket/GetTicketDetails?ticketId=" +state?.id, "get");
          console.log(555)
          console.log(response)
    
          if (response?.status === 200 || response?.status === 204) {
            var propss = [];
            console.log(response.data)
            response.data?.map((item, index) => {
              propss.push({
                id: index + 1,
                side:item.isUser?"user":"admin",
                text: item.text,
                title: item.tittle,
                files: item.ticketFiles,
                time: item.createDate,
    
    
              })
            })
  setIsReplyMode(true)
        setMeta({title:state?.title,department: "", createdAt: new Date().toISOString() });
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
    <div className="max-w-6xl mx-auto p-4 sm:p-6" dir="rtl">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
        {/* هدر بالا */}
        <div className="flex items-center justify-between flex-wrap gap-3 p-4 border-b">
          <div className="flex flex-col">
            <h1 className="text-xl sm:text-2xl font-IRANYekanBold text-gray-800">
              {meta.title}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-700">
              <span className="inline-flex font-IRANYekanBold items-center gap-1 rounded-full border px-2 py-0.5 bg-gray-50 border-gray-200">
                دپارتمان: <b className="font-IRANYekanBold">{meta.department}</b>
              </span>
              <span className="inline-flex font-IRANYekanBold items-center gap-1 rounded-full border px-2 py-0.5 bg-gray-50 border-gray-200">
                تاریخ ثبت: <b className="font-IRANYekanBold">{formatFaDate(meta.createdAt)}</b>
              </span>
              <StatusBadge value={meta.status} />
            </div>
          </div>

          <MainButton
            type="button"
            onClick={closeTicket}
            disabled={isClosed}
            // className={`h-10 px-4 rounded-lg text-sm font-IRANYekanBold transition
            //   ${isClosed
            //     ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            //     : "bg-rose-600 text-white hover:opacity-95 active:scale-95"}`}
            title="بستن تیکت"
          >
            {isClosed ? "تیکت بسته شده" : "بستن تیکdxdcت"}
          </MainButton>
        </div>

        {/* لیست چت */}
        <ChatList
          messages={messages}
          emptyState={<div className="p-6 text-center font-IRANYekanMedium text-gray-500">هنوز پیامی ثبت نشده</div>}
        />

        {/* باکس پاسخِ کارشناس */}
        <div className="p-4 border-t">
          {isClosed ? (
            <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 text-sm text-gray-600 font-IRANYekanBold text-center">
              این تیکت بسته شده است و امکان ثبت پاسخ جدید وجود ندارد.
            </div>
          ) : (
            <TicketCreateForm
                      className="p-0 w-full"
                      replyMode={true}          // 👈 فقط متن و فایل‌ها در پاسخ
                      defaultDepartment={meta.department} // اختیاری: اگر لازم شد
                      onSubmit={handleSubmit}
                      onSuccess={() => setShowSuccess(true)}
                                  status={state?.status}

                    />
          )}
        </div>
      </div>
            <SuccessModal open={showSuccess} onClose={() => setShowSuccess(false)} autoCloseMs={2500} />

     <div className="flex justify-end">
     <Link to={'/expertTicketList'} className="flex items-center mr-auto font-IRANYekanBold mt-2 ml-0 float-end">
      بازگشت به لیست تیکت ها
      
      <svg width="12" height="20" viewBox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.375 18.75L1.625 10L10.375 1.25" stroke="#151618" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </Link>
     </div>
    </div>
  );
}
