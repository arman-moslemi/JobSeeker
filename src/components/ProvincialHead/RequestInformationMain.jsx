import { useState } from "react";
import { RequesInformationTopBar,RequestInformationAdditionalPage,RequestInformationPersonalPage,
  RequestInformationJobPage,RequestInformationEmploymentPage, 
  RequestInformationUploadDocumentsPage} from "../../components";

const RequestInformationMain = () => {
  // 👇 تب پیش‌فرض
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="w-full pt-[32px] px-[23px]">
      <div className="w-full bg-white rounded-[15px]">
        {/* تب‌بار، کنترل شده با state */}
        <RequesInformationTopBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* محتوای تب‌ها، فعلاً تستی */}
        <div className="p-4">
          {activeTab === "personal" && (
            <RequestInformationPersonalPage/>
          )}

          {activeTab === "additional" && (
            <RequestInformationAdditionalPage/>
          )}

          {activeTab === "job" && (
            <RequestInformationJobPage/>
          )}

          {activeTab === "employment" && (
            <RequestInformationEmploymentPage/>
          )}

          {activeTab === "uploadDocuments" && (
            <RequestInformationUploadDocumentsPage/>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestInformationMain;
