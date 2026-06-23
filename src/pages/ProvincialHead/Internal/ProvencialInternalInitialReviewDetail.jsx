import { RequestInformationMain, InitialReview, DefectReReview, TaxReceiptVerification, WorkplaceInfoReview } from "../../../components";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import { axiosReq } from "../../../commons/axiosReq";
import Cookies from "universal-cookie";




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

const ProvencialInternalInitialReviewDetail = ({ mainRole }) => {
    const { requestType, requestId } = useParams();
    const isDakheli = requestType?.startsWith("D") || false;
    const navigate = useNavigate();
    const cookies = new Cookies();
    const role2 = cookies.get("Role");

    const [data1, setData1] = useState(null);
    const [data2, setData2] = useState(null);
    const [data3, setData3] = useState(null);
    const [data4, setData4] = useState(null);
    const [data5, setData5] = useState(null);
    const [data6, setData6] = useState(null);

    const [approveDate, setApproveDate] = useState("");
    const [approveTime, setApproveTime] = useState("");
    const [rejectText, setRejectText] = useState("");
    const [files, setFiles] = useState();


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

    const formattedTime = `${String(approveTime.hour).padStart(2, "0")}:${String(approveTime.minute).padStart(2, "0")}`;
    const dateTime = `${approveDate}T${formattedTime}`;

    const dashboardPath =
        mainRole === "central"
            ? "/central/submittedAppeals"
            : mainRole === "daryayi"
                ? `/daryayi/request/${requestType}`
                : `/provincial/request/${requestType}`;

    const handleApprove = async () => {
        try {
            const payload = {
                idMoteghazi: requestId,
                dateLetter: dateTime === "Tundefined:undefined" ? "" : dateTime,
                file: files ? files : "",
                txtInfo: "",
            };

            const res = await axiosReq("status/Approve", "post", payload);
            if (res?.status === 200 || res?.status === 201) {
                alert("عملیات با موفقیت انجام شد");

                navigate(dashboardPath);
            }

            console.log("success:", res);
        } catch (err) {
            console.error("error:", err);
        }
    };
    const handleHerasatApprove = async () => {
        try {
            const payload = {
                idMoteghazi: requestId,
                dateLetter: "",
                file: "",
                txtInfo: "",
            };

            const res = await axiosReq("status/HerasatApprove", "post", payload);
            if (res?.status === 200 || res?.status === 201) {
                alert("عملیات با موفقیت انجام شد");

                navigate(`/security/request/${requestType}`);
            }

            console.log("success:", res);
        } catch (err) {
            console.error("error:", err);
        }
    };
    const handleMarkaziApprove = async () => {
        try {
            const payload = {
                idMoteghazi: requestId,
                textInfo: "",
                type: true,
            };

            const res = await axiosReq("status/MarkaziRadNazar", "post", payload);
            if (res?.status === 200 || res?.status === 201) {
                alert("عملیات با موفقیت انجام شد");

                navigate(dashboardPath);
            }

            console.log("success:", res);
        } catch (err) {
            console.error("error:", err);
        }
    };
    const handleReject = async () => {
        try {
            const payload = {
                idMoteghazi: requestId,
                userMessage: rejectText,
                info: rejectText,
                file: files,
            };

            const res = await axiosReq("status/Reject", "post", payload);
            if (res?.status === 200 || res?.status === 201) {
                alert("عملیات با موفقیت انجام شد");

                navigate(dashboardPath);
            }

            console.log("success:", res);
        } catch (err) {
            console.error("error:", err);
        }
    };
    const handleHerasatReject = async () => {
        try {
            const payload = {
                idMoteghazi: requestId,
                userMessage: rejectText,
                info: rejectText,
                file: "",
                letterNumber: "",
            };

            const res = await axiosReq("status/HerasatReject", "post", payload);
            if (res?.status === 200 || res?.status === 201) {
                alert("عملیات با موفقیت انجام شد");

                navigate(`/security/request/${requestType}`);
            }

            console.log("success:", res);
        } catch (err) {
            console.error("error:", err);
        }
    };
    const handleMarkaziReject = async () => {
        try {
            const payload = {
                idMoteghazi: requestId,
                textInfo: rejectText,
                type: false,
            };

            const res = await axiosReq("status/MarkaziRadNazar", "post", payload);
            if (res?.status === 200 || res?.status === 201) {
                alert("عملیات با موفقیت انجام شد");

                navigate(dashboardPath);
            }

            console.log("success:", res);
        } catch (err) {
            console.error("error:", err);
        }
    };


    // بر اساس نوع درخواست، کامپوننت مناسب رو انتخاب می‌کنیم
    const DetailComponent =
        detailComponentsByType[requestType] || DefectReReview;

    return (
        <div className="w-full pt-[32px] px-[23px]">
            <div className="w-full bg-white rounded-[15px] pb-[50px]">
                {/* این کامپوننت همیشه ثابت می‌مونه */}
                <RequestInformationMain requestType={requestType} isDakheli={isDakheli} data1={data1} data2={data2} data3={data3} data4={data4} data5={data5} data6={data6} />
            </div>

            {mainRole === "admin" ? null : mainRole === "security" ?
                <div className="w-full bg-white rounded-[15px] py-[25px] mt-9">
                    {/* این بخش زیرش بر اساس requestType عوض میشه */}
                    {
                        requestType === "K050" || requestType === "D050" || requestType === "D065" || requestType === "D070" || requestType === "D052" ?
                            <InitialReview level={4} handleApprove={handleHerasatApprove} handleReject={handleHerasatReject} rejectText={rejectText} setRejectText={setRejectText} />
                            : null
                    }
                </div>
                : mainRole === "central" ?
                    <div className="w-full bg-white rounded-[15px] py-[25px] mt-9">
                        {/* این بخش زیرش بر اساس requestType عوض میشه */}
                        {
                            requestType === "K991" || requestType === "D991" ?
                                <InitialReview level={6} handleApprove={handleMarkaziApprove} handleReject={handleMarkaziReject} rejectText={rejectText} setRejectText={setRejectText} files={files} setFiles={setFiles} />

                                : null
                        }
                    </div>
                    :
                    mainRole === "daryayi" ?
                        <div className="w-full bg-white rounded-[15px] py-[25px] mt-9">
                            {/* این بخش زیرش بر اساس requestType عوض میشه */}
                            {
                                requestType === "D035" ?
                                    <InitialReview level={5} handleApprove={handleApprove} handleReject={handleReject} rejectText={rejectText} setRejectText={setRejectText} />

                                    : null
                            }
                        </div>
                        :
                        role2 === "ExpertOstan" ?
                            <div className="w-full bg-white rounded-[15px] py-[25px] mt-9">
                                {
                                    requestType === "K010" || requestType === "D010" ?
                                        <InitialReview handleApprove={handleApprove} handleReject={handleReject} data={data6} approveDate={approveDate} setApproveDate={setApproveDate} approveTime={approveTime} setApproveTime={setApproveTime} rejectText={rejectText} setRejectText={setRejectText} />
                                        : requestType === "K040" || requestType === "D040" ?
                                            <DefectReReview handleApprove={handleApprove} handleReject={handleReject} rejectText={rejectText} setRejectText={setRejectText} files={files} setFiles={setFiles} />
                                            : requestType === "K052" || requestType === "D052" ?
                                                <WorkplaceInfoReview handleApprove={handleApprove} data={data4} handleReject={handleReject} rejectText={rejectText} setRejectText={setRejectText} />
                                                : requestType === "K060" ?
                                                    <InitialReview level={2} handleApprove={handleApprove} handleReject={handleReject} data={data6} rejectText={rejectText} setRejectText={setRejectText} />
                                                    : requestType === "K070" || requestType === "D070" ?
                                                        <InitialReview level={3} handleApprove={handleApprove} handleReject={handleReject} data={data6} rejectText={rejectText} setRejectText={setRejectText} />
                                                        : null
                                }
                            </div>
                            :
                            // <div className="w-full bg-white rounded-[15px] py-[25px] mt-9">

                            //     {
                            //         requestType === "K040" || requestType === "D040" ?
                            //             <DefectReReview handleApprove={handleApprove} handleReject={handleReject} rejectText={rejectText} setRejectText={setRejectText} files={files} setFiles={setFiles} />
                            //             : requestType === "K052" || requestType === "D052" ?
                            //                 <WorkplaceInfoReview handleApprove={handleApprove} data={data4} handleReject={handleReject} rejectText={rejectText} setRejectText={setRejectText} />
                            //                 : requestType === "K060" ?
                            //                     <InitialReview level={2} handleApprove={handleApprove} handleReject={handleReject} data={data6} rejectText={rejectText} setRejectText={setRejectText} />
                            //                     : requestType === "K070" || requestType === "D070" ?
                            //                         <InitialReview level={3} handleApprove={handleApprove} handleReject={handleReject} data={data6} rejectText={rejectText} setRejectText={setRejectText} />
                            //                         : null
                            //     }
                            // </div>
                            null
            }
        </div>
    );
};

export default ProvencialInternalInitialReviewDetail;



