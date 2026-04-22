import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../../../components";
import Pen from '../../../assets/icons/UserIcon/Pen';
import { axiosReq } from "../../../commons/axiosReq";
import * as Yup from "yup";
import { useFormik } from "formik";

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

    const mainListSchema = Yup.object({
        sacrifice: Yup.array(),
        province: Yup.object().required("این فیلد الزامی است"),
        city: Yup.object().required("این فیلد الزامی است"),
        phone: Yup.string().required("این فیلد الزامی است"),
        postCode: Yup.string().required("این فیلد الزامی است"),
        adress: Yup.string().required("این فیلد الزامی است"),
    });
    const mainListForm = {
        sacrifice: [],
        province: "",
        city: "",
        phone: "",
        postCode: "",
        adress: "",
    };
    const mainListFormik = useFormik({
        initialValues: mainListForm,
        validationSchema: mainListSchema,
        onSubmit: async (values) => {
            try {
                const payload = {
                    sodoorPlace: values.city.id,
                    vazIsargariCo: values.sacrifice,
                    codePosti: values.postCode,
                    addres: values.adress,
                    tel: values.phone,
                };

                console.log("SEND =>", payload);
                const res = await axiosReq(
                    "request/additional/1125",
                    "put",
                    { user: payload }
                );

                if ((res?.status === 200 || res?.status === 204)) {
                    navigate("/user/requestInformation/job");
                } else {
                    console.warn("Unexpected API structure:", res);
                }
            } catch (err) {
                console.error("❌ Error fetching alerts:", err);
            }
        },
    });

    const getProvincesList = async () => {
        if (provincesResData) return;
        try {
            const res = await axiosReq("baseInfo/GetProvinces", "get");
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

    const handleSacrifice = (value) => {
        const list = mainListFormik.values.sacrifice;

        if (list.includes(value))
            mainListFormik.setFieldValue(
                "sacrifice",
                list.filter((i) => i !== value)
            );
        else mainListFormik.setFieldValue("sacrifice", [...list, value]);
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
                                checked={mainListFormik.values.sacrifice.includes(item.id)}
                                onChange={() => handleSacrifice(item.id)}
                            />
                            <label className="font-IRANYekanBold text-[15px]">{item.name}</label>
                        </div>
                    ))}

                </div>

            </div>
            <div className="col-span-1 mt-[25px]">
                <MainInput2
                    onClick={getProvincesList}
                    label={'استان محل سکونت متقاضی'}
                    listBox={true}
                    value={mainListFormik.values.province}
                    onChange={val => mainListFormik.setFieldValue("province", val)}
                    onBlur={() => mainListFormik.setFieldTouched("province", true)}
                    error={mainListFormik.touched.province && mainListFormik.errors.province}
                    listItems={provincesResData}
                    listBoxHolder={'انتخاب کنید'}
                />
            </div>
            <div className="col-span-1 mt-[25px]">
                <MainInput2
                    onClick={getProvincesList}
                    label={'شهرستان محل سکونت متقاضی'}
                    listBox={true}
                    value={mainListFormik.values.city}
                    onChange={val => mainListFormik.setFieldValue("city", val)}
                    onBlur={() => mainListFormik.setFieldTouched("city", true)}
                    error={mainListFormik.touched.city && mainListFormik.errors.city}
                    listItems={provincesResData}
                    listBoxHolder={'انتخاب کنید'}
                />
            </div>
            <div className="col-span-1 mt-[25px]">
                <MainInput2
                    label={'تلفن ثابت متقاضی'}
                    value={mainListFormik.values.phone}
                    onChange={e => mainListFormik.setFieldValue("phone", e.target.value)}
                    onBlur={() => mainListFormik.setFieldTouched("phone", true)}
                    error={mainListFormik.touched.phone && mainListFormik.errors.phone}
                    holder={'مثلا 021225698745'}
                />
            </div>
            <div className="col-span-1 mt-[25px]">
                <MainInput2
                    label={'کد پستی محل اقامت متقاضی'}
                    value={mainListFormik.values.postCode}
                    onChange={e => mainListFormik.setFieldValue("postCode", e.target.value)}
                    onBlur={() => mainListFormik.setFieldTouched("postCode", true)}
                    error={mainListFormik.touched.postCode && mainListFormik.errors.postCode}
                    holder={'مثلا 1456987853'}
                />
            </div>
            {!postalCodeInquiry && <div className="col-span-1 mt-[25px] flex items-end">
                <button onClick={() => setPostalCodeInquiry(prev => !prev)} className='h-[40px] px-[25px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow flex justify-center items-center'>
                    <p className='text-[18px] text-white font-IRANYekanExtra'>استعلام کدپستی</p>
                </button>
            </div>}
            {postalCodeInquiry && <div className='col-span-3 minxl:col-span-2 h800:col-span-1 mt-[25px]'>
                <div className='w-full'>
                    <p className='text-[15px] font-IRANYekanBold mb-1'>آدرس استعلام گرفته شده (در صورت نیاز می‌توانید این آدرس را ویرایش کنید)</p>
                    <div className='w-full flex'>
                        {!normalAdressInput && <div className='w-full'><MainInput2 longText={true} disable={true} value={'تهران،تهران،منطقه 5،اشرفی اصفهانی،خیابان نوری،کوچه زارع،پلاک 5 واحد 3'} /></div>}
                        {normalAdressInput && <div className='w-full'>
                            <MainInput2
                                longText={true}
                                value={mainListFormik.values.adress}
                                onChange={e => mainListFormik.setFieldValue("adress", e.target.value)}
                                onBlur={() => mainListFormik.setFieldTouched("adress", true)}
                                error={mainListFormik.touched.adress && mainListFormik.errors.adress}
                                holder={'تهران،تهران،منطقه 5،اشرفی اصفهانی،خیابان نوری،کوچه زارع،پلاک 5 واحد 3'}
                            />
                        </div>}
                        <button onClick={() => setNormalAdressInput(prev => !prev)} className='h-[40px] px-[20px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow mr-3 mt-2 flex justify-center items-center'>
                            <Pen />
                            <p className='text-[18px] text-white font-IRANYekanExtra mr-[6px]'>ویرایش</p>
                        </button>

                    </div>

                </div>
                <div className='w-full mt-10 flex justify-end items-center xs:flex-col-reverse xs:items-end'>
                    <button onClick={() => navigate("/user/requestInformation/personal")} className='h-[48px] px-[26px] xs:ml-0 xs:mt-2 rounded-[5px] bg-lightBlue shadow-mainBlueButtonShadow ml-2'>
                        <p className='text-[18px] text-white font-IRANYekanExtra'>گام قبلی</p>
                    </button>
                    <button onClick={mainListFormik.handleSubmit} className='h-[48px] xs:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                        <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و رفتن به گام بعدی</p>
                    </button>

                </div>
            </div>}

        </div>
    )
}

export default UserRequestInformationAdditionalPage;