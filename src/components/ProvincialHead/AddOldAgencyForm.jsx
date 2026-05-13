import React, { useRef, useState, useEffect } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import Cookies from "universal-cookie";

import { MainInput2, MainButton, MainModal } from "../../components";
import { axiosReq } from "../../commons/axiosReq";

const typeList = [
    {
        id: 1,
        name: "حقیقی",
    },
    {
        id: 2,
        name: "حقوقی",
    },
];

const AddOldAgencyForm = () => {
    const [showModal, setShowModal] = useState(false);
    const [provincesResData, setProvincesResData] = useState(null);

    const formikRef = useRef(null);

    const validationSchema = Yup.object({
        type: Yup.number().required("این فیلد الزامی است"),

        managerFirstName: Yup.string().when("type", {
            is: 2,
            then: (schema) => schema.required("این فیلد الزامی است"),
            otherwise: (schema) => schema.notRequired(),
        }),

        managerLastName: Yup.string().when("type", {
            is: 2,
            then: (schema) => schema.required("این فیلد الزامی است"),
            otherwise: (schema) => schema.notRequired(),
        }),

        managerNationalCode: Yup.string().when("type", {
            is: 2,
            then: (schema) => schema.required("این فیلد الزامی است"),
            otherwise: (schema) => schema.notRequired(),
        }),

        firstName: Yup.string().required("این فیلد الزامی است"),
        lastName: Yup.string().required("این فیلد الزامی است"),
        nationalCode: Yup.string().required("این فیلد الزامی است"),
        city: Yup.number().required("این فیلد الزامی است"),
    });

    const initialValues = {
        type: "",
        managerFirstName: "",
        managerLastName: "",
        managerNationalCode: "",
        firstName: "",
        lastName: "",
        nationalCode: "",
        city: "",
    };

    useEffect(() => {
        getProvincesList();
    }, []);

    const getProvincesList = async () => {
        if (provincesResData) return;
        try {
            const cookies = new Cookies();
            const ostanCode = cookies.get("ostanCode");
            const res = await axiosReq(`baseInfo/GetCitiesByOstan/${ostanCode}`, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.code, name: item.name })
                });
                setProvincesResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };


    return (
        <Formik
            innerRef={formikRef}
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={async (values) => {
                try {

                    const payload = {
                        noeShakhs: values.type,
                        name: values.firstName,
                        family: values.lastName,
                        nationalCode: values.nationalCode,
                        shahrestan: values.city,
                        modirName: values.type === 2 ? values.managerFirstName : "",
                        modirFamily: values.type === 2 ? values.managerLastName : "",
                        modirNationalCode: values.type === 2 ? values.managerNationalCode : "",
                    }


                    console.log("SEND =>", payload);

                    const res = await axiosReq(
                        `expert/InsertOldByExpert`,
                        "post",
                        payload
                    );

                    if (res?.status === 200 || res?.status === 204) {
                        setShowModal(true);
                    }
                } catch (err) {
                    console.error("❌ submit error:", err);
                }
            }}
        >
            {(formik) => {
                const {
                    values,
                    errors,
                    touched,
                    setFieldValue,
                    setFieldTouched,
                    handleSubmit,
                } = formik;

                return (
                    <>
                        <div className="grid gap-4 grid-cols-6 h800:grid-cols-3">
                            <div className="col-span-3 xl:col-span-4 b1115:col-span-3">
                                <MainInput2
                                    label={"متقاضی تاسیس کاریابی غیردولتی در قالب شخصیت : "}
                                    listBox={true}
                                    listItems={typeList}
                                    value={
                                        typeList.find((i) => i.id === values.type) || null
                                    }
                                    onChange={(item) =>
                                        setFieldValue("type", item.id)
                                    }
                                    error={touched.type && errors.type}
                                />
                            </div>
                            {values.type !== 2 && (

                                <div className="col-span-3 xl:hidden b1115:flex h800:hidden"></div>
                            )}

                            {values.type === 2 && (
                                <>

                                    <div className="col-span-3">
                                        <MainInput2
                                            holder={"نام مدیر فنی را اینجا وارد کنید"}
                                            label={"نام مدیر فنی"}
                                            value={values.managerFirstName}
                                            onChange={(e) =>
                                                setFieldValue("managerFirstName", e.target.value)
                                            }
                                            onBlur={() =>
                                                setFieldTouched("managerFirstName", true)
                                            }
                                            error={touched.managerFirstName && errors.managerFirstName}
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <MainInput2
                                            holder={"نام خانوادگی مدیر را اینجا وارد کنید"}
                                            label={"نام خانوادگی مدیر"}
                                            value={values.managerLastName}
                                            onChange={(e) =>
                                                setFieldValue("managerLastName", e.target.value)
                                            }
                                            onBlur={() =>
                                                setFieldTouched("managerLastName", true)
                                            }
                                            error={touched.managerLastName && errors.managerLastName}
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <MainInput2
                                            holder={"کد ملی مدیر را اینجا وارد کنید"}
                                            label={"کد ملی مدیر"}
                                            value={values.managerNationalCode}
                                            onChange={(e) =>
                                                setFieldValue("managerNationalCode", e.target.value)
                                            }
                                            onBlur={() =>
                                                setFieldTouched("managerNationalCode", true)
                                            }
                                            error={touched.managerNationalCode && errors.managerNationalCode}
                                        />
                                    </div>
                                </>)}

                            <div className="col-span-3">
                                <MainInput2
                                    holder={"نام را اینجا وارد کنید"}
                                    label={"نام"}
                                    value={values.firstName}
                                    onChange={(e) =>
                                        setFieldValue("firstName", e.target.value)
                                    }
                                    onBlur={() =>
                                        setFieldTouched("firstName", true)
                                    }
                                    error={touched.firstName && errors.firstName}
                                />
                            </div>

                            <div className="col-span-3">
                                <MainInput2
                                    holder={"نام خانوادگی را اینجا وارد کنید"}
                                    label={"نام خانوادگی"}
                                    value={values.lastName}
                                    onChange={(e) =>
                                        setFieldValue("lastName", e.target.value)
                                    }
                                    onBlur={() =>
                                        setFieldTouched("lastName", true)
                                    }
                                    error={touched.lastName && errors.lastName}
                                />
                            </div>

                            <div className="col-span-3">
                                <MainInput2
                                    holder={"کد ملی را اینجا وارد کنید"}
                                    label={"کد ملی"}
                                    value={values.nationalCode}
                                    onChange={(e) =>
                                        setFieldValue("nationalCode", e.target.value)
                                    }
                                    onBlur={() =>
                                        setFieldTouched("nationalCode", true)
                                    }
                                    error={
                                        touched.nationalCode &&
                                        errors.nationalCode
                                    }
                                />
                            </div>

                            <div className="col-span-3">
                                <MainInput2
                                    listBox={true}
                                    listItems={provincesResData}
                                    value={
                                        provincesResData?.find((i) => i.id === values.city) || null
                                    }
                                    onChange={(item) =>
                                        setFieldValue("city", item.id)
                                    }
                                    label={"شهرستان"}
                                    // onBlur={() => setFieldTouched("city", true)}
                                    error={touched.city && errors.city}
                                />
                            </div>
                        </div>

                        <div className="w-[150px] block mr-auto mt-4">
                            <MainButton
                                label={"ثبت نهایی"}
                                bgColor="bg-[#F26419]"
                                onClick={handleSubmit}
                            />
                        </div>

                        {showModal && (
                            <MainModal
                                title={" ثبت کاریابی قدیمی"}
                                mid={true}
                                setShowModal={setShowModal}
                                text={
                                    <div className="flex flex-col w-full">
                                        <div className="w-full mt-[10px]">
                                            <p className="font-IRANYekanMedium text-center text-black text-[15px]">
                                                ثبت کاریابی قدیمی با موفقیت انجام شد !
                                            </p>
                                        </div>

                                        <div className="w-full flex justify-center">
                                            <button
                                                onClick={() => {
                                                    setShowModal(false);
                                                }}
                                                className="w-[145px] h-[48px] mt-10 bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center"
                                            >
                                                <p className="text-[18px] text-white font-IRANYekanExtra">
                                                    بستن
                                                </p>
                                            </button>
                                        </div>
                                    </div>
                                }
                            />
                        )}
                    </>
                );
            }}
        </Formik>
    );
};

export default AddOldAgencyForm;