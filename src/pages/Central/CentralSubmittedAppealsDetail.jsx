// CentralSubmittedAppealsDetail.jsx
import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  RequestInformationMain,
  CentralDocumentsCheck,
  CentralMeatingDate,
} from "../../components";

const CentralSubmittedAppealsDetail = () => {
  const location = useLocation();
  const { requestStatus } = location.state || {}; // "approved" | "rejected" | undefined

  const isApproved = requestStatus === "approved";
  const isRejected = requestStatus === "rejected";

  const [isDocsFinalApproved, setIsDocsFinalApproved] = useState(false);

  return (
    <div className="w-full pt-[32px] px-[23px] pb-[40px]">
      {(isApproved || isRejected) && (
        <div className="mb-3 flex justify-start">
          <span
            className={`px-5 py-1 rounded-full text-[14px] font-IRANYekanExtra ${isApproved ? "bg-mainGreen text-white" : "bg-darkRed text-white"
              }`}
          >
            {isApproved ? "تایید شده" : "رد شده"}
          </span>
        </div>
      )}

      <div className="w-full bg-white rounded-[15px]">
        <RequestInformationMain />

        <CentralDocumentsCheck
          onFinalApproveChange={(value) => setIsDocsFinalApproved(value)}
          onMeetingConfirm={({ date, time }) => {
            console.log("زمان جلسه انتخاب شد:", date, time);
          }}
        />


        {isDocsFinalApproved && (
          <div className="mt-6">
            <CentralMeatingDate />
          </div>
        )}
      </div>
    </div>
  );
};

export default CentralSubmittedAppealsDetail;
