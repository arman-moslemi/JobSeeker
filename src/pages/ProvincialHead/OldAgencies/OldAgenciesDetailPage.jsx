import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { MainButton, MainInput2 } from "../../../components";
import Eye from "../../../assets/icons/UserIcon/Eye";
import { axiosReq } from "../../../commons/axiosReq";
const licenseTypeOptions = [
  { id: 1, name: "صدور" },
  { id: 2, name: "تمدید" },

  { id: 7, name: "سایر" },
];
const OldAgenciesDetailPage = () => {
  const { id, code } = useParams();
  const { state } = useLocation();

  const [showPreview, setShowPreview] = useState(false);
  const [signPreview, setSignPreview] = useState("");

  const [submitLoading, setSubmitLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);

  // state های فرم
  const [decision, setDecision] = useState(""); // approve | reject
  const [status, setStatus] = useState(""); // active | expired | revoked | suspended
  const [issueDate, setIssueDate] = useState(""); // string شمسی
  const [expireDate, setExpireDate] = useState(""); // string شمسی
  const [rejectReason, setRejectReason] = useState("");
  const [other, setOther] = useState("");
  console.log(88)
  console.log(state)

  // داده‌های صفحه قبلی
  const fid = state?.id ?? Number(id);
  // const idUser = state?.idUser ?? state?.IdUser ?? null;
  const rtype = state?.rtype ?? state?.Rtype ?? null;
  const vaziatCodeFromPrev =
    state?.code ?? null;

  // اگر خواستی از صفحه قبلی مقدار اولیه فرم هم بگیری
  useEffect(() => {
    if (state?.issueDate) setIssueDate(state.issueDate);
    if (state?.issueExpiration) setExpireDate(state.issueExpiration);
  }, [state]);

  // گرفتن تصویر مجوز
  const loadSignatureImage = async () => {
    try {
      setImageLoading(true);
      const res = await axiosReq(
        `expert/GetOldKaryabiImage?reqId=${state.id}`,
        "get"
      );
      setSignPreview(res?.data?.data || "");
    } catch (err) {
      console.log(err);
    } finally {
      setImageLoading(false);
    }
  };

  useEffect(() => {
    loadSignatureImage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // مپ وضعیت UI به کد مورد نیاز بک‌اند
  // اگر کدهای واقعی سیستم شما فرق دارد، فقط این بخش را اصلاح کن
  const statusToApiValue = {
    active: 1,
    expired: 2,
    revoked: 3,
    suspended: 4,
  };

  const resetForm = () => {
    setDecision("");
    setStatus("");
    setIssueDate("");
    setExpireDate("");
    setRejectReason("");
    setError("");
  };

  const handleSubmit = async () => {
    if (!decision) {
      setError("لطفاً نتیجه بررسی را انتخاب کنید.");
      return;
    }

    if (!fid) {
      setError("شناسه پرونده (Fid) مشخص نیست.");
      return;
    }

    // if (idUser == null) {
    //   setError("شناسه کاربر (IdUser) از صفحه قبلی دریافت نشد.");
    //   return;
    // }

    // if (rtype == null) {
    //   setError("نوع درخواست (Rtype) از صفحه قبلی دریافت نشد.");
    //   return;
    // }

    if (decision === "approve") {
      if (!issueDate) {
        setError("لطفاً تاریخ صدور مجوز را وارد کنید.");
        return;
      }

      if (!expireDate) {
        setError("لطفاً تاریخ انقضای مجوز را وارد کنید.");
        return;
      }
    }

    if (decision === "reject" && !rejectReason.trim()) {
      setError("لطفاً علت رد درخواست را وارد کنید.");
      return;
    }

    setError("");

    const payload = {
      // IdUser: idUser,
      Fid: fid,
      // Rtype: rtype,

      // اگر کاربر در تایید یک وضعیت انتخاب کرد، همان را بفرست
      // اگر انتخاب نکرد یا در حالت رد بود، از صفحه قبلی بفرست
      // و اگر نبود null بفرست
      Status:
        decision === "approve"
          ? status
            ? statusToApiValue[status]
            : vaziatCodeFromPrev ?? null
          : vaziatCodeFromPrev ?? null,

      // طبق گفته شما، تاریخ‌ها شمسی هستند و string فرستاده می‌شوند
      IssueDate: decision === "approve" ? issueDate : "",
      IssueExpiration: decision === "approve" ? expireDate : "",

      // در رد، علت رد را بفرست
      Description: decision === "reject" ? rejectReason.trim() : "",
      Rtype: selectedLicenseType,
      ReqTypeDescription: other
    };

    try {
      setSubmitLoading(true);

      const res = await axiosReq("g4b/OldG4bRequest", "post", payload);

      console.log("OldG4bRequest success:", res);

      // اگر toast دارید:
      // toast.success(res?.data?.message || "درخواست با موفقیت ثبت شد");

      resetForm();
    } catch (err) {
      console.log(err);
      setError(
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        "خطا در ثبت اطلاعات. لطفاً دوباره تلاش کنید."
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">
        {/* تصویر مجوز */}
        <div className="w-[40%] minxl:w-[60%] h800:w-[98%] mx-auto block">
          {imageLoading ? (
            <div className="w-full h-[260px] rounded-[10px] bg-gray-100 animate-pulse" />
          ) : signPreview ? (
            <img src={signPreview} className="w-full rounded-[10px]" alt="مجوز" />
          ) : (
            <div className="w-full h-[260px] rounded-[10px] bg-gray-100 flex items-center justify-center text-[14px] text-gray-500">
              تصویری برای نمایش وجود ندارد
            </div>
          )}

          <div className="w-[180px] block mx-auto mt-4">
            <MainButton
              label={"مشاهده مجوز"}
              icon={<Eye stroke="#fff" />}
              onClick={() => setShowPreview(true)}
              disabled={!signPreview}
            />
          </div>
        </div>

        {/* اطلاعات اولیه از صفحه قبل */}
        {/* <div className="w-full mt-10 border border-[#E0E0E0] rounded-[12px] p-5">
          <p className="font-IRANYekanBold text-[16px] mb-4">
            اطلاعات پرونده
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px]">
            <div>
              <span className="font-IRANYekanBold">Fid:</span>{" "}
              <span>{fid ?? "-"}</span>
            </div>
        
            <div>
              <span className="font-IRANYekanBold">Rtype:</span>{" "}
              <span>{selectedLicenseType ?? "-"}</span>
            </div>
            <div>
              <span className="font-IRANYekanBold">VaziatCode:</span>{" "}
              <span>{vaziatCodeFromPrev ?? "-"}</span>
            </div>
          </div>
        </div> */}

        {/* فرم تصمیم */}
        {state.code ?
          null
          :
          <div className="w-full mt-8 border border-[#E0E0E0] rounded-[12px] p-5">
            <p className="font-IRANYekanBold text-[17px] p365:text-[15px] mb-5">
              نتیجه بررسی مجوز قدیمی
            </p>

            <div className="flex flex-wrap gap-6 mb-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  className="w-[18px] h-[18px]"
                  checked={decision === "approve"}
                  onChange={() => setDecision("approve")}
                />
                <span className="mr-2 font-IRANYekanBold text-[15px]">
                  تایید مجوز
                </span>
              </label>

              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  className="w-[18px] h-[18px]"
                  checked={decision === "reject"}
                  onChange={() => setDecision("reject")}
                />
                <span className="mr-2 font-IRANYekanBold text-[15px]">
                  رد مجوز
                </span>
              </label>
            </div>

            {decision === "approve" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="font-IRANYekanBold text-[15px] mb-3">
                    وضعیت مجوز بعد از تایید
                  </p>

                  <div className="flex flex-col gap-2">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        className="w-[16px] h-[16px]"
                        checked={status === "expired"}
                        onChange={() => setStatus("expired")}
                      />
                      <span className="mr-2 text-[14px] font-IRANYekanMedium">
                        تایید منقضی شده
                      </span>
                    </label>

                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        className="w-[16px] h-[16px]"
                        checked={status === "revoked"}
                        onChange={() => setStatus("revoked")}
                      />
                      <span className="mr-2 text-[14px] font-IRANYekanMedium">
                        تایید ابطال شده
                      </span>
                    </label>

                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        className="w-[16px] h-[16px]"
                        checked={status === "suspended"}
                        onChange={() => setStatus("suspended")}
                      />
                      <span className="mr-2 text-[14px] font-IRANYekanMedium">
                        تایید تعلیق شده
                      </span>
                    </label>

                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        className="w-[16px] h-[16px]"
                        checked={status === "active"}
                        onChange={() => setStatus("active")}
                      />
                      <span className="mr-2 text-[14px] font-IRANYekanMedium">
                        تایید فعال
                      </span>
                    </label>
                  </div>

                  {/* <p className="text-[12px] text-gray-500 mt-3">
                  اگر وضعیتی انتخاب نشود، همان vaziatCode صفحه قبلی یا null ارسال می‌شود.
                </p> */}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">

                    <MainInput2
                      label="تاریخ صدور مجوز"
                      date
                      value={issueDate}
                      onChange={setIssueDate}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">

                    <MainInput2
                      label="تاریخ انقضای مجوز"
                      date
                      value={expireDate}
                      onChange={setExpireDate}
                    />
                  </div>
                  <div className="w-[200px]">
                    <MainInput2
                      label="نوع مجوز"
                      listBox
                      listItems={licenseTypeOptions}
                      listBoxHolder="..."
                      onChange={(e) => setSelectedLicenseType(e.id)}
                    />
                  </div>
                  {selectedLicenseType == 7 && (
                    <div className="mt-4">
                      <MainInput2
                        label="توضیح سایر"
                        longText
                        holder=""
                        value={other}
                        onChange={(e) =>
                          setOther(e?.target ? e.target.value : e)
                        }
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {decision === "reject" && (
              <div className="mt-4">
                <MainInput2
                  label="علت رد درخواست"
                  longText
                  holder="علت رد این مجوز را به صورت کامل توضیح دهید..."
                  value={rejectReason}
                  onChange={(e) =>
                    setRejectReason(e?.target ? e.target.value : e)
                  }
                />
              </div>
            )}

            {error && (
              <p className="text-[13px] text-[#f70d1a] font-IRANYekanBold mt-4">
                {error}
              </p>
            )}

            <div className="w-full flex xs:flex-col-reverse justify-center gap-3 mt-8">
              <button
                onClick={resetForm}
                className="px-[24px] h-[44px] rounded-[6px] border border-mainBlue flex items-center justify-center"
                disabled={submitLoading}
              >
                <span className="text-[14px] text-mainBlue font-IRANYekanMedium">
                  انصراف
                </span>
              </button>

              <div className="w-fit xs:w-full">
                <MainButton
                  label={
                    <div className="text-[18px] p365:text-[14px]">
                      {submitLoading ? "در حال ارسال..." : "ثبت و ارسال برای متقاضی"}
                    </div>
                  }
                  onClick={handleSubmit}
                  disabled={submitLoading}
                />
              </div>
            </div>
          </div>
        }

      </div>

      {/* مودال پیش‌نمایش */}
      {showPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex justify-center items-center"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="relative bg-white rounded-[12px] p-4 max-w-4xl w-[90%]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPreview(false)}
              className="absolute top-3 left-3 w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-[18px] hover:bg-gray-100"
            >
              ×
            </button>

            {signPreview ? (
              <img
                src={signPreview}
                alt="مجوز"
                className="w-full h-auto rounded-[8px] object-contain"
              />
            ) : (
              <div className="w-full h-[300px] flex items-center justify-center text-gray-500">
                تصویری برای نمایش وجود ندارد
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default OldAgenciesDetailPage;
