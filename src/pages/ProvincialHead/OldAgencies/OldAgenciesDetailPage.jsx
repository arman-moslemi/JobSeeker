import { useState ,useEffect} from "react";
import MojavezImg from "../../../assets/img/mojavez.jpg";
import { MainButton, MainInput2 } from "../../../components";
import Eye from "../../../assets/icons/UserIcon/Eye";
import { axiosReq } from "../../../commons/axiosReq";
import { Link,useLocation,useParams } from "react-router-dom";

const OldAgenciesDetailPage = () => {
  const [showPreview, setShowPreview] = useState(false);

  const [decision, setDecision] = useState("");
  const [status, setStatus] = useState("");
  const [issueDate, setIssueDate] = useState(null);
  const [expireDate, setExpireDate] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [signPreview, setSignPreview] = useState("");
  // const { state } = useLocation();
    const { id } = useParams();

  const [error, setError] = useState("");

  const handleSubmit = () => {

    if (!decision) {
      setError("لطفاً نتیجه بررسی را انتخاب کنید.");
      return;
    }

    if (decision === "approve") {
      if (!status) {
        setError("لطفاً وضعیت مجوز بعد از تایید را انتخاب کنید.");
        return;
      }
      if (!issueDate || !expireDate) {
        setError("تاریخ صدور و تاریخ انقضا را وارد کنید.");
        return;
      }
    }

    if (decision === "reject" && !rejectReason.trim()) {
      setError("علت رد درخواست را وارد کنید.");
      return;
    }

    setError("");

    const payload = {
      decision,
      status: decision === "approve" ? status : null,
      issueDate: decision === "approve" ? issueDate : null,
      expireDate: decision === "approve" ? expireDate : null,
      rejectReason: decision === "reject" ? rejectReason : null,
    };

    console.log("SEND TO API:", payload);
  };
 const loadSignatureImage = async (fileName) => {
    try {

      const res = await axiosReq(
        `expert/GetOldKaryabiImage?reqId=${id}`,
        "get"
      );

      setSignPreview(res.data.base64);

    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    loadSignatureImage();
  }, []);
  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">

        <div className="w-[40%] minxl:w-[60%] h800:w-[98%] mx-auto block">
          <img src={signPreview} className="w-full rounded-[10px]" alt="" />
          <div className="w-[180px] block mx-auto mt-4">
            <MainButton
              label={"مشاهده مجوز"}
              icon={<Eye stroke="#fff" />}
              onClick={() => setShowPreview(true)}
            />
          </div>
        </div>


        <div className="w-full mt-10 border border-[#E0E0E0] rounded-[12px] p-5">
          <p className="font-IRANYekanBold text-[17px] p365:text-[15px] mb-4">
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
                      checked={status === "active"}
                      onChange={() => setStatus("active")}
                    />
                    <span className="mr-2 text-[14px] font-IRANYekanMedium">
                      تایید منقضی شده
                    </span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      className="w-[16px] h-[16px]"
                      checked={status === "expired"}
                      onChange={() => setStatus("expired")}
                    />
                    <span className="mr-2 text-[14px] font-IRANYekanMedium">
                      تایید ابطال شده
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
                      تایید تعلیق شده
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
                      تایید فعال
                    </span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <MainInput2
                  label="تاریخ صدور مجوز"
                  date
                  value={issueDate}
                  onChange={setIssueDate}
                />
                <MainInput2
                  label="تاریخ انقضای مجوز"
                  date
                  value={expireDate}
                  onChange={setExpireDate}
                />
              </div>
            </div>
          )}

          {decision === "reject" && (
            <div className="mt-4">
              <MainInput2
                label="علت رد درخواست"
                longText
                holder="علت رد این مجوز را به صورت کامل توضیح دهید..."
                onChange={(e) => setRejectReason(e.target ? e.target.value : e)}
              />
            </div>
          )}

          {error && (
            <p className="text-[13px] text-[#f70d1a] font-IRANYekanBold mt-2">
              {error}
            </p>
          )}

          <div className="w-full flex xs:flex-col-reverse justify-center gap-3 mt-6">
            <button
              onClick={() => {
                setDecision("");
                setStatus("");
                setIssueDate(null);
                setExpireDate(null);
                setRejectReason("");
                setError("");
              }}
              className="px-[24px]  h-[44px] rounded-[6px] border border-mainBlue flex items-center justify-center"
            >
              <span className="text-[14px] text-mainBlue font-IRANYekanMedium">
                انصراف
              </span>
            </button>

            <div className="w-fit xs:w-full">
              <MainButton label={<div className="text-[18px] p365:text-[14px]">ثبت و ارسال برای متقاضی</div>} onClick={handleSubmit} />
            </div>
          </div>
        </div>
      </div>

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
            <img
              src={MojavezImg}
              alt="مجوز"
              className="w-full h-auto rounded-[8px] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default OldAgenciesDetailPage;
