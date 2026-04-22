import { RequestInformationMain,InitialReview,DefectReReview,TaxReceiptVerification, WorkplaceInfoReview } from "../../../components";
import { useParams } from "react-router-dom";

  

  
  const SecurityEvaluationResultsTest = ({ requestId }) => (
    <div className="p-4">
  
    </div>
  );
  
  // ... به همین شکل برای بقیه نوع‌ها، اگر خواستی
  const detailComponentsByType = {
    initialReview: InitialReview,
    defectReReview: InitialReview,
    taxReceiptVerification: TaxReceiptVerification,
    workplaceInfoReview : WorkplaceInfoReview,
    sessionMinutesUpload: DefectReReview,
    securityEvaluationResults: SecurityEvaluationResultsTest,
    // بقیه typeها رو هم هر وقت خواستی اضافه می‌کنی
  };
  
  const ProvencialInternalInitialReviewDetail = () => {
    const { requestType, requestId } = useParams();
  
    // بر اساس نوع درخواست، کامپوننت مناسب رو انتخاب می‌کنیم
    const DetailComponent =
      detailComponentsByType[requestType] || InitialReview;
  
    return (
      <div className="w-full pt-[32px] px-[23px]">
        <div className="w-full bg-white rounded-[15px] pb-[50px]">
          {/* این کامپوننت همیشه ثابت می‌مونه */}
          <RequestInformationMain />
  
          {/* این بخش زیرش بر اساس requestType عوض میشه */}
          <DetailComponent requestId={requestId} />
        </div>
      </div>
    );
  };

export default ProvencialInternalInitialReviewDetail;



