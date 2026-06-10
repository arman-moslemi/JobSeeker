import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1, MainModal, MainButton, MainInput } from "../../../components";
import Ok from '../../../assets/icons/UserIcon/Ok';
import { axiosReq } from "../../../commons/axiosReq";
import Warning from '../../../assets/icons/UserIcon/Warning';
import Trash from '../../../assets/icons/UserIcon/Trash';
import NotOk from '../../../assets/icons/UserIcon/NotOk';
import { useSearchParams } from 'react-router-dom';
import Cookies from "universal-cookie";
import moment from 'jalali-moment';
import * as Yup from "yup";
import { Formik, useFormik, validateYupSchema } from "formik";
import { SSO_REDIRECT_URL } from "../../../commons/inFormTypes";


const tableColumns1 = [
    {
        name: 'fieldOfStudy',
        title: <div className='w-full flex justify-start'><p className='text-[18px] font-IRANYekanExtra'>رشته تحصیلی</p></div>,
    },
    {
        name: 'degree',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>مدرک تحصیلی</p></div>,
    },
    {
        name: 'university',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>دانشگاه</p></div>,
    },
    // {
    //     name: 'date',
    //     title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>تاریخ اخذ مدرک</p></div>,
    // },
    {
        name: 'Operation',
        title: <div className='w-full flex justify-center '><p className='text-[18px] font-IRANYekanExtra'>عملیات</p></div>,
    },

];

const tableData1 = [
    // {
    //     fieldOfStudy: <p className="text-[14px] font-IRANYekanMedium">مهندسی کامیپیوتر</p>,
    //     degree: <p className="text-[14px] font-IRANYekanMedium">کارشناسی</p>,
    //     university: <p className="text-[14px] font-IRANYekanMedium">صنعتی امیرکبیر</p>,
    //     date: <p className="text-[14px] font-IRANYekanMedium pl-20">1394/06/30</p>,

    // },
    // {
    //     fieldOfStudy: <p className="text-[14px] font-IRANYekanMedium">مهندسی کامیپیوتر</p>,
    //     degree: <p className="text-[14px] font-IRANYekanMedium">کارشناسی</p>,
    //     university: <p className="text-[14px] font-IRANYekanMedium">صنعتی امیرکبیر</p>,
    //     date: <p className="text-[14px] font-IRANYekanMedium pl-20">1394/06/30</p>,

    // }

];


const tableColumns2 = [
    {
        name: 'title',
        title: <div className='w-full flex justify-start'><p className='text-[18px] font-IRANYekanExtra'>گام</p></div>,
    },
    {
        name: 'date',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>آخرین تاریخ به‌روزرسانی</p></div>,
    },
    {
        name: 'status',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>وضعیت</p></div>,
    }

];

const tableData5 = [
    {
        title: <p className="text-[15px] font-IRANYekanMedium">بررسی اولیه مدارک</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">ارسال دعوت‌نامه برای هیئت استانی</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">بررسی قبض مالیاتی</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Warning /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">درخواست شما رد شد.</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightRed flex justify-center items-center'><NotOk /></div></div>,
    },

];


const UserRequestInformationPersonalPage = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const { protest } = location.state || {};
    const [openDegree, setOpenDegree] = useState(false);
    const [needModir, setNeedModir] = useState(false);
    const [resData, setResData] = useState(null);
    const [userReligionResData, setUserReligionResData] = useState(null);
    const [techReligionResData, setTechReligionResData] = useState(null);
    const [userProvincesResData, setUserProvincesResData] = useState(null);
    const [techProvincesResData, setTechProvincesResData] = useState(null);
    const [userCityResData, setUserCityResData] = useState(null);
    const [techCityResData, setTechCityResData] = useState(null);
    const [fieldOfStudyResData, setFieldOfStudyResData] = useState(null);
    const [resDataTech, setResDataTech] = useState([]);
    const [degreeResData, setDegreeResData] = useState(null);
    const [openDegreeRepresentative, setOpenDegreeRepresentative] = useState(false);
    const [technicalRepresentative, setTechnicalRepresentative] = useState(true);
    const [showAddEducationalDegreeModal, setShowAddEducationalDegreeModal] = useState(false);
    const [showAddManagerEducationalDegreeModal, setShowAddManagerEducationalDegreeModal] = useState(false);
    const [technicalRepresentativeDefinition, setTechnicalRepresentativeDefinition] = useState(false);
    const [degrees, setDegrees] = useState([]);
    const [techDegrees, setTechDegrees] = useState([]);
    const [searchParams] = useSearchParams();
    const [backError, setBackError] = useState(null);


    const userFormikRef = React.useRef(null);
    const techFormikRef = React.useRef(null);

    const trackingId = searchParams.get('trackingId');
    const token = searchParams.get('token');
    const editId = searchParams.get('edit');

    const handleDeleteDegree = (index) => {
        setDegrees(prev => prev.filter((_, i) => i !== index));
    };
    const handleDeleteTechDegree = (index) => {
        setTechDegrees(prev => prev.filter((_, i) => i !== index));
    };

    useEffect(() => {
        if (editId) {
            document.cookie = `requestView=${editId}; path=/;`;
        }
    }, [editId]);

    const userSchema = Yup.object({
        email: Yup.string().trim().email("فرمت ایمیل صحیح نیست").notRequired(),
        shenasname: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(10, "حداکثر ۱۰ رقم مجاز است"),
        maritalStatus: Yup.string().required("این فیلد الزامی است"),
        religion: Yup.number().required("این فیلد الزامی است"),
        province: Yup.number().required("این فیلد الزامی است"),
        city: Yup.number().required("این فیلد الزامی است"),
    });

    const technicalSchema = Yup.object({
        nationalCode: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(10, "حداکثر ۱۰ رقم مجاز است"),
        birthDay: Yup.string().required("این فیلد الزامی است"),
        email: Yup.string().trim().email("فرمت ایمیل صحیح نیست").notRequired(),
        maritalStatus: Yup.string().required("این فیلد الزامی است"),
        religion: Yup.number().required("این فیلد الزامی است"),
        province: Yup.number().required("این فیلد الزامی است"),
        city: Yup.number().required("این فیلد الزامی است"),
        shenasname: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(10, "حداکثر ۱۰ رقم مجاز است"),
        mobile: Yup.string()
            .required("این فیلد الزامی است")
            .matches(/^09\d{9}$/, "فرمت شماره صحیح نیست"),
    });

    const degreeSchema = Yup.object({
        field: Yup.object().required("این فیلد الزامی است"),
        degree: Yup.object().required("این فیلد الزامی است"),
        university: Yup.string().required("این فیلد الزامی است"),
        // date: Yup.string().required("این فیلد الزامی است"),
    });

    const degreeTechnicalSchema = Yup.object({
        field: Yup.object().required("این فیلد الزامی است"),
        degree: Yup.object().required("این فیلد الزامی است"),
        university: Yup.string().required("این فیلد الزامی است"),
        // date: Yup.string().required("این فیلد الزامی است"),
    });

    const [userForm, setUserForm] = useState(
        {
            email: "",
            shenasname: "",
            maritalStatus: "",
            religion: "",
            province: "",
            city: "",
        });
    const [technicalForm, setTechnicalForm] = useState(
        {
            nationalCode: "",
            birthDay: "",
            email: "",
            maritalStatus: "",
            religion: "",
            province: "",
            city: "",
            shenasname: "",
            mobile: "",
        });
    const degreeForm = {
        field: null,
        degree: null,
        university: "",
        date: "",
    };

    const degreeTechnicalForm = {
        field: null,
        degree: null,
        university: "",
        date: "",
    };

    const degreeFormik = useFormik({
        initialValues: degreeForm,
        validationSchema: degreeSchema,
        onSubmit: () => { },
    });

    const degreeTechnicalFormik = useFormik({
        initialValues: degreeTechnicalForm,
        validationSchema: degreeTechnicalSchema,
        onSubmit: () => { },
    });

    useEffect(() => {
        getData();
        getUserReligionList();
        getTechReligionList();
        getUserProvincesList();
        getTechProvincesList();
    }, []);

    // useEffect(() => {
    //     if (openDegree) {
    //         getData2();
    //     }
    // }, [openDegree]);

    const getData = async () => {
        try {
            const query = new URLSearchParams(window.location.search);

            const trackingId = query.get("trackingId");
            const token = query.get("token");
            const params = new URLSearchParams();
            // ---------------------------------------------
            // 🔥 ONLY RUN C# RULES WHEN editId IS NULL
            // ---------------------------------------------
            if (editId === null || editId === undefined) {
                // 1️⃣ check empty
                if (!trackingId || !token) {
                    window.location.href = SSO_REDIRECT_URL;
                    return;
                }

                // 2️⃣ TryParse trackingId (number check)
                const parsedTrackingId = Number(trackingId);
                if (isNaN(parsedTrackingId)) {
                    window.location.href = SSO_REDIRECT_URL;
                    return;
                }

                // 3️⃣ TryParse token (GUID format)
                const guidRegex =
                    /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
                if (!guidRegex.test(token)) {
                    window.location.href = SSO_REDIRECT_URL;
                    return;
                }

                params.append("trackingId", trackingId);
                params.append("token", token);




                // ⚠️ شرط آخر C#: چک کرد که در دیتابیس وجود دارد
                // شما در React امکان DB ندارید → پس باید API این را چک کند
                // اگر API 404 یا 401 داد → در catch ریدایرکت می‌کنیم
            }

            // ---------------------------------------------
            // 🔥 If all good → build request params
            // ---------------------------------------------


            if (editId !== null && editId !== undefined) {
                params.append("editId", editId);
            }

            const url = `request/GetInfoRequest?${params.toString()}`;
            const res = await axiosReq(url, "get");

            if (res?.status === 200 || res?.status === 204) {
                const cookies = new Cookies();
                cookies.set("userName", res.data.data?.name, {
                    path: "/",
                    secure: window.location.protocol === "https:",
                    sameSite: "Strict",
                });
                cookies.set("userFamily", res.data.data?.family, {
                    path: "/",
                    secure: window.location.protocol === "https:",
                    sameSite: "Strict",
                });
                cookies.set("userNationalCode", res.data.data?.codeMelli, {
                    path: "/",
                    secure: window.location.protocol === "https:",
                    sameSite: "Strict",
                });
                cookies.set("userKaryabiType", res.data.data?.karyabiType, {
                    path: "/",
                    secure: window.location.protocol === "https:",
                    sameSite: "Strict",
                });
                cookies.set("userRahgiriCo", res.data.data?.rahgirico, {
                    path: "/",
                    secure: window.location.protocol === "https:",
                    sameSite: "Strict",
                });
                cookies.set("userVaziatCo", res.data.data?.vaziatCo, {
                    path: "/",
                    secure: window.location.protocol === "https:",
                    sameSite: "Strict",
                });
                window.dispatchEvent(new Event("rahgiriUpdated"));
                console.log('ccccccc');
                console.log(res.data.data?.rahgirico);
                getUserCityList(res.data.data?.city?.substring(0, 2) + "00000000")
                getTechCityList(res.data.data?.modirSodorPlace?.substring(0, 2) + "00000000")
                if (res.data.data?.modirCodeMelli) {
                    setTechnicalRepresentativeDefinition(true);
                }
                else {
                    setTechnicalRepresentativeDefinition(false);
                }
                setNeedModir(res.data.data?.needModir)
                setUserForm({
                    email: res.data.data?.email || "",
                    shenasname: res.data.data?.shensNum || "",
                    maritalStatus:
                        res.data.data?.vazTaaholCo === 1
                            ? "single"
                            : res.data.data?.vazTaaholCo === 2
                                ? "married"
                                : "",
                    religion: res.data.data?.dinCo
                        ? res.data.data.dinCo
                        : null,
                    province:
                        //  "0000000000",
                        res.data.data?.city
                            ?
                            // provincesResData?.find(
                            res.data.data.city.substring(0, 2) + "00000000"
                            // )
                            : null,
                    city:
                        res.data.data?.city ?
                            res.data.data?.city
                            : null,
                });
                setTechnicalForm({
                    nationalCode: res.data.data?.modirCodeMelli || "",
                    birthDay: res.data.data?.modirBirthDate || "",
                    email: res.data.data?.modirEmail || "",
                    mobile: res.data.data?.modirMobile || "",
                    shenasname: res.data.data?.modirShensNum || "",

                    maritalStatus:
                        res.data.data?.vazTaaholCo === 1
                            ? "single"
                            : res.data.data?.vazTaaholCo === 2
                                ? "married"
                                : "",

                    religion: res.data.data?.modirDinCo
                        ? res.data.data?.modirDinCo
                        : null,

                    province:
                        //  "0000000000",
                        res.data.data?.modirSodorPlace
                            ?
                            // provincesResData?.find(
                            res.data.data.modirSodorPlace.substring(0, 2) + "00000000"
                            // )
                            : null,
                    city:
                        res.data.data?.modirSodorPlace ?
                            res.data.data?.modirSodorPlace
                            : null,

                });
                setResData(res.data.data);
                if (res.data.data?.vaziatCo === null) {
                    const userDegreeRes = await axiosReq(
                        "/g4b/CertificateInquiry",
                        "post",
                        {
                            codemelli: res.data.data?.codeMelli
                        }
                    );

                    const mappedUserDegrees =
                        userDegreeRes?.data?.data?.map(item => ({
                            idm: item.idm ?? 0,
                            reshtehTahsiliId: item.reshtehTahsili?.id?.toString(),
                            reshtehTitle: item.reshtehTahsili?.title,
                            maghtaTahsiliId: item.maghtaTahsili?.id,
                            maghtaTitle: item.maghtaTahsili?.title,
                            universityName: item.universityName,
                            date: moment(item.date, "M/D/YYYY")
                                .locale("fa")
                                .format("YYYY/MM/DD"),
                            isMain: item.isMain,
                        })) || [];

                    setDegrees(mappedUserDegrees);

                } else {

                    const mappedUserDegrees = res.data.data?.madarek?.map(item => ({
                        idm: item.idm ?? 0,
                        reshtehTahsiliId: item.reshtehTahsili?.id?.toString(),
                        reshtehTitle: item.reshtehTahsili?.title,
                        maghtaTahsiliId: item.maghtaTahsili?.id,
                        maghtaTitle: item.maghtaTahsili?.title,
                        universityName: item.universityName,
                        date: moment(item.date, "M/D/YYYY")
                            .locale("fa")
                            .format("YYYY/MM/DD"),
                        isMain: item.isMain,
                    })) || [];

                    setDegrees(mappedUserDegrees);
                }

                // فقط یک بار
                const mappedModirDegrees = res.data.data?.madarekModir?.map(item => ({
                    idm: item.idm ?? 0,
                    reshtehTahsiliId: item.reshtehTahsili?.id?.toString(),
                    reshtehTitle: item.reshtehTahsili?.title,
                    maghtaTahsiliId: item.maghtaTahsili?.id,
                    maghtaTitle: item.maghtaTahsili?.title,
                    universityName: item.universityName,
                    date: moment(item.date, "M/D/YYYY")
                        .locale("fa")
                        .format("YYYY/MM/DD"),
                    isMain: item.isMain,
                })) || [];

                setTechDegrees(mappedModirDegrees);

            } else {
                // اگر API گفت که این trackingId/token معتبر نیست
                window.location.href = SSO_REDIRECT_URL;
            }
        } catch (err) {
            // هر ارور → یعنی token مشکل دارد
            // window.location.href = SSO_REDIRECT_URL;
            // console.log(555)
            // console.log(err)
        }
    };
    const isDisable = ![null, "D000", "K000", "D91", "K91"].includes(resData?.vaziatCo);

    const getData2 = async () => {
        try {
            const res = await axiosReq("request/MadrakTahsiliByUser/1125", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                console.log(res.data)
                const mapped = res?.data?.data?.map(item => ({
                    idm: item.idm ?? 0,
                    reshtehTahsiliId: item.reshtehTahsili.id,
                    reshtehTitle: item.reshtehTahsili.title,
                    maghtaTahsiliId: item.maghtaTahsili.id,
                    maghtaTitle: item.maghtaTahsili.title,
                    universityName: item.universityName,
                    date: item.date,
                }));

                setDegrees(mapped);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };




    const getUserReligionList = async () => {
        if (userReligionResData) return;
        try {
            const res = await axiosReq("baseInfo/GetRelegions", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.id, name: item.title })
                });
                setUserReligionResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getTechReligionList = async () => {
        if (techReligionResData) return;
        try {
            const res = await axiosReq("baseInfo/GetRelegions", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.id, name: item.title })
                });
                setTechReligionResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    const getUserProvincesList = async () => {
        if (userProvincesResData) return;
        try {
            const res = await axiosReq("baseInfo/GetAllOstans", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.code, name: item.name })
                });
                setUserProvincesResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getTechProvincesList = async () => {
        if (techProvincesResData) return;
        try {
            const res = await axiosReq("baseInfo/GetAllOstans", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.code, name: item.name })
                });
                setTechProvincesResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getUserCityList = async (provinceId) => {
        // if (!provinceId) return;
        // if (userCityResData?.length) return;
        try {
            const res = await axiosReq(`baseInfo/GetCitiesByOstan/${provinceId}`, "get");
            if (res?.status === 200 || res?.status === 204) {
                const result = res.data.data.map(item => ({
                    id: item.code,
                    name: item.name,
                }));
                setUserCityResData(result);
            }
        } catch (err) {
            console.error("❌ Error fetching user cities:", err);
        }
    };
    const getTechCityList = async (provinceId) => {
        // if (!provinceId) return;
        // if (techCityResData?.length) return;
        try {
            const res = await axiosReq(`baseInfo/GetCitiesByOstan/${provinceId}`, "get");
            if (res?.status === 200 || res?.status === 204) {
                const result = res.data.data.map(item => ({
                    id: item.code,
                    name: item.name,
                }));
                setTechCityResData(result);
            }
        } catch (err) {
            console.error("❌ Error fetching tech cities:", err);
        }
    };

    const getFieldOfStudyList = async () => {
        if (fieldOfStudyResData) return;
        try {
            const res = await axiosReq("baseInfo/GetFields", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.id, name: item.title })
                });
                setFieldOfStudyResData(prov);
                console.log(res.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    const getDegreeList = async () => {
        if (degreeResData) return;
        try {
            const res = await axiosReq("baseInfo/GetDegrees", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.id, name: item.title })
                });
                setDegreeResData(prov);
                console.log(res.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    const handleAddDegree = async () => {
        const errors = await degreeFormik.validateForm();

        degreeFormik.setTouched({
            field: true,
            degree: true,
            university: true,
            date: true,
        });

        if (Object.keys(errors).length > 0) return;

        const newDegree = {
            idm: 0,
            reshtehTahsiliId: degreeFormik.values.field.id,
            reshtehTitle: degreeFormik.values.field.name,   // فقط برای نمایش
            maghtaTahsiliId: degreeFormik.values.degree.id,
            maghtaTitle: degreeFormik.values.degree.name,   // فقط برای نمایش
            universityName: degreeFormik.values.university,
            date: degreeFormik.values.date,
            isMain: false,
        };

        setDegrees(prev => [...prev, newDegree]);
        degreeFormik.resetForm();
    };
    const tableData = degrees.map((item, index) => ({
        fieldOfStudy: (
            <p className="text-[14px] font-IRANYekanMedium">
                {item.reshtehTitle}
            </p>
        ),
        degree: (
            <p className="text-[14px] font-IRANYekanMedium">
                {item.maghtaTitle}
            </p>
        ),
        university: (
            <p className="text-[14px] font-IRANYekanMedium">
                {item.universityName}
            </p>
        ),
        // date: (
        //     <p className="text-[14px] font-IRANYekanMedium">
        //         {item.date}
        //     </p>
        // ),
        Operation: (
            <div className='flex justify-center pr-3'>
                {item.isMain || isDisable ?
                    <p>----</p>
                    :
                    <button onClick={() => handleDeleteDegree(index)} className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center">
                        <Trash />
                    </button>
                }
            </div>
        ),
    }));
    const handleAddDegreeTechnical = async () => {
        const errors = await degreeTechnicalFormik.validateForm();

        degreeTechnicalFormik.setTouched({
            field: true,
            degree: true,
            university: true,
            date: true,
        });

        if (Object.keys(errors).length > 0) return;

        const newDegree = {
            idm: 0,
            reshtehTahsiliId: degreeTechnicalFormik.values.field.id,
            reshtehTitle: degreeTechnicalFormik.values.field.name,   // فقط برای نمایش
            maghtaTahsiliId: degreeTechnicalFormik.values.degree.id,
            maghtaTitle: degreeTechnicalFormik.values.degree.name,   // فقط برای نمایش
            universityName: degreeTechnicalFormik.values.university,
            date: degreeTechnicalFormik.values.date,
            isMain: false,
        };

        // const newItem = {
        //     fieldOfStudy: (
        //         <p className="text-[14px] font-IRANYekanMedium">
        //             {degreeTechnicalFormik.values.field.name}
        //         </p>
        //     ),
        //     degree: (
        //         <p className="text-[14px] font-IRANYekanMedium">
        //             {degreeTechnicalFormik.values.degree.name}
        //         </p>
        //     ),
        //     university: (
        //         <p className="text-[14px] font-IRANYekanMedium">
        //             {degreeTechnicalFormik.values.university}
        //         </p>
        //     ),
        //     date: (
        //         <p className="text-[14px] font-IRANYekanMedium">
        //             {degreeTechnicalFormik.values.date}
        //         </p>
        //     ),
        //     Operation: (
        //         <p className="text-[14px] font-IRANYekanMedium pl-[67px] flex justify-end">
        //             <button className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center">
        //                 <Trash />
        //             </button>
        //         </p>
        //     ),
        // };

        setTechDegrees(prev => [...prev, newDegree]);
        degreeTechnicalFormik.resetForm();
        // degreeTechnicalFormik.resetForm({ values: degreeTechnicalFormik.initialValues });
    };

    const tableData2 = techDegrees?.map((item, index) => ({
        fieldOfStudy: (
            <p className="text-[14px] font-IRANYekanMedium">
                {item.reshtehTitle}
            </p>
        ),
        degree: (
            <p className="text-[14px] font-IRANYekanMedium">
                {item.maghtaTitle}
            </p>
        ),
        university: (
            <p className="text-[14px] font-IRANYekanMedium">
                {item.universityName}
            </p>
        ),
        // date: (
        //     <p className="text-[14px] font-IRANYekanMedium">
        //         {item.date}
        //     </p>
        // ),
        Operation: (
            <div className='flex justify-center pr-3'>
                {(item.isMain || isDisable) ?
                    <p>----</p>
                    :
                    <button onClick={() => handleDeleteTechDegree(index)} className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center">
                        <Trash />
                    </button>
                }
            </div>
        ),
    }));

    const submitAll = async () => {
        const userFormik = userFormikRef.current;
        if (!userFormik) return;

        const userErrors = await userFormik.validateForm();
        userFormik.setTouched(
            Object.keys(userFormik.values).reduce((acc, key) => {
                acc[key] = true;
                return acc;
            }, {})
        );

        let techErrors = {};
        const techFormik = techFormikRef.current;

        if (technicalRepresentativeDefinition && techFormik) {
            techErrors = await techFormik.validateForm();
            techFormik.setTouched(
                Object.keys(techFormik.values).reduce((acc, key) => {
                    acc[key] = true;
                    return acc;
                }, {})
            );
        }

        if (Object.keys(userErrors).length > 0 ||
            (technicalRepresentativeDefinition && Object.keys(techErrors).length > 0)) {
            alert("لطفاً خطاهای فرم را برطرف کنید.");
            return;
        }

        const userValues = userFormik.values;
        const techValues = techFormik?.values;

        // تبدیل وضعیت تأهل
        const maritalMap = {
            single: 1,
            married: 2
        };

        const payload = {
            id: editId ? Number(editId) : 0,
            requestNumber: resData.rahgirico,
            requestType: resData.requestType,
            // userType: resData.userType,

            licenseCode: "",
            name: userValues.name,
            family: userValues.family,
            fatherName: userValues.fatherName,
            codeMelli: userValues.nationalCode,
            mobile: userValues.mobile,
            birthDate: userValues.birthDay,
            gender: userValues.gender,
            shenasnameh: userValues.shenasname,
            noeShakhsCo: resData.noeShakhsCo,
            karyabiTypeCo: resData.karyabiType,
            rahgiriCo: resData.rahgirico,
            numOfTamdid: 0,
            maghtaTahsiliCo: 0,
            reshtehTahsili: "",
            vazTaaholCo: maritalMap[userValues.maritalStatus] || 0,
            dinCo: userValues.religion,
            vazSarbaziCode: userValues.militaryStatus || "",
            sodoorPlace: userValues.city,
            nameEng: userValues.nameEng || "",
            familyEng: userValues.familyEng || "",
            fatherNameEng: userValues.fatherNameEng || "",
            companyName: userValues.companyName || "",
            nationalId: userValues.nationalId || "",

            // ---------- مدیر ----------
            modirCodeMelli: technicalRepresentativeDefinition ? techValues.nationalCode : "",
            modirName: technicalRepresentativeDefinition ? techValues.name : "",
            modirFamily: technicalRepresentativeDefinition ? techValues.family : "",
            modirMobile: technicalRepresentativeDefinition ? techValues.mobile : "",
            modirGen: technicalRepresentativeDefinition ? techValues.gender : 0,
            modeirFatherName: technicalRepresentativeDefinition ? techValues.fatherName : "",
            modirEmail: technicalRepresentativeDefinition ? techValues.email : "",
            modirShensNum: technicalRepresentativeDefinition ? techValues.shenasname : "",
            modirDinCo: technicalRepresentativeDefinition ? techValues.religion : 0,
            modirSodorPlace: technicalRepresentativeDefinition ? techValues.city : "",
            modirBirthDate: technicalRepresentativeDefinition ? techValues.birthDay : "",

            // ---------- مدارک بدون تغییر ----------

            name: resData.name,
            family: resData.family,
            mobile: resData.mobile,
            codeMelli: resData.codeMelli,
            fatherName: resData.fatherName,
            birthDate: resData.birthDate,
            modirName: "",
            modirFamily: "",
            modeirFatherName: "",


            // ---------- مدارک شخص ----------
            madarek: degrees?.map(item => ({
                idm: editId || 0,
                reshtehTahsiliId: item.reshtehTahsiliId?.toString(),
                maghtaTahsiliId: item.maghtaTahsiliId,
                // date: item.date ? moment(item.date, "M/D/YYYY").locale("fa").format("YYYY/MM/DD") : "",
                // date: item.date,
                universityName: item.universityName,
                isMain: false
            })),

            // ---------- مدارک مدیر ----------
            madarekModir: technicalRepresentativeDefinition
                ? techDegrees ? techDegrees?.map(item => ({
                    idm: editId || 0,
                    reshtehTahsiliId: item.reshtehTahsiliId?.toString(),
                    maghtaTahsiliId: item.maghtaTahsiliId,
                    // date: item.date ? moment(item.date, "M/D/YYYY").locale("fa").format("YYYY/MM/DD") : "",
                    // date: item.date,
                    universityName: item.universityName,
                    isMain: false
                })) : []
                : []
        };

        try {
            const res = await axiosReq(
                "request/CreateEditTamdidInfoRequest",
                "post",
                payload
            );

            if (res?.status === 200 || res?.status === 201) {
                navigate("/user/requestInformation/additional");
            } else {
                if (res?.status === 400) {
                    setBackError(res.data.error);
                }
                else {
                    alert("خطا در ثبت اطلاعات");
                }
            }
        } catch (error) {
            console.error(error);
            alert("خطا در ارتباط با سرور");
        }
    };

    function toShamsi(dateString) {
        return "\u200E" + moment(dateString).format("jYYYY/jMM/jDD");
    }

    const getGender = v => v === 1 ? "مرد" : v === 0 ? "زن" : "";

    return (

        <div className="w-full pb-14">
            <Formik
                initialValues={userForm}
                validationSchema={userSchema}
                onSubmit={() => { }}  // onSubmit خالی، ما دستی اجرا می‌کنیم
                enableReinitialize
                innerRef={userFormikRef}
            >
                {formik => {

                    const {
                        values,
                        setFieldValue,
                        errors,
                        touched,
                        validateForm,
                        setTouched
                    } = formik;

                    const handleDegreeCheck = async () => {


                        const userErrors = await validateForm();

                        setTouched(
                            Object.keys(values).reduce((a, c) => {
                                a[c] = true;
                                return a;
                            }, {})
                        );

                        if (Object.keys(userErrors).length === 0) {
                            setOpenDegree(true);
                        }
                    };



                    return (

                        <div className="py-[40px] px-[100px] z940:px-[25px] grid grid-cols-3 minxl:grid-cols-2 h800:grid-cols-1 gap-3">
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'نوع شخصیت'} value={resData?.userType} disable={true} /></div>
                            {needModir ?
                                <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام شرکت'} value={resData?.companyName} disable={true} /></div>
                                :
                                null
                            }
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'شماره تلفن همراه'} value={resData?.mobile} disable={true} /></div>
                            <div className="col-span-1 mt-[25px]">
                                <MainInput2
                                    label="ایمیل"
                                    value={values.email}
                                    onChange={e => setFieldValue("email", e.target.value)}
                                    // onBlur={() => setFieldTouched("email", true)}
                                    error={touched.email && errors.email}
                                    holder="ایمیل خود را وارد کنید"
                                    disable={isDisable}
                                />
                            </div>
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام'} value={resData?.name} disable={true} /></div>
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام خانوادگی'} value={resData?.family} disable={true} /></div>
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'شماره ملی'} value={resData?.codeMelli} disable={true} /></div>
                            <div className="col-span-1 mt-[25px]">
                                <MainInput2
                                    label={'شماره شناسنامه *'}
                                    value={values.shenasname}
                                    onChange={e => setFieldValue("shenasname", e.target.value)}
                                    // onBlur={() => setFieldTouched("shenasname", true)}
                                    error={touched.shenasname && errors.shenasname}
                                    holder={'مثلا 183'}
                                    disable={isDisable} />
                            </div>
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام پدر'} value={resData?.fatherName} disable={true} /></div>
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'تاریخ تولد'} value={resData?.birthDate} disable={true} /></div>
                            <div className="col-span-1 mt-[25px]"><MainInput2 label={'جنسیت'} value={getGender(resData?.gender)} disable={true} /></div>
                            <div className="col-span-1 mt-[25px]">
                                <MainRadioInput
                                    radioName={'maritalStatus'}
                                    title={'وضعیت تاهل *'}
                                    text1={'مجرد'}
                                    text2={'متاهل'}
                                    value1={'single'}
                                    disabled={isDisable}
                                    value2={'married'}
                                    smallBlack={true}
                                    selectedValue={values.maritalStatus}
                                    onChange={val => setFieldValue("maritalStatus", val)}
                                    // onBlur={() => setFieldTouched("maritalStatus", true)}
                                    error={touched.maritalStatus && errors.maritalStatus}
                                />
                            </div>
                            <div className="col-span-1 mt-[25px]">
                                <MainInput2
                                    onClick={getUserReligionList}
                                    label={'دین *'}
                                    listBox={true}
                                    value={userReligionResData?.find(c => c?.id == values?.religion) || null}
                                    defaultVal={values?.religion}
                                    onChange={val => setFieldValue("religion", val.id)}
                                    // onBlur={() => setFieldTouched("religion", true)}
                                    error={touched.religion && errors.religion}
                                    listItems={userReligionResData}
                                    listBoxHolder={'انتخاب کنید'}
                                    disable={isDisable}

                                />
                            </div>
                            <div className="col-span-1 mt-[25px]">
                                <MainInput2
                                    label={'محل صدور (استان) *'}
                                    listBox={true}
                                    value={userProvincesResData?.find(c => c?.id == values.province) || null}
                                    defaultVal={values?.province}
                                    onChange={(val) => {
                                        setFieldValue("province", val.id)
                                        getUserCityList(val.id)
                                        console.log(val)
                                        setFieldValue("city", null);
                                    }}
                                    error={touched.province && errors.province}
                                    listItems={userProvincesResData}
                                    listBoxHolder={'انتخاب کنید'}
                                    disable={isDisable}
                                />
                            </div>
                            <div className="col-span-1 mt-[25px]">

                                <MainInput2
                                    disable={!values?.province || isDisable}
                                    label={'محل صدور (شهرستان) *'}
                                    listBox={true}
                                    value={userCityResData?.find(c => c?.id == values?.city) || null}
                                    defaultVal={values.city}
                                    onChange={val => setFieldValue("city", val.id)}
                                    error={touched.city && errors.city}
                                    listItems={userCityResData}
                                    listBoxHolder={'انتخاب کنید'}
                                />
                            </div>

                            {(!openDegree && resData?.vaziatCo === null) && <div className="col-span-1 mt-[25px]">
                                <div className="w-full">
                                    <p className=" text-[15px] font-IRANYekanBold mb-2">مدرک تحصیلی *</p>
                                    <button
                                        type="button"
                                        onClick={handleDegreeCheck}
                                        className="w-full h-[40px] bg-mainOrange shadow-mainBlueButtonShadow rounded-[5px] flex justify-center items-center">
                                        <p className="text-[15px] text-white font-IRANYekanBold">استعلام مدرک تحصیلی</p>
                                    </button>
                                </div>
                            </div>}
                            {(openDegree || isDisable) && <div className="col-span-3 minxl:col-span-2 h800:col-span-1 mt-[50px] px-[28px]">
                                <div className='flex justify-between md:flex-col-reverse'>
                                    <p className="text-[18px] font-IRANYekanExtra mb-[11px]">لیست مدارک تحصیلی</p>
                                    <div className='md:w-full md:flex md:justify-end'>
                                        {!isDisable &&
                                            <button
                                                type="button"
                                                onClick={() => setShowAddEducationalDegreeModal(true)}
                                                className="h-[40px] md:w-[200px] px-[18px] rounded-[6px] mb-2 md:mb-3 bg-mainOrange shadow-mainBlueButtonShadow flex items-center justify-center"
                                            >
                                                <p className="text-[14px] text-white font-IRANYekanBold">
                                                    + افزودن مدرک تحصیلی
                                                </p>
                                            </button>
                                        }
                                    </div>
                                </div>
                                <div className="w-full"><DashboardTable1 data={tableData} columns={tableColumns1} /></div>

                            </div>}


                        </div>
                    );
                }}
            </Formik>
            {technicalRepresentative && <div className='w-full border-t-[1px] border-borderColor pt-3'>
                {(!technicalRepresentativeDefinition && needModir) && <div className='w-full p-5 flex e1440:flex-col justify-start items-center'>
                    <p className='text-[15px] font-IRANYekanBold'>اطلاعاتی که در قسمت بالا ثبت شده اطلاعات مدیرعامل است،در صورت نیاز می‌توانید یک نفر به عنوان مدیر فنی تعریف کنید.</p>
                    <div className='e1440:flex e1440:w-full e1440:justify-end e1440:mt-3'>
                        <button onClick={() => setTechnicalRepresentativeDefinition(prev => !prev)} className='py-[7px] px-[11px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow flex justify-center items-center mr-4'>
                            <p className='text-[15px] text-white font-IRANYekanBold'>تعریف مدیر فنی</p>
                        </button>
                    </div>
                </div>}
                {technicalRepresentativeDefinition && <div className='w-full p-5'>
                    <p className='text-[18px] font-IRANYekanExtra'>اطلاعات هویتی مدیر فنی</p>
                    <Formik
                        initialValues={technicalForm}
                        validationSchema={technicalSchema}
                        onSubmit={() => { }}  // onSubmit خالی، ما دستی اجرا می‌کنیم
                        enableReinitialize
                        innerRef={techFormikRef}
                    >
                        {formik => {

                            const {
                                values,
                                setFieldValue,
                                errors,
                                touched,
                                validateForm,
                                setTouched
                            } = formik;

                            const handleTechDegreeCheck = async () => {

                                const techErrors = await validateForm();
                                console.log(techErrors);
                                setTouched(
                                    Object.keys(values).reduce((a, c) => {
                                        a[c] = true;
                                        return a;
                                    }, {})
                                );

                                if (Object.keys(techErrors).length === 0) {
                                    setOpenDegreeRepresentative(true);
                                }
                            };
                            return (

                                <div className='px-[80px] z940:px-[8px] grid grid-cols-3 minxl:grid-cols-2 h800:grid-cols-1 gap-3'>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            label={'شماره ملی *'}
                                            value={values.nationalCode}
                                            onChange={e => setFieldValue("nationalCode", e.target.value)}
                                            // onBlur={() => setFieldTouched("nationalCode", true)}
                                            error={touched.nationalCode && errors.nationalCode}
                                            holder={'مثلا 0020698547'}
                                            disable={isDisable}
                                        />
                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            label={'تاریخ تولد *'}
                                            value={values.birthDay}
                                            defaultVal={values.birthDay}
                                            onChange={e => setFieldValue("birthDay", e)}
                                            error={touched.birthDay && errors.birthDay}
                                            date={true}
                                            disable={isDisable}
                                        />
                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            label={'آدرس پست الکترونیکی'}
                                            value={values.email}
                                            onChange={e => setFieldValue("email", e.target.value)}
                                            // onBlur={() => setFieldTouched("email", true)}
                                            error={touched.email && errors.email}
                                            holder={'مثلا info@yahoo.com'}
                                            disable={isDisable}
                                        />
                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainRadioInput
                                            radioName={'maritalStatus2'}
                                            title={'وضعیت تاهل *'}
                                            text1={'مجرد'}
                                            text2={'متاهل'}
                                            value1={"single"}
                                            value2={"married"}
                                            smallBlack={true}
                                            selectedValue={values.maritalStatus}
                                            onChange={val => setFieldValue("maritalStatus", val)}
                                            // onBlur={() => setFieldTouched("maritalStatus", true)}
                                            error={touched.maritalStatus && errors.maritalStatus}
                                            disabled={isDisable}
                                        />
                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            onClick={getTechReligionList}
                                            label={'دین *'}
                                            listBox={true}
                                            value={techReligionResData?.find(c => c?.id == values?.religion) || null}
                                            defaultVal={values?.religion}
                                            onChange={val => setFieldValue("religion", val.id)}
                                            // onBlur={() => techFormik.setFieldTouched("religion", true)}
                                            error={touched.religion && errors.religion}
                                            listItems={techReligionResData}
                                            listBoxHolder={'انتخاب کنید'}
                                            disable={isDisable}
                                        />
                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            label={'محل صدور (استان) *'}
                                            listBox={true}
                                            value={techProvincesResData?.find(c => c?.id == values.province) || null}
                                            defaultVal={values?.province}
                                            onChange={(val) => {
                                                setFieldValue("province", val.id)
                                                getTechCityList(val.id)
                                                console.log(val)
                                                setFieldValue("city", null);
                                            }}
                                            // onBlur={() => techFormik.setFieldTouched("province", true)}
                                            error={touched.province && errors.province}
                                            listItems={techProvincesResData}
                                            listBoxHolder={'انتخاب کنید'}
                                            disable={isDisable}
                                        />
                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            // disable={!values.province?.id}
                                            disable={!values?.province || isDisable}
                                            label={'محل صدور (شهرستان) *'}
                                            listBox={true}
                                            value={techCityResData?.find(c => c?.id == values?.city) || null}
                                            defaultVal={values.city}
                                            onChange={val => setFieldValue("city", val.id)}
                                            // onBlur={() => techFormik.setFieldTouched("city", true)}
                                            error={touched.city && errors.city}
                                            listItems={techCityResData}
                                            listBoxHolder={'انتخاب کنید'}
                                        />
                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            label={'شماره شناسنامه *'}
                                            value={values.shenasname}
                                            onChange={e => setFieldValue("shenasname", e.target.value)}
                                            // onBlur={() => setFieldTouched("shenasname", true)}
                                            error={touched.shenasname && errors.shenasname}
                                            holder={'مثلا 183'}
                                            disable={isDisable}
                                        />

                                    </div>
                                    <div className="col-span-1 mt-[25px]">
                                        <MainInput2
                                            label={'شماره تلفن همراه *'}
                                            value={values.mobile}
                                            onChange={e => setFieldValue("mobile", e.target.value)}
                                            // onBlur={() => setFieldTouched("mobile", true)}
                                            error={touched.mobile && errors.mobile}
                                            holder={'مثلا 09120869362'}
                                            disable={isDisable}
                                        />
                                    </div>
                                    {(!openDegreeRepresentative && resData?.vaziatCo === null) && <div className="col-span-1 mt-[25px]">
                                        <div className="w-full">
                                            <p className=" text-[15px] font-IRANYekanBold mb-2">مدرک تحصیلی *</p>
                                            <button onClick={handleTechDegreeCheck} className="w-full h-[40px] bg-mainOrange shadow-mainBlueButtonShadow rounded-[5px] flex justify-center items-center">
                                                <p className="text-[15px] text-white font-IRANYekanBold">وارد کردن مدرک تحصیلی</p>
                                            </button>
                                        </div>
                                    </div>}
                                    {(openDegreeRepresentative || isDisable) && <div className="col-span-3 minxl:col-span-2 h800:col-span-1 mt-[50px] px-[28px]">
                                        <div className='flex justify-between md:flex-col-reverse'>
                                            <p className="text-[18px] font-IRANYekanExtra mb-[11px]">لیست مدارک تحصیلی مدیر</p>
                                            <div className='md:w-full md:flex md:justify-end'>
                                                {!isDisable &&
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowAddManagerEducationalDegreeModal(true)}
                                                        className="h-[40px] md:w-[200px] px-[18px] rounded-[6px] mb-2 md:mb-3 bg-mainOrange shadow-mainBlueButtonShadow flex items-center justify-center"
                                                    >
                                                        <p className="text-[14px] text-white font-IRANYekanBold">
                                                            + افزودن مدرک تحصیلی
                                                        </p>
                                                    </button>
                                                }
                                            </div>
                                        </div>
                                        <div className="w-full"><DashboardTable1 data={tableData2} columns={tableColumns1} /></div>

                                    </div>}


                                </div>
                            );
                        }}
                    </Formik>

                </div>}
                <div className="mt-[22px] pl-8 w-full flex justify-end">
                    {isDisable ?
                        <div>
                            <button onClick={() => navigate("/user/requestInformation/additional")} className="h-[48px] py-[9px] px-[22px] flex justify-center items-center rounded-[5px] shadow-mainBlueButtonShadow bg-mainBlue">
                                <p className="text-[18px] text-white font-IRANYekanExtra">گام بعدی</p>
                            </button>

                        </div>
                        :

                        <div>
                            {((technicalRepresentativeDefinition && needModir) || !needModir) && <button onClick={submitAll} className="h-[48px] py-[9px] px-[22px] flex justify-center items-center rounded-[5px] shadow-mainBlueButtonShadow bg-mainBlue">
                                <p className="text-[18px] text-white font-IRANYekanExtra">ثبت و رفتن به گام بعدی</p>
                            </button>}
                            <p className='text-darkRed font-IRANYekanBold pt-2'>{backError}</p>
                        </div>
                    }

                </div>

            </div>}
            {protest &&
                <div className='w-full border-t-[1px] mt-4 border-borderColor pt-6 px-[100px]'>
                    <div className='w-full flex items-end justify-between'>
                        <div>
                            <p className='text-[18px] font-IRANYekanExtra'>مراحل طی شده</p>
                            <p className='text-[15px] font-IRANYekanMedium mt-2'>این درخواست در بازه‌ی مجاز برای ثبت اعتراض است. در صورت نیاز می‌توانید اعتراض خود را ثبت کنید.</p>
                        </div>
                        <button className='px-[22px] h-[48px] bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'>
                            <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت اعتراض</p>
                        </button>
                    </div>
                    <div className="w-full mt-5"><DashboardTable1 data={tableData1} columns={tableColumns2} /></div>

                </div>
            }

            {showAddEducationalDegreeModal && (
                <MainModal
                    title="افزودن مدرک تحصیلی"
                    big
                    setShowModal={setShowAddEducationalDegreeModal}
                    text={
                        <div className="w-full grid grid-cols-12 gap-3">
                            <div className="col-span-6 sm:col-span-12 mt-[20px]">
                                <MainInput2
                                    onClick={getFieldOfStudyList}
                                    label={'رشته تحصیلی *'}
                                    listBox={true}
                                    value={degreeFormik.values.field}
                                    onChange={val => degreeFormik.setFieldValue("field", val)}
                                    onBlur={() => degreeFormik.setFieldTouched("field", true)}
                                    error={degreeFormik.touched.field && degreeFormik.errors.field}
                                    listItems={fieldOfStudyResData}
                                    listBoxHolder={'انتخاب کنید'}
                                />
                            </div>
                            <div className="col-span-6 sm:col-span-12 mt-[20px]">
                                <MainInput2
                                    onClick={getDegreeList}
                                    label={'مدرک تحصیلی *'}
                                    listBox={true}
                                    value={degreeFormik.values.degree}
                                    onChange={val => degreeFormik.setFieldValue("degree", val)}
                                    onBlur={() => degreeFormik.setFieldTouched("degree", true)}
                                    error={degreeFormik.touched.degree && degreeFormik.errors.degree}
                                    listItems={degreeResData}
                                    listBoxHolder={'انتخاب کنید'}
                                />
                            </div>
                            <div className="col-span-6 sm:col-span-12 mt-[20px]">
                                <MainInput2
                                    label={'دانشگاه *'}
                                    value={degreeFormik.values.university}
                                    onChange={e => degreeFormik.setFieldValue("university", e.target.value)}
                                    onBlur={() => degreeFormik.setFieldTouched("university", true)}
                                    error={degreeFormik.touched.university && degreeFormik.errors.university}
                                    holder={'دانشگاه'} />
                            </div>
                            {/* <div className="col-span-5 sm:col-span-8 mt-[20px]">
                                <MainInput2
                                    label={'تاریخ اخذ مدرک *'}
                                    value={degreeFormik.values.date}
                                    onChange={e => degreeFormik.setFieldValue("date", e)}
                                    error={degreeFormik.touched.date && degreeFormik.errors.date}
                                    date={true}
                                />
                            </div> */}
                            <div className='col-span-2 sm:col-span-4 mt-[20px] flex justify-center items-end'>
                                <button onClick={handleAddDegree} className={`w-full h-[40px] ${(degreeFormik.touched.university && degreeFormik.errors.university) || (degreeFormik.touched.date && degreeFormik.errors.date) ? 'mb-[22px]' : 'mb-0'}  rounded-md bg-mainOrange flex justify-center items-center text-[18px] text-white font-IRANYekanBold`}>+ افزودن</button>
                            </div>

                            <div className="col-span-12 mt-[40px]">
                                <div className='flex justify-between md:flex-col-reverse'>
                                    <p className="text-[18px] font-IRANYekanExtra mb-[11px]">لیست مدارک تحصیلی</p>

                                </div>
                                <div className="w-full"><DashboardTable1 data={tableData} columns={tableColumns1} /></div>

                            </div>
                        </div>

                    }
                    modalButton={
                        <div className="w-full flex justify-center gap-3 mt-4">
                            <button
                                onClick={() => (setShowAddEducationalDegreeModal(false))}
                                type="button"
                                className="w-[100px] h-[46px] text-[17px] text-white font-IRANYekanBold rounded-md bg-lightBlue flex justify-center items-center"
                            >
                                بستن
                            </button>
                            <button
                                onClick={() => (setShowAddEducationalDegreeModal(false))}
                                type="button"
                                className="w-[100px] h-[46px] text-[17px] text-white font-IRANYekanBold rounded-md bg-mainBlue flex justify-center items-center"
                            >
                                ثبت
                            </button>
                        </div>
                    }
                />
            )}
            {showAddManagerEducationalDegreeModal && (
                <MainModal
                    title="افزودن مدرک تحصیلی مدیر فنی"
                    big
                    setShowModal={setShowAddManagerEducationalDegreeModal}
                    text={
                        <div className="w-full grid grid-cols-12 gap-3">
                            <div className="col-span-6 mt-[20px]">
                                <MainInput2
                                    onClick={getFieldOfStudyList}
                                    label={'رشته تحصیلی *'}
                                    listBox={true}
                                    value={degreeTechnicalFormik.values.field}
                                    onChange={val => degreeTechnicalFormik.setFieldValue("field", val)}
                                    onBlur={() => degreeTechnicalFormik.setFieldTouched("field", true)}
                                    error={degreeTechnicalFormik.touched.field && degreeTechnicalFormik.errors.field}
                                    listItems={fieldOfStudyResData}
                                    listBoxHolder={'انتخاب کنید'}
                                />
                            </div>
                            <div className="col-span-6 mt-[20px]">
                                <MainInput2
                                    onClick={getDegreeList}
                                    label={'مدرک تحصیلی *'}
                                    listBox={true}
                                    value={degreeTechnicalFormik.values.degree}
                                    onChange={val => degreeTechnicalFormik.setFieldValue("degree", val)}
                                    onBlur={() => degreeTechnicalFormik.setFieldTouched("degree", true)}
                                    error={degreeTechnicalFormik.touched.degree && degreeTechnicalFormik.errors.degree}
                                    listItems={degreeResData}
                                    listBoxHolder={'انتخاب کنید'}
                                />
                            </div>
                            <div className="col-span-6 mt-[20px]">
                                <MainInput2
                                    label={'دانشگاه *'}
                                    value={degreeTechnicalFormik.values.university}
                                    onChange={e => degreeTechnicalFormik.setFieldValue("university", e.target.value)}
                                    onBlur={() => degreeTechnicalFormik.setFieldTouched("university", true)}
                                    error={degreeTechnicalFormik.touched.university && degreeTechnicalFormik.errors.university}
                                    holder={'دانشگاه'} />
                            </div>
                            {/* <div className="col-span-5 mt-[20px]">
                                <MainInput2
                                    label={'تاریخ اخذ مدرک *'}
                                    value={degreeTechnicalFormik.values.date}
                                    onChange={e => degreeTechnicalFormik.setFieldValue("date", e)}
                                    error={degreeTechnicalFormik.touched.date && degreeTechnicalFormik.errors.date}
                                    date={true}
                                />
                            </div> */}
                            <div className='col-span-2 mt-[20px] flex justify-center items-end'>
                                <button onClick={handleAddDegreeTechnical} className={`w-full h-[40px] ${(degreeTechnicalFormik.touched.university && degreeTechnicalFormik.errors.university) || (degreeTechnicalFormik.touched.date && degreeTechnicalFormik.errors.date) ? 'mb-[22px]' : 'mb-0'}  rounded-md bg-mainOrange flex justify-center items-center text-[18px] text-white font-IRANYekanBold`}>+ افزودن</button>
                            </div>

                            <div className="col-span-12 mt-[40px]">
                                <div className='flex justify-between md:flex-col-reverse'>
                                    <p className="text-[18px] font-IRANYekanExtra mb-[11px]">لیست مدارک تحصیلی</p>

                                </div>
                                <div className="w-full"><DashboardTable1 data={tableData2} columns={tableColumns1} /></div>

                            </div>
                        </div>

                    }
                    modalButton={
                        <div className="w-full flex justify-center gap-3 mt-4">
                            <button
                                onClick={() => (setShowAddManagerEducationalDegreeModal(false))}
                                type="button"
                                className="w-[100px] h-[46px] text-[17px] text-white font-IRANYekanBold rounded-md bg-lightBlue flex justify-center items-center"
                            >
                                بستن
                            </button>
                            <button
                                onClick={() => (setShowAddManagerEducationalDegreeModal(false))}
                                type="button"
                                className="w-[100px] h-[46px] text-[17px] text-white font-IRANYekanBold rounded-md bg-mainBlue flex justify-center items-center"
                            >
                                ثبت
                            </button>
                        </div>
                    }
                />
            )}


        </div>

    )
}
export default UserRequestInformationPersonalPage;