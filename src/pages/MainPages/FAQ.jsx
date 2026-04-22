
import React, { useState, useMemo } from "react";
import {
  MainHeader,
  LoginNavbar,
  BottomBox,
  MainInput2,
} from "../../components";

const faqsData = [
  {
    id: 1,
    category: "ثبت‌نام و ورود",
    question: "چطور در سامانه ثبت‌نام کنم؟",
    answer:
      "برای ثبت‌نام، از منوی اصلی روی گزینه «ثبت‌نام متقاضی» کلیک کنید، اطلاعات هویتی و شماره تلفن همراه خود را وارد کنید. کد تأیید برای شما پیامک می‌شود و پس از تأیید، نام کاربری و رمز عبور برای ورود صادر خواهد شد.",
  },
  {
    id: 2,
    category: "ثبت‌نام و ورود",
    question: "اگر رمز عبورم را فراموش کنم چه‌کار باید انجام دهم؟",
    answer:
      "در صفحه ورود، روی لینک «فراموشی رمز عبور» کلیک کنید، سپس نام کاربری یا شماره موبایل خود را وارد نمایید تا لینک بازیابی رمز برای شما ارسال شود.",
  },
  {
    id: 3,
    category: "درخواست مجوز",
    question: "چطور درخواست صدور مجوز کاریابی ثبت کنم؟",
    answer:
      "بعد از ورود به پنل کاربری، از منوی سمت راست گزینه «ثبت درخواست جدید» را انتخاب کنید. سپس نوع مجوز، نوع کاریابی و اطلاعات مورد نیاز را در هر گام تکمیل و در انتها درخواست را ثبت نهایی کنید.",
  },
  {
    id: 4,
    category: "درخواست مجوز",
    question: "در چه مرحله‌ای می‌توانم اعتراض خود را ثبت کنم؟",
    answer:
      "اگر درخواست شما در وضعیت «اعلام نقص» یا «رد شده» قرار گیرد و بازه زمانی مجاز برای اعتراض فعال باشد، در صفحه جزئیات همان درخواست، دکمه «ثبت اعتراض» برای شما نمایش داده می‌شود.",
  },
  {
    id: 5,
    category: "مدارک و مستندات",
    question: "چه مدارکی برای صدور مجوز کاریابی لازم است؟",
    answer:
      "بخش مدارک با توجه به نوع شخصیت (حقیقی یا حقوقی) و نوع کاریابی متفاوت است، اما به طور کلی شامل مدارک هویتی، مدارک تحصیلی، مدارک ملکی یا استیجاری محل فعالیت و در صورت نیاز ضمانت‌نامه بانکی می‌باشد.",
  },
  {
    id: 6,
    category: "مدارک و مستندات",
    question: "حجم و فرمت فایل‌هایی که بارگذاری می‌کنم چقدر باید باشد؟",
    answer:
      "فرمت‌های قابل قبول شامل pdf، jpg و png است. حداقل کیفیت تصویر باید خوانا و واضح باشد و حداکثر حجم هر فایل مطابق راهنمای درج شده در باکس بارگذاری فایل است.",
  },
  {
    id: 7,
    category: "پیگیری و پشتیبانی",
    question: "چطور از وضعیت آخرین درخواست خود مطلع شوم؟",
    answer:
      "از منوی کاربری گزینه «تاریخچه درخواست‌های من» را انتخاب کنید. در ستون «آخرین وضعیت» می‌توانید وضعیت فعلی هر درخواست را مشاهده کنید و با کلیک روی آیکن چشم، جزئیات کامل را ببینید.",
  },
  {
    id: 8,
    category: "پیگیری و پشتیبانی",
    question: "اگر در استفاده از سامانه به مشکل برخوردم چه‌کار کنم؟",
    answer:
      "از بخش «تیکت و پشتیبانی» در پنل کاربری خود، یک تیکت جدید ثبت کنید و موضوع، شرح مشکل و در صورت نیاز تصویر خطا را ارسال نمایید تا تیم پشتیبانی آن را بررسی و نتیجه را به شما اعلام کند.",
  },
];

const categories = [
  { id: "all", label: "همه سوالات" },
  { id: "ثبت‌نام و ورود", label: "ثبت‌نام و ورود" },
  { id: "درخواست مجوز", label: "درخواست مجوز" },
  { id: "مدارک و مستندات", label: "مدارک و مستندات" },
  { id: "پیگیری و پشتیبانی", label: "پیگیری و پشتیبانی" },
];

const FAQ = () => {
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState(null);

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const filteredFaqs = useMemo(() => {
    return faqsData.filter((item) => {
  
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

 
      if (searchText.trim()) {
        const s = searchText.toLowerCase();
        const inQuestion = item.question.toLowerCase().includes(s);
        const inAnswer = item.answer.toLowerCase().includes(s);
        if (!inQuestion && !inAnswer) return false;
      }

      return true;
    });
  }, [searchText, activeCategory]);

  const toggleOpen = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <MainHeader />
      <div className="c550:hidden">
        <LoginNavbar />
      </div>

      <div className="px-[25px] mb-4 py-[25px] w-[90%] mx-auto bg-white rounded-[10px]">
        <div className="mb-6">
          <p className="text-[20px] font-IRANYekanExtra mb-2">
            سوالات متداول
          </p>
          <p className="text-[14px] font-IRANYekanMedium text-[#4B5563] leading-7">
            در این بخش می‌توانید پاسخ پرتکرارترین سوالات درباره ثبت‌نام، ثبت
            درخواست، مدارک مورد نیاز و نحوه پیگیری وضعیت درخواست‌ها را مشاهده کنید.{" "}
            <br />
            اگر پاسخ سوال خود را پیدا نکردید، از طریق بخش{" "}
            <span className="font-IRANYekanBold text-mainBlue">
              «تیکت و پشتیبانی»
            </span>{" "}
            با ما در ارتباط باشید.
          </p>
        </div>

     
        <div className="grid grid-cols-4 gap-4 mb-6">
     
          <div className="col-span-4 md:col-span-2">
            <MainInput2
              label={"جستجو در سوالات"}
              holder={"مثلاً ثبت‌نام، مجوز، اعتراض، مدارک و ..."}
              value={searchText}
              onChange={handleSearchChange}
            />
          </div>

    
          <div className="col-span-4 md:col-span-2 flex flex-wrap gap-2 items-end md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  px-3 h-[34px] rounded-full border text-[12px] font-IRANYekanMedium transition-all
                  ${
                    activeCategory === cat.id
                      ? "bg-mainBlue text-white border-mainBlue shadow-mainBlueButtonShadow"
                      : "bg-[#F9FAFB] text-[#374151] border-borderColor hover:bg-[#EFF6FF]"
                  }
                `}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>


        <div className="space-y-3">
          {filteredFaqs.length === 0 && (
            <div className="w-full border border-dashed border-borderColor rounded-[8px] px-4 py-6 text-center">
              <p className="text-[14px] font-IRANYekanMedium text-[#6B7280]">
                موردی مطابق با عبارت جستجو شده پیدا نشد.
              </p>
              <p className="text-[13px] font-IRANYekanMedium text-[#9CA3AF] mt-1">
                عبارت جستجو را ساده‌تر وارد کنید یا دسته‌بندی دیگری را انتخاب
                نمایید.
              </p>
            </div>
          )}

          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="border border-borderColor rounded-[10px] px-4 py-3 hover:shadow-mainBlueButtonShadow/40 transition-shadow"
              >
         
                <button
                  type="button"
                  onClick={() => toggleOpen(item.id)}
                  className="w-full flex items-center justify-between text-right"
                >
                  <div className="flex flex-col items-start">
                    <p className="text-[14px] font-IRANYekanBold text-[#111827]">
                      {item.question}
                    </p>
                    <p className="text-[11px] font-IRANYekanMedium text-[#9CA3AF] mt-1">
                      دسته‌بندی: {item.category}
                    </p>
                  </div>
                  <span
                    className={`
                      w-[24px] h-[24px] rounded-full flex items-center justify-center border
                      text-[18px] font-IRANYekanBold
                      ${
                        isOpen
                          ? "bg-mainBlue text-white border-mainBlue"
                          : "bg-white text-mainBlue border-borderColor"
                      }
                    `}
                  >
                    {isOpen ? "-" : "+"}
                  </span>
                </button>

       
                {isOpen && (
                  <div className="mt-3 border-t border-[#E5E7EB] pt-3">
                    <p className="text-[13px] font-IRANYekanMedium text-[#4B5563] leading-7 text-justify">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <BottomBox />
    </>
  );
};

export default FAQ;
