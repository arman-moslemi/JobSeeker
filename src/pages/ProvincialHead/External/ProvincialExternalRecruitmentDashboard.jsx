import Analysis from "../../../assets/icons/UserIcon/Analysis";
import {
  ProvincialHeadDashboardMainBox, MainButton, ProvencialInternalChart, RequestTypeCard,
  MainModal, MainCheckBox,
  ProvencialExternalChart
} from "../../../components";
import { useState } from "react";
const cards = [
  {
    id: 1,
    title: "درخواست‌های در انتظار بررسی اولیه و بارگزاری گزارش ارزیابی و تعیین زمان جلسه و ارسال دعوتنامه",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "initialReview",
  },
  {
    id: 2,
    title: "درخواست‌های رفع نقص شده و نیاز به بررسی مجدد و تعیین زمان جلسه",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "defectReReview",
  },
  {
    id: 3,
    title: "درخواست‌های در انتظار بارگذاری صورتجلسه و ابلاغ نتیجه جلسه هیئت استانی به متقاضی",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "sessionMinutesUpload",
  },
  {
    id: 4,
    title: "درخواست‌های در انتظار صحت سنجی ضمانت‌نامه حسن انجام کار و بررسی کارشناس",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "taxReceiptVerification",
  },
  {
    id: 5,
    title: "درخواست‌های در انتظار صحت‌سنجی قبض مالیاتی و بررسی کارشناس",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "taxReceiptVerification",
  },

  {
    id: 6,
    title: "درخواست‌های در انتظار بررسی اطلاعات مکان کاریابی و بررسی کارشناس",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "workplaceInfoReview",
  },

  {
    id: 7,
    title: "نتایج ارزیابی حراست",
    countLabel: "تعداد مجوزها",
    count: 25,
    to: "securityEvaluationResults",
  },
  {
    id: 8,
    title: 'مجوزهای صادر شده',
    countLabel: "تعداد مجوزها",
    count: 25,
    to: "issuedLicenses",
  },
];
const columnOptions = [
  {
    label: "تعداد کل درخواست‌های کاریابی داخلی",
    value: "total_internal_requests",
  },
  {
    label: "تعداد درخواست‌های کاریابی فیزیکی",
    value: "physical_agency_requests",
  },
  {
    label: "تعداد درخواست‌های کاریابی دریایی",
    value: "marine_agency_requests",
  },
  {
    label: "تعداد درخواست‌های کاریابی الکترونیکی",
    value: "electronic_agency_requests",
  },


  {
    label: "تعداد درخواست‌های در انتظار بررسی اولیه مدارک",
    value: "pending_initial_document_review_requests",
  },
  {
    label: "تعداد درخواست‌های اعلام نقص شده",
    value: "deficient_requests",
  },
  {
    label: "تعداد درخواست‌های در انتظار بررسی قبض مالیاتی",
    value: "pending_tax_receipt_check_requests",
  },
];
const ProvincialExternalRecruitmentDashboard = () => {
  const [reportModal, setReportModal] = useState(false);
  const [selectedCols, setSelectedCols] = useState([]);
  return (
    <div className="w-full pt-[32px] px-[23px]">

      {/* <div className="w-full mt-2"><ProvincialHeadDashboardMainBox
                icon={< Analysis width = {
            24
        }
        bold = {
            3
        }
        color = {
            "#F6AE2D"
        } />}
                title={'گزارش نموداری کاریابی‌‌های خارجی استان'}
                buttonComponent={< MainButton label = "گزارش‌گیری" icon = { < Analysis color = {
                "#86BBD8"
            }  />
        } onClick={()=>setReportModal(true)}/>}
                mainComponent={< ProvencialExternalChart />}/></div>  */}
      {reportModal && (
        <MainModal
          title="گزارش‌گیری"
          big={true}
          setShowModal={setReportModal}
          text={

            <MainCheckBox
              options={columnOptions}
              selectedValues={selectedCols}
              onChange={setSelectedCols}
              column={false}
            />
          }
          modalButton={
            <div className="w-full flex justify-center gap-3 mt-6">

              <button
                onClick={() => setReportModal(false)}
                className="px-[23px] h-[48px] rounded-[5px] border-none flex justify-center items-center"
              >
                <p className="text-[16px] text-black font-IRANYekanMedium">
                  انصراف
                </p>
              </button>


              <button

                className="px-[23px] h-[48px] bg-mainOrange rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center"
              >
                <p className="text-[16px] text-white font-IRANYekanExtra">
                  دریافت گزارش
                </p>
              </button>
            </div>
          }
        />
      )}
      <div className="grid grid-cols-2 md:grid-cols-1 gap-5 mt-5">
        {cards.map((card) => (
          <RequestTypeCard key={card.id} {...card} />
        ))}
      </div>

    </div>
  )
}

export default ProvincialExternalRecruitmentDashboard;