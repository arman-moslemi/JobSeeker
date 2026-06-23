import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../../../components";
import Pen from '../../../assets/icons/UserIcon/Pen';
import { axiosReq } from "../../../commons/axiosReq";
import * as Yup from "yup";
import { Formik, useFormik, validateYupSchema } from "formik";
import Cookies from "universal-cookie";

const sacrificeList = [
    { id: 1, name: "آزاده" },
    { id: 2, name: "جانباز" },
    { id: 3, name: "رزمنده" },
    { id: 4, name: "خانواده آزاده" },
    { id: 5, name: "خانواده شهید" },
    { id: 6, name: "خانواده جانباز" },
    { id: 7, name: "خانواده مفقودالاثر" },
];

const list1 = [
    {
        id: 1,
        name: 'تهران',
    },
    {
        id: 2,
        name: 'مازندران',
    },
    {
        id: 3,
        name: 'گیلان',
    },
    {
        id: 4,
        name: 'فارس',
    },
]

const list2 = [
    {
        id: 1,
        name: 'دماوند',
    },
    {
        id: 2,
        name: 'فیروزکوه',
    },
    {
        id: 3,
        name: 'ورامین',
    },
    {
        id: 4,
        name: 'پاکدشت',
    },
]

const UserRequestInformationAdditionalPage = () => {

    const navigate = useNavigate();
    const [postalCodeInquiry, setPostalCodeInquiry] = useState(false);
    const [normalAdressInput, setNormalAdressInput] = useState(false);
    const [provincesResData, setProvincesResData] = useState(null);
    const [userVaziatCoo, setUserVaziatCoo] = useState("");
    const [cityResData, setCityResData] = useState(null);

    const mainListFormikRef = React.useRef(null);

    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
    };
    const savedView = getCookie("requestView");

    const mainListSchema = Yup.object({
        sacrifice: Yup.array(),
        province: Yup.number().required("این فیلد الزامی است"),
        city: Yup.number().required("این فیلد الزامی است"),
        phone: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(11, "حداکثر ۱۱ رقم مجاز است"),
        postCode: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(10, "حداکثر ۱۰ رقم مجاز است"),
        adress: Yup.string().when("postCode", {
            is: (val) => !!val,
            then: (schema) =>
                schema.required("آدرس الزامی است"),
            otherwise: (schema) => schema.nullable(),
        })
    });

    const [mainListForm, setMainListForm] = useState({
        sacrifice: [],
        province: "",
        city: "",
        phone: "",
        postCode: "",
        adress: "",
    });

    useEffect(() => {
        const cookies = new Cookies();
        setUserVaziatCoo(cookies.get("userVaziatCo"));
    }, []);

    const isDisable = ![null, "D000", "K000", "D91", "K91"].includes(userVaziatCoo);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                await getProvincesList();
                const url = `request/additional/${savedView}`;
                const res = await axiosReq(url, "get");

                if (res?.status === 200 || res?.status === 204) {
                    const d = res.data.data;

                    if (d.codePosti) {
                        setPostalCodeInquiry(true);
                    }
                    getCityList(d?.sodoorPlace?.substring(0, 2) + "00000000")

                    const sacrificeArray = d.vazIsargariCo
                        ? d.vazIsargariCo.split("").map(Number)
                        : [];

                    setMainListForm({
                        sacrifice: sacrificeArray,
                        postCode: d.codePosti || "",
                        adress: d.addres || "",
                        phone: d.tel || "",
                        province:
                            d?.sodoorPlace
                                ?
                                d.sodoorPlace.substring(0, 2) + "00000000"
                                : null,
                        city:
                            d?.sodoorPlace ?
                                d?.sodoorPlace
                                : null,
                    });
                }
            } catch (error) {
                console.log("error in get:", error);
            }
        };
        fetchInitialData();
    }, [savedView]);

    const getProvincesList = async () => {
        if (provincesResData) return;
        try {
            const res = await axiosReq("baseInfo/GetAllOstans", "get");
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
    const getCityList = async (provinceId) => {
        try {
            const res = await axiosReq(`baseInfo/GetCitiesByOstan/${provinceId}`, "get");
            if (res?.status === 200 || res?.status === 204) {
                const result = res.data.data.map(item => ({
                    id: item.code,
                    name: item.name,
                }));
                setCityResData(result);
            }
        } catch (err) {
            console.error("❌ Error fetching user cities:", err);
        }
    };

    const getAdressPostCode = async () => {
        if (provincesResData) return;
        try {
            const res = await axiosReq("baseInfo/GetAdressPostCode", "get");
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

    const handlePostalCodeInquiry = async () => {
        try {
            const postalCode = mainListFormikRef.current?.values?.postCode;

            if (!postalCode) return;

            const res = await axiosReq(
                `auth/GetAddress?postalCode=${postalCode}`,
                "get"
            );

            if (res?.status === 200 || res?.status === 204) {
                const address = res?.data?.data || "";

                mainListFormikRef.current.setFieldValue("adress", address);

                setPostalCodeInquiry(true);
            }
            setPostalCodeInquiry(true);

        } catch (err) {
            console.error("❌ postal code inquiry error:", err);
            setPostalCodeInquiry(true);

        }
    };





    return (
        <Formik
            initialValues={mainListForm}
            validationSchema={mainListSchema}
            onSubmit={async (values) => {
                try {
                    const payload = {
                        // طبق curl
                        sodoorPlace: values.city,        // اگر فقط id نیاز است
                        vazIsargariCo: values.sacrifice?.length
                            ? values.sacrifice.join("")
                            : "", // اگر باید string باشد اینجا تبدیل کن
                        codePosti: values.postCode,
                        addres: values.adress,
                        modirDin: "",                    // فعلاً فیلدی برایش نداریم؛ اگر لازم شد از فرم بگیر
                        tel: values.phone,
                    };

                    console.log("SEND =>", payload);

                    const res = await axiosReq(
                        `request/additional/${savedView}`, // به‌جای 1125 از کوکی
                        // "put",
                        "post",
                        payload                           // بدنه دقیقاً مثل curl
                    );

                    if (res?.status === 200 || res?.status === 204) {
                        navigate("/user/requestInformation/job");
                    } else {
                        console.warn("Unexpected API structure:", res);
                    }
                } catch (err) {
                    console.error("❌ Error submitting form:", err);
                }
            }}
            enableReinitialize
            innerRef={mainListFormikRef}
        >
            {formik => {

                const {
                    values,
                    setFieldValue,
                    errors,
                    touched,
                    setFieldTouched,
                    handleSubmit,
                    validateForm,
                    setTouched,
                } = formik;
                const handleNextStep = async () => {
                    const formErrors = await validateForm();

                    setTouched({
                        sacrifice: true,
                        province: true,
                        city: true,
                        phone: true,
                        postCode: true,
                        adress: true,
                    });

                    if (Object.keys(formErrors).length === 0) {

                        handleSubmit();
                    }
                };
                const handleSacrifice = (value) => {
                    const list = values.sacrifice;

                    if (list.includes(value)) {
                        setFieldValue(
                            "sacrifice",
                            list.filter((i) => i !== value)
                        );
                    } else {
                        setFieldValue("sacrifice", [...list, value]);
                    }
                };

                return (
                    <div className="w-full pb-[96px] pt-[40px] px-[100px] z940:px-[25px] grid grid-cols-3 minxl:grid-cols-2 h800:grid-cols-1 gap-3">
                        <div className="col-span-3 minxl:col-span-2 h800:col-span-1">
                            <p className='text-[15px] font-IRANYekanBold mb-[18px]'>وضعیت ایثارگری</p>

                            <div className='w-full grid grid-cols-7 d1690:grid-cols-4 sm:grid-cols-2 p365:grid-cols-1 gap-3'>
                                {sacrificeList.map((item) => (
                                    <div key={item.id} className='flex items-center'>
                                        <input
                                            type="checkbox"
                                            className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]"
                                            checked={values.sacrifice.includes(item.id)}
                                            onChange={() => handleSacrifice(item.id)}
                                            disabled={isDisable}
                                        />
                                        <label className="font-IRANYekanBold text-[15px]">{item.name}</label>
                                    </div>
                                ))}

                            </div>

                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                onClick={getProvincesList}
                                necessary
                                label={'استان محل سکونت متقاضی'}
                                listBox={true}
                                value={provincesResData?.find(c => c?.id == values.province) || null}
                                onChange={(val) => {
                                    setFieldValue("province", val.id)
                                    getCityList(val.id)
                                    console.log(val)
                                    setFieldValue("city", null);
                                }}
                                // onBlur={() => setFieldTouched("province", true)}
                                error={touched.province && errors.province}
                                defaultVal={values?.province}
                                listItems={provincesResData}
                                listBoxHolder={'انتخاب کنید'}
                                disable={isDisable}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                disable={!values?.province || isDisable}
                                onClick={getProvincesList}
                                necessary
                                label={'شهرستان محل سکونت متقاضی'}
                                listBox={true}
                                value={cityResData?.find(c => c?.id == values?.city) || null}
                                onChange={val => setFieldValue("city", val.id)}
                                // onBlur={() => setFieldTouched("city", true)}
                                error={touched.city && errors.city}
                                defaultVal={values.city}
                                listItems={cityResData}
                                listBoxHolder={'انتخاب کنید'}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                label={'تلفن ثابت متقاضی'}
                                value={values.phone}
                                necessary
                                onChange={e => setFieldValue("phone", e.target.value)}
                                onBlur={() => setFieldTouched("phone", true)}
                                error={touched.phone && errors.phone}
                                holder={'مثلا 021225698745'}
                                disable={isDisable}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                label={'کد پستی محل اقامت متقاضی'}
                                value={values.postCode}
                                necessary
                                onChange={e => setFieldValue("postCode", e.target.value)}
                                onBlur={() => setFieldTouched("postCode", true)}
                                error={touched.postCode && errors.postCode}
                                holder={'مثلا 1456987853'}
                                disable={isDisable}
                            />
                        </div>
                        {!postalCodeInquiry && <div className="col-span-1 mt-[25px] flex items-end">
                            <button type="button" onClick={handlePostalCodeInquiry} className='h-[40px] px-[25px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow flex justify-center items-center'>
                                <p className='text-[18px] text-white font-IRANYekanExtra'>استعلام کدپستی</p>
                            </button>
                        </div>}
                        {postalCodeInquiry && <div className='col-span-3 minxl:col-span-2 h800:col-span-1 mt-[25px]'>
                            <div className='w-full'>
                                {isDisable ?
                                    <p className='text-[15px] font-IRANYekanBold mb-1'>آدرس استعلام گرفته شده * </p>
                                    :
                                    <p className='text-[15px] font-IRANYekanBold mb-1'>آدرس استعلام گرفته شده * (در صورت نیاز می‌توانید این آدرس را ویرایش کنید)</p>
                                }
                                <div className='w-full flex'>
                                    {!normalAdressInput && <div className='w-full'><MainInput2 longText={true} disable={true} value={values.adress} /></div>}
                                    {normalAdressInput && <div className='w-full'>
                                        <MainInput2
                                            longText={true}
                                            value={values.adress}
                                            onChange={e => setFieldValue("adress", e.target.value)}
                                            onBlur={() => setFieldTouched("adress", true)}
                                            error={touched.adress && errors.adress}
                                            holder={'تهران،تهران،منطقه 5،اشرفی اصفهانی،خیابان نوری،کوچه زارع،پلاک 5 واحد 3'}
                                        />
                                    </div>}
                                    {isDisable ? null :
                                        <button onClick={() => setNormalAdressInput(prev => !prev)} className='h-[40px] px-[20px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow mr-3 mt-2 flex justify-center items-center'>
                                            <Pen />
                                            <p className='text-[18px] text-white font-IRANYekanExtra mr-[6px]'>ویرایش</p>
                                        </button>
                                    }

                                </div>

                            </div>
                            <div className='w-full mt-10 flex justify-end items-center xs:flex-col-reverse xs:items-end'>
                                <button onClick={() => navigate(`/user/requestInformation/personal?edit=${savedView}`)} className='h-[48px] px-[26px] xs:ml-0 xs:mt-2 rounded-[5px] bg-lightBlue shadow-mainBlueButtonShadow ml-2'>
                                    <p className='text-[18px] text-white font-IRANYekanExtra'>گام قبلی</p>
                                </button>
                                {isDisable ?
                                    <button onClick={() => navigate("/user/requestInformation/job")} className='h-[48px] xs:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                                        <p className='text-[18px] text-white font-IRANYekanExtra'>گام بعدی</p>
                                    </button>
                                    :
                                    <button onClick={handleNextStep} className='h-[48px] xs:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                                        <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و رفتن به گام بعدی</p>
                                    </button>
                                }

                            </div>
                        </div>}

                    </div>
                );
            }}
        </Formik>
    )
}

export default UserRequestInformationAdditionalPage;