
import { BottomBox, MainHeader, LoginNavbar } from "../../components";

const ContactUs = () => {
  return (
    <>
      <MainHeader />
      <div className="c550:hidden">
        <LoginNavbar />
      </div>

      <div className="px-[25px] mb-4 py-[25px] w-[90%] mx-auto bg-white rounded-[10px]">

        <div className="mb-6 border-b border-borderColor pb-3 flex items-center justify-between">
          <p className="text-[20px] font-IRANYekanExtra">تماس با ما</p>
          <span className="text-[12px] font-IRANYekanMedium text-[#6B7280]">
            راه‌های ارتباطی با پشتیبانی سامانه کاریابی
          </span>
        </div>

       
        <div className="grid grid-cols-2 gap-8 items-start">
         
          <div className="order-1 lg:col-span-2 lg:order-2">
            <div className="bg-[#F9FAFB] border border-borderColor rounded-[12px] px-5 py-5 space-y-5">
              <div>
            
                <p className="text-[13px] font-IRANYekanMedium text-[#4B5563] leading-7">
                  برای طرح سوالات، ارسال پیشنهادات و اعلام مشکلات خود می‌توانید
                  از یکی از راه‌های زیر استفاده کنید:
                </p>
              </div>

       
              <div className="space-y-1">
             <div className="flex items-center">
          
             <p className="text-[16px] font-IRANYekanExtra mr-2 text-[#111827]">

                 ایمیل سامانه
               </p>
             </div>
                <div className="inline-flex items-center bg-white border border-borderColor rounded-full px-4 py-2">
                  <span className="text-[14px] font-IRANYekanBold text-[#4B5563] ">
                    karyabi-mojavvez@mcls.gov.ir
                  </span>
                </div>
             
              </div>

     
              <div className="space-y-2">
                <p className="text-[16px] font-IRANYekanExtra text-[#111827]">
                  تلفن‌های تماس
                </p>

                <div className="text-[13px] font-IRANYekanMedium text-[#4B5563] leading-7">
                  <p>
                    <span className="font-IRANYekanBold">کارشناس کاریابی:&nbsp;</span>
                    با ادارات کل تعاون، کار و رفاه اجتماعی استان مربوطه تماس
                    حاصل بفرمایید.
                  </p>
                </div>

                <div className="text-[13px] font-IRANYekanMedium text-[#4B5563] leading-7">
                  <p className="mb-1">
                    <span className="font-IRANYekanBold">
                      کارشناس فنی سامانه:&nbsp;
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["02164492441", "02164492477", "02164492467"].map(
                      (phone) => (
                        <span
                          key={phone}
                          className="px-3 py-1 rounded-full bg-white border border-borderColor text-[14px]"
                        >
                          {phone}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-[10px] border border-borderColor px-3 py-3">
                  <p className="text-[13px] font-IRANYekanBold mb-1">
                    ساعات پاسخگویی
                  </p>
                  <p className="text-[12px] font-IRANYekanMedium text-[#4B5563] leading-6">
                    همه روزه (به جز تعطیلات رسمی) از ساعت{" "}
                    <span className="font-IRANYekanBold">8 صبح تا 16 عصر</span>،
                    در ساعات اداری وزارتخانه.
                  </p>
                </div>

              
              </div>
            </div>
          </div>

       
          <div className="order-2 lg:col-span-2 lg:order-1">
            <div className="w-full h-[318px] md:h-[320px] rounded-[12px] overflow-hidden border border-borderColor shadow-mainBlueButtonShadow/40">
              <iframe
                title="وزارت تعاون، کار و رفاه اجتماعی"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2568.6052289082663!2d51.36297390891372!3d35.70166283549594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e00bf8ff386fd%3A0x5366b4e01645e77b!2sMinistry%20of%20Cooperatives%2C%20Labour%2C%20and%20Social%20Welfare!5e0!3m2!1sen!2s!4v1766827270414!5m2!1sen!2s"
              />
            </div>

            <div className="bg-white rounded-[10px] border border-borderColor px-3 py-3 mt-4">
                  <p className="text-[13px] font-IRANYekanBold mb-1">
                    آدرس وزارتخانه
                  </p>
                  <p className="text-[12px] font-IRANYekanMedium text-[#4B5563] leading-6">
                    تهران، خیابان آزادی، جنب بهبودی، وزارت تعاون، کار و رفاه
                    اجتماعی.
                  </p>
                </div>
          </div>
        </div>
      </div>

      <BottomBox />
    </>
  );
};

export default ContactUs;
