import { useState } from "react";
import {
  RequesInformationTopBar, RequestInformationAdditionalPage, RequestInformationPersonalPage,
  RequestInformationJobPage, RequestInformationEmploymentPage,
  RequestInformationUploadDocumentsPage, RequestInformationFormPage,
} from "../../components";

const RequestInformationMain = ({ requestType, isDakheli, data1, data2, data3, data4, data5, data6 }) => {
  // 👇 تب پیش‌فرض
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="w-full pt-[32px] px-[23px]">
      <div className="w-full bg-white rounded-[15px]">
        {/* تب‌بار، کنترل شده با state */}
        <RequesInformationTopBar
          isDakheli={isDakheli}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* محتوای تب‌ها، فعلاً تستی */}
        <div className="p-4">
          {activeTab === "personal" && (
            <RequestInformationPersonalPage data={data1} />
          )}

          {activeTab === "additional" && (
            <RequestInformationAdditionalPage data={data2} />
          )}

          {activeTab === "job" && (
            <RequestInformationJobPage data={data3} />
          )}

          {activeTab === "employment" && (
            <RequestInformationEmploymentPage data={data4} />
          )}

          {activeTab === "form" && (
            <RequestInformationFormPage data={data5} />
          )}

          {activeTab === "uploadDocuments" && (
            <RequestInformationUploadDocumentsPage data={data6} requestType={requestType} />
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestInformationMain;
