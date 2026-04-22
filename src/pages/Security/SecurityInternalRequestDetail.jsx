import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  RequestInformationMain,
  UploadFile,
  MainButton,
  MainInput2,
  MainRadioInput,
} from "../../components";

const SecurityInternalRequestDetail = () => {
  // وضعیت نهایی که از صفحه قبل فرستاده می‌شود
  // navigate("/provincial/security/internal/1", { state: { requestStatus: "approved" } })
  const location = useLocation();
  const { requestStatus } = location.state || {}; // "approved" | "rejected" | undefined

  const isFinalized =
    requestStatus === "approved" || requestStatus === "rejected";

  // فقط وقتی نهایی نشده، از این state استفاده می‌کنیم
  const [decision, setDecision] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [rejectText, setRejectText] = useState("");

  const handleDecisionChange = (value) => {
    setDecision(value);
  };

  return (
    <>
      <div className="w-full pt-[32px] px-[23px] pb-[40px]">
        {/* چیپ وضعیت در صورت نهایی بودن */}
        {isFinalized && (
          <div className="mb-3 flex justify-start">
            <span
              className={`px-5 py-1 rounded-full text-[14px] font-IRANYekanExtra ${
                requestStatus === "approved"
                  ? "bg-mainGreen text-white"
                  : "bg-darkRed text-white"
              }`}
            >
              {requestStatus === "approved" ? "تایید شده" : "رد شده"}
            </span>
          </div>
        )}

        {/* تب‌ها و اطلاعات ثابت */}
        <RequestInformationMain />

        {/* اگر هنوز نتیجه اعلام نشده، باکس رادیو + آپلود/توضیح را نشان بده */}
        {!isFinalized && (
          <div className="mt-6 pt-6 px-[40px] mx-[0] bg-white rounded-[15px]">
            <div className="flex flex-col">
              <p className="text-[14px] md:text-[15px] font-IRANYekanExtra mb-4 text-right">
                با توجه به اطلاعات ثبت شده و مدارک و مستندات، نظر خود را ثبت
                نمایید.
              </p>

              <div className="w-full md:w-auto">
                <MainRadioInput
                  radioName="securityDecision"
                  text1="مورد تایید است"
                  text2="مورد تایید نیست"
                  value1="approved"
                  value2="rejected"
                  selectedValue={decision}
                  onChange={handleDecisionChange}
                  smallBlack={true}
                />
              </div>
            </div>

            {/* اگر مورد تایید است → آپلود فایل فرم حراست */}
            {decision === "approved" && (
              <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-4 mt-6">
                <div className="w-full md:w-[320px]">
                  <p className="font-IRANYekanBold text-[14px] mb-2">
                    بارگذاری فرم تایید حراست
                  </p>
                  <UploadFile small />
                </div>

                <div className="w-[250px] mb-[50px]">
                  <MainButton
                    label="ثبت و ارسال برای متقاضی"
                    bgColor="bg-mainOrange"
                    textColor="text-white"
                  />
                </div>
              </div>
            )}

            {/* اگر مورد تایید نیست → فیلد توضیح */}
            {decision === "rejected" && (
              <div className="flex flex-col md:flex-row md:items-end md:justify-end gap-4 mt-6">
                <div className="w-full md:w-[350px]">
                  <MainInput2
                    label="علت عدم تایید"
                    holder="دلیل عدم تایید درخواست را بنویسید"
                    value={rejectText}
                    onChange={setRejectText}
                    longText={true}
                  />
                </div>

                <div className="w-[250px] mb-[50px]">
                  <MainButton
                    label="ثبت و ارسال برای متقاضی"
                    bgColor="bg-mainOrange"
                    textColor="text-white"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default SecurityInternalRequestDetail;
