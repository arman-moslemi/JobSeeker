import { RequestInformationMain, InitialReview, DefectReReview, TaxReceiptVerification, WorkplaceInfoReview } from "../../../components";
import { useParams } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import { axiosReq } from "../../../commons/axiosReq";




const SecurityEvaluationResultsTest = ({ requestId }) => (
    <div className="p-4">

    </div>
);

// ... به همین شکل برای بقیه نوع‌ها، اگر خواستی
const detailComponentsByType = {
    initialReview: InitialReview,
    defectReReview: InitialReview,
    taxReceiptVerification: TaxReceiptVerification,
    workplaceInfoReview: WorkplaceInfoReview,
    sessionMinutesUpload: DefectReReview,
    securityEvaluationResults: SecurityEvaluationResultsTest,
    // بقیه typeها رو هم هر وقت خواستی اضافه می‌کنی
};

const ProvencialInternalInitialReviewDetail = () => {
    const { requestType, requestId } = useParams();
    const isDakheli = requestType?.startsWith("D") || false;

    const [data1, setData1] = useState(null);
    const [data2, setData2] = useState(null);
    const [data3, setData3] = useState(null);
    const [data4, setData4] = useState(null);
    const [data5, setData5] = useState(null);
    const [data6, setData6] = useState(null);


    useEffect(() => {
        getData();
        getData2();
        getData3();
        getData4();
        getData5();
        getData6();
    }, []);


    const getData = async () => {
        try {
            const res = await axiosReq("expert/GetInfoRequest?editId=" + requestId, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                console.log(res.data);
                setData1(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getData2 = async () => {
        try {
            const res = await axiosReq(`request/additional/${requestId}`, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                console.log(res.data);
                setData2(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getData3 = async () => {
        try {
            const res = await axiosReq(`request/job/${requestId}`, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                console.log(res.data);
                setData3(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getData4 = async () => {
        try {
            const res = await axiosReq(`request/karyabiReq/${requestId}`, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                console.log(res.data);
                setData4(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getData5 = async () => {
        try {
            const res = await axiosReq(`request/des/${requestId}`, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                console.log(res.data);
                setData5(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getData6 = async () => {
        try {
            const res = await axiosReq(`request/file/${requestId}`, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                console.log(res.data);
                setData6(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };


    // بر اساس نوع درخواست، کامپوننت مناسب رو انتخاب می‌کنیم
    const DetailComponent =
        detailComponentsByType[requestType] || DefectReReview;

    return (
        <div className="w-full pt-[32px] px-[23px]">
            <div className="w-full bg-white rounded-[15px] pb-[50px]">
                {/* این کامپوننت همیشه ثابت می‌مونه */}
                <RequestInformationMain isDakheli={isDakheli} data1={data1} data2={data2} data3={data3} data4={data4} data5={data5} data6={data6} />
            </div>
            <div className="w-full bg-white rounded-[15px] py-[25px] mt-9">
                {/* این بخش زیرش بر اساس requestType عوض میشه */}
                {requestType === "K010" || requestType === "D010" ?
                    <InitialReview />
                    : null
                }
            </div>
        </div>
    );
};

export default ProvencialInternalInitialReviewDetail;



