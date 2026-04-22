import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../../../components";
import Date from '../../../assets/icons/UserIcon/Date';
import { axiosReq } from "../../../commons/axiosReq";
import * as Yup from "yup";
import { useFormik } from "formik";
import moment from 'jalali-moment';



const UserRequestInformationJobPage = () => {
    const navigate = useNavigate();

    const mainListSchema = Yup.object({
        jobTitle: Yup.string().required("این فیلد الزامی است"),
        // jobPosition: Yup.object().required("این فیلد الزامی است"),
        servicePlace: Yup.string().required("این فیلد الزامی است"),
        // servicePlaceType: Yup.string().required("این فیلد الزامی است"),
        startDate: Yup.string().required("این فیلد الزامی است"),
        endDate: Yup.string().required("این فیلد الزامی است"),
        // busyWorking: Yup.string().required("این فیلد الزامی است"),
    });
    const mainListForm = {
        jobTitle: "",
        // jobPosition: "",
        servicePlace: "",
        servicePlaceType: "",
        startDate: "",
        endDate: "",
        busyWorking: "",
    };
    const mainListFormik = useFormik({
        initialValues: mainListForm,
        validationSchema: mainListSchema,
        onSubmit: async (values) => {
            try {
                const payload = {
                    title: values.jobTitle,
                    locName: values.servicePlace,
                    noeShoghlCo: "1", //values.servicePlaceType,
                    startDate: moment(values.startDate, "jYYYY/jMM/jDD")
                        .set({ hour: 8, minute: 0, second: 0, millisecond: 0 })
                        .toISOString(),
                    endDate: moment(values.endDate, "jYYYY/jMM/jDD")
                        .set({ hour: 8, minute: 0, second: 0, millisecond: 0 })
                        .toISOString(),
                    workedNow: values.busyWorking,
                    // yechi: values.jobPosition,
                };

                console.log("SEND =>", payload);
                const res = await axiosReq(
                    "request/job/1125",
                    "post",
                    { user: payload }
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
    return (
        <div className="w-full pb-[96px] pt-[40px] px-[100px] z940:px-[25px] grid grid-cols-11 minxl:grid-cols-5 sm:grid-cols-3 h800: gap-3">
            <div className="col-span-4 minxl:col-span-2 sm:col-span-3 mt-[25px]">
                <MainInput2
                    label={'عنوان شغل قبلی'}
                    value={mainListFormik.values.jobTitle}
                    onChange={e => mainListFormik.setFieldValue("jobTitle", e.target.value)}
                    onBlur={() => mainListFormik.setFieldTouched("jobTitle", true)}
                    error={mainListFormik.touched.jobTitle && mainListFormik.errors.jobTitle}
                    holder={'مثلا تدریس زبان انگلیسی'}
                />
            </div>
            <div className="col-span-3 minxl:col-span-3 mt-[25px]">
                <MainInput2
                    label={'سمت شغل قبلی'}
                    holder={'مثلا دبیر'}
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
            <div className="col-span-3 minxl:col-span-3 mt-[25px]">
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
            </div>
            <div className="col-span-3 minxl:col-span-2 sm:col-span-3 mt-[25px]">
                <MainInput2
                    date={true}
                    leftIcon={<Date />}
                    value={mainListFormik.values.startDate}
                    onChange={e => mainListFormik.setFieldValue("startDate", e)}
                    error={mainListFormik.touched.startDate && mainListFormik.errors.startDate}
                    label={'تاریخ شروع فعالیت'}
                />
            </div>
            <div className="col-span-5 minxl:col-span-3 y408:flex y408:flex-col mt-[25px] grid grid-cols-10 gap-3">
                <div className="col-span-6">
                    <MainInput2
                        date={true}
                        leftIcon={<Date />}
                        value={mainListFormik.values.endDate}
                        onChange={e => mainListFormik.setFieldValue("endDate", e)}
                        error={mainListFormik.touched.endDate && mainListFormik.errors.endDate}
                        label={'تاریخ خاتمه فعالیت'}
                    />
                </div>
                <div className="col-span-4">
                    <div className='flex items-center mt-[38px] y408:mt-0'>
                        <input
                            type="checkbox"
                            checked={mainListFormik.values.busyWorking}
                            onChange={e => mainListFormik.setFieldValue("busyWorking", e.target.checked)}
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
                <button onClick={mainListFormik.handleSubmit} className='h-[48px] q339:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                    <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و رفتن به گام بعدی</p>
                </button>
            </div>

        </div>
    )
}

export default UserRequestInformationJobPage;