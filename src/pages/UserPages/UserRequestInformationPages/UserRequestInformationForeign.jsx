import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../../../components";
import Date from '../../../assets/icons/UserIcon/Date';
import { axiosReq } from "../../../commons/axiosReq";
import * as Yup from "yup";
import { useFormik } from "formik";
import moment from 'jalali-moment';
import { OrbitProgress } from 'react-loading-indicators';



const UserRequestInformationForeign = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
    };
    const savedView = getCookie("requestView");

    const mainListSchema = Yup.object({
        jobTitle: Yup.string().required("این فیلد الزامی است"),
        // jobPosition: Yup.object().required("این فیلد الزامی است"),
        servicePlace: Yup.string().required("این فیلد الزامی است"),
        servicePlaceType: Yup.string().required("این فیلد الزامی است"),
        startDate: Yup.string().required("این فیلد الزامی است"),
        endDate: Yup.string().required("این فیلد الزامی است"),
        busyWorking: Yup.boolean(),
    });
    const mainListFormik = useFormik({
        initialValues: {
            khCompanyName: "",
            khIssuedIn: "",
            khCity: "",
            khProvince: "",
            khModirName: "",
            khModirFamily: "",
            khModirFatherNameEng: "",
            khModirName: "",
            busyWorking: false,
        },
        validationSchema: mainListSchema,
        onSubmit: async (values) => {
            try {
                const payload = {
                    title: values.jobTitle,
                    locName: values.servicePlace,
                    noeShoghlCo: values.servicePlaceType,
                    startDate: values.startDate,
                    endDate: values.endDate,
                    workedNow: values.busyWorking,
                    // yechi: values.jobPosition,
                };

                console.log("SEND =>", payload);
                const res = await axiosReq(
                    `request/job/${savedView}`,
                    // "put",
                    "post",
                    payload
                );

                if ((res?.status === 200 || res?.status === 204)) {
                    navigate("/user/requestInformation/employment");
                } else {
                    console.warn("Unexpected API structure:", res);
                }
            } catch (err) {
                console.error("❌ Error fetching alerts:", err);
            }
        },
    });

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                setLoading(true)
                const url = `request/job/${savedView}`;
                const res = await axiosReq(url, "get");


                if (res?.status === 200 || res?.status === 204) {
                    const d = res.data.data;

                    // مقادیر را از پاسخ API استخراج کن
                    mainListFormik.setValues({
                        jobTitle: d?.title || "",
                        servicePlace: d?.locName || "",
                        servicePlaceType: d?.noeShoghlCo || "",
                        startDate: d?.startDate || "",
                        endDate: d?.endDate || "",

                        busyWorking: d?.workedNow ?? false,
                    });
                    setLoading(false)
                    // mainListFormik.setFieldValue("endDate", d?.endDate || "");
                }
                setLoading(false)

            } catch (error) {
                setLoading(false)

                console.error("❌ error fetching job data:", error);
            }
        };

        fetchInitialData();
    }, [savedView]);


    return (
        !loading ?
            <div className="w-full pb-[96px] pt-[40px] px-[100px] z940:px-[25px] grid grid-cols-12 minxl:grid-cols-8 sm:grid-cols-4 h800: gap-3">
                <div className="col-span-4 minxl:col-span-2 sm:col-span-3 mt-[25px]">
                    <MainInput2
                        label={'عنوان و سمت شغل قبلی'}
                        value={mainListFormik.values.jobTitle}
                        onChange={e => mainListFormik.setFieldValue("jobTitle", e.target.value)}
                        onBlur={() => mainListFormik.setFieldTouched("jobTitle", true)}
                        error={mainListFormik.touched.jobTitle && mainListFormik.errors.jobTitle}
                        holder={'مثلا تدریس زبان انگلیسی'}
                    />
                </div>
                <div className="col-span-4 minxl:col-span-2 sm:col-span-3 mt-[25px]">
                    <MainInput2
                        label={'نام محل خدمت'}
                        value={mainListFormik.values.servicePlace}
                        onChange={e => mainListFormik.setFieldValue("servicePlace", e.target.value)}
                        onBlur={() => mainListFormik.setFieldTouched("servicePlace", true)}
                        error={mainListFormik.touched.servicePlace && mainListFormik.errors.servicePlace}
                        holder={'مثلا موسسه زبان نیکو'}
                    />
                </div>

                <div className='col-span-11 minxl:col-span-5 sm:col-span-3 mt-[38px] flex xs:flex-col-reverse xs:items-end justify-end items-center'>
                    <button onClick={() => navigate("/user/requestInformation/additional")} className='h-[48px] px-[26px] xs:ml-0 xs:mt-2 rounded-[5px] bg-lightBlue shadow-mainBlueButtonShadow ml-2'>
                        <p className='text-[18px] text-white font-IRANYekanExtra'>گام قبلی</p>
                    </button>
                    <button onClick={mainListFormik.handleSubmit} className='h-[48px] q339:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                        <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و رفتن به گام بعدی</p>
                    </button>
                </div>

            </div>
            : <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
    )
}

export default UserRequestInformationForeign;