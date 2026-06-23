import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../../../components";
import Date from '../../../assets/icons/UserIcon/Date';
import { axiosReq } from "../../../commons/axiosReq";
import * as Yup from "yup";
import { useFormik } from "formik";
import moment from 'jalali-moment';
import { OrbitProgress } from 'react-loading-indicators';
import Cookies from "universal-cookie";



const UserRequestInformationJobPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [userVaziatCoo, setUserVaziatCoo] = useState("");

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
        endDate: Yup.string().when("busyWorking", {
            is: false, // اگر مشغول به کار نیست
            then: (schema) => schema.required("این فیلد الزامی است"),
            otherwise: (schema) => schema.notRequired(), // وقتی busyWorking = true باشد
        }),
        busyWorking: Yup.boolean(),
    });
    // const [mainListForm, setMainListForm] = useState({
    //     jobTitle: "",
    //     // jobPosition: "",
    //     servicePlace: "",
    //     servicePlaceType: "",
    //     startDate: "",
    //     endDate: "",
    //     busyWorking: "",
    // });
    const mainListFormik = useFormik({
        initialValues: {
            jobTitle: "",
            servicePlace: "",
            servicePlaceType: "",
            startDate: "",
            endDate: "",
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
        const cookies = new Cookies();
        setUserVaziatCoo(cookies.get("userVaziatCo"));
    }, []);

    const isDisable = ![null, "D000", "K000", "D91", "K91"].includes(userVaziatCoo);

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
            <div className="w-full pb-[96px] pt-[40px] px-[100px] z940:px-[25px] grid grid-cols-11 minxl:grid-cols-5 sm:grid-cols-3 h800: gap-3">
                <div className="col-span-7 minxl:col-span-2 sm:col-span-3 mt-[25px]">
                    <MainInput2
                        label={'عنوان و سمت شغل قبلی'}
                        necessary
                        value={mainListFormik.values.jobTitle}
                        onChange={e => mainListFormik.setFieldValue("jobTitle", e.target.value)}
                        onBlur={() => mainListFormik.setFieldTouched("jobTitle", true)}
                        error={mainListFormik.touched.jobTitle && mainListFormik.errors.jobTitle}
                        holder={'مثلا تدریس زبان انگلیسی'}
                        disable={isDisable}
                    />
                </div>
                {/* <div className="col-span-3 minxl:col-span-3 mt-[25px]">
                <MainInput2
                    label={'سمت شغل قبلی'}
                    value={mainListFormik.values.jobPosition}
                    onChange={e => mainListFormik.setFieldValue("jobPosition", e.target.value)}
                    onBlur={() => mainListFormik.setFieldTouched("jobPosition", true)}
                    error={mainListFormik.touched.jobPosition && mainListFormik.errors.jobPosition}
                    holder={'مثلا دبیر'}
                />
            </div> */}
                <div className="col-span-4 minxl:col-span-2 sm:col-span-3 mt-[25px]">
                    <MainInput2
                        label={'نام محل خدمت'}
                        necessary
                        value={mainListFormik.values.servicePlace}
                        onChange={e => mainListFormik.setFieldValue("servicePlace", e.target.value)}
                        onBlur={() => mainListFormik.setFieldTouched("servicePlace", true)}
                        error={mainListFormik.touched.servicePlace && mainListFormik.errors.servicePlace}
                        holder={'مثلا موسسه زبان نیکو'}
                        disable={isDisable}
                    />
                </div>
                {/* <div className="col-span-3 minxl:col-span-3 mt-[25px]">
                <p className='text-[15px] font-IRANYekanBold mb-[18px]'>نوع محل خدمت</p>
                <div className='w-full grid grid-cols-10 gap-3'>
                    <div className='flex items-center col-span-4'>
                        <input
                            type="checkbox"
                            className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
                            checked={mainListFormik.values.servicePlaceType.includes(1)}
                        // onChange={e => mainListFormik.setFieldValue("servicePlace", e.target.value)}
                        />
                        <label className="font-IRANYekanBold text-[15px]">خصوصی</label>
                    </div>
                    <div className='flex items-center col-span-6'>
                        <input
                            type="checkbox"
                            className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
                            checked={mainListFormik.values.servicePlaceType.includes(2)}
                        // onChange={() => handleSacrifice(2)}

                        />
                        <label className="font-IRANYekanBold text-[15px]">تعاونی</label>
                    </div>


                </div>
            </div> */}
                <div className="col-span-3 sh1570:col-span-11 mt-[25px]">
                    <MainRadioInput
                        radioName={'servicePlaceType'}
                        title={'نوع محل خدمت *'}
                        disabled={isDisable}
                        text1={'خصوصی'}
                        text2={'تعاونی'}
                        value1={"2"}
                        value2={"3"}
                        smallBlack={true}
                        selectedValue={mainListFormik.values.servicePlaceType}
                        onChange={val => mainListFormik.setFieldValue("servicePlaceType", val)}
                        // onBlur={() => setFieldTouched("maritalStatus", true)}
                        error={mainListFormik.touched.servicePlaceType && mainListFormik.errors.servicePlaceType}
                    />
                </div>
                <div className="col-span-3 sh1570:col-span-4  sm:col-span-3 mt-[25px]">
                    <MainInput2
                        date={true}
                        disable={isDisable}
                        necessary
                        leftIcon={<Date />}
                        value={mainListFormik.values.startDate}
                        defaultVal={mainListFormik.values.startDate}
                        onChange={e => mainListFormik.setFieldValue("startDate", e)}
                        error={mainListFormik.touched.startDate && mainListFormik.errors.startDate}
                        label={'تاریخ شروع فعالیت'}
                    />
                </div>
                <div className="col-span-5 sh1570:col-span-6 y408:flex y408:flex-col mt-[25px] grid grid-cols-10 gap-3">
                    <div className="col-span-6">
                        <MainInput2
                            date={true}
                            leftIcon={<Date />}
                            necessary={!mainListFormik.values.busyWorking}
                            disable={mainListFormik.values.busyWorking || isDisable}
                            value={mainListFormik.values.endDate}
                            // defaultVal={mainListFormik.values.endDate}
                            defaultVal={mainListFormik.values ? mainListFormik.values.endDate : ""}

                            onChange={e => mainListFormik.setFieldValue("endDate", e)}
                            error={mainListFormik.touched.endDate && mainListFormik.errors.endDate}
                            label={'تاریخ خاتمه فعالیت'}
                        />


                    </div>
                    <div className="col-span-4 ">
                        <div className='flex items-center mt-[38px] y408:mt-0'>
                            <input
                                type="checkbox"
                                disabled={isDisable}
                                checked={mainListFormik.values.busyWorking}
                                onChange={e => {
                                    const checked = e.target.checked;

                                    mainListFormik.setFieldValue("busyWorking", checked);

                                    if (checked) {
                                        mainListFormik.setFieldValue("endDate", "");
                                    }
                                }}
                                className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
                            />
                            <label className="font-IRANYekanBold text-[15px]">مشغول به کار</label>
                        </div>
                    </div>
                </div>
                <div className='col-span-11 minxl:col-span-5 sm:col-span-3 mt-[38px] flex xs:flex-col-reverse xs:items-end justify-end items-center'>
                    <button onClick={() => navigate("/user/requestInformation/additional")} className='h-[48px] px-[26px] xs:ml-0 xs:mt-2 rounded-[5px] bg-lightBlue shadow-mainBlueButtonShadow ml-2'>
                        <p className='text-[18px] text-white font-IRANYekanExtra'>گام قبلی</p>
                    </button>
                    {isDisable ?
                        <button onClick={() => navigate("/user/requestInformation/employment")} className='h-[48px] q339:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                            <p className='text-[18px] text-white font-IRANYekanExtra'>گام بعدی</p>
                        </button>
                        :
                        <button onClick={mainListFormik.handleSubmit} className='h-[48px] q339:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                            <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و رفتن به گام بعدی</p>
                        </button>
                    }
                </div>

            </div>
            : <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
    )
}

export default UserRequestInformationJobPage;