import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1, MainModal, MainButton } from "../../../components";
import Ok from '../../../assets/icons/UserIcon/Ok';
import { axiosReq } from "../../../commons/axiosReq";
import Warning from '../../../assets/icons/UserIcon/Warning';
import Trash from '../../../assets/icons/UserIcon/Trash';
import NotOk from '../../../assets/icons/UserIcon/NotOk';
import { useSearchParams } from 'react-router-dom';
import moment from 'jalali-moment';
import * as Yup from "yup";
import { useFormik } from "formik";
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
    {
        name: 'date',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>تاریخ اخذ مدرک</p></div>,
    },
    {
        name: 'Operation',
        title: <div className='w-full flex justify-end pl-16'><p className='text-[18px] font-IRANYekanExtra'>عملیات</p></div>,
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

const tableData2 = [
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
    const [personalInfo, setPersonalInfo] = useState(false);
    const [religion, setReligion] = useState(null);
    const [resData, setResData] = useState(null);
    const [resData2, setResData2] = useState([]);
    const [resData3, setResData3] = useState(null);
    const [religionResData, setReligionResData] = useState(null);
    const [provincesResData, setProvincesResData] = useState(null);
    const [fieldOfStudyResData, setFieldOfStudyResData] = useState(null);
    const [resDataTech, setResDataTech] = useState([]);
    const [degreeResData, setDegreeResData] = useState(null);
    const [openDegreeRepresentative, setOpenDegreeRepresentative] = useState(false);
    const [technicalRepresentative, setTechnicalRepresentative] = useState(true);
    const [showAddEducationalDegreeModal, setShowAddEducationalDegreeModal] = useState(false);
    const [showAddManagerEducationalDegreeModal, setShowAddManagerEducationalDegreeModal] = useState(false);
    const [technicalRepresentativeDefinition, setTechnicalRepresentativeDefinition] = useState(false);
    const [degrees, setDegrees] = useState([]);
    const [searchParams] = useSearchParams();

    const trackingId = searchParams.get('trackingId');
    const token = searchParams.get('token');
    const editId = searchParams.get('edit');

    const userSchema = Yup.object({
        email: Yup.string().trim().email("فرمت ایمیل صحیح نیست").notRequired(),
        shenasname: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(10, "حداکثر ۱۰ رقم مجاز است"),
        maritalStatus: Yup.string().required("این فیلد الزامی است"),
        religion: Yup.object().required("این فیلد الزامی است"),
        province: Yup.object().required("این فیلد الزامی است"),
        city: Yup.object().required("این فیلد الزامی است"),
    });

    const technicalSchema = Yup.object({
        nationalCode: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(10, "حداکثر ۱۰ رقم مجاز است"),
        birthDay: Yup.string().required("این فیلد الزامی است"),
        email: Yup.string().trim().email("فرمت ایمیل صحیح نیست").notRequired(),
        // name: Yup.string().required("این فیلد الزامی است").matches(/^[آ-یa-zA-Z\s]+$/, "فقط حروف مجاز است"),
        // lastName: Yup.string().required("این فیلد الزامی است").matches(/^[آ-یa-zA-Z\s]+$/, "فقط حروف مجاز است"),
        // fatherName: Yup.string().required("این فیلد الزامی است").matches(/^[آ-یa-zA-Z\s]+$/, "فقط حروف مجاز است"),
        // gender: Yup.string().required("این فیلد الزامی است"),
        maritalStatus: Yup.string().required("این فیلد الزامی است"),
        religion: Yup.object().required("این فیلد الزامی است"),
        province: Yup.object().required("این فیلد الزامی است"),
        city: Yup.object().required("این فیلد الزامی است"),
        shenasname: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(10, "حداکثر ۱۰ رقم مجاز است"),
        mobile: Yup.string().required("این فیلد الزامی است").matches(/^\d+$/, "فقط عدد مجاز است").max(11, "حداکثر ۱۱ رقم مجاز است"),
    });

    const degreeSchema = Yup.object({
        field: Yup.object().required("این فیلد الزامی است"),
        degree: Yup.object().required("این فیلد الزامی است"),
        university: Yup.string().required("این فیلد الزامی است"),
        date: Yup.string().required("این فیلد الزامی است"),
    });

    const degreeTechnicalSchema = Yup.object({
        field: Yup.object().required("این فیلد الزامی است"),
        degree: Yup.object().required("این فیلد الزامی است"),
        university: Yup.string().required("این فیلد الزامی است"),
        date: Yup.string().required("این فیلد الزامی است"),
    });

    const userForm = {
        email: "",
        shenasname: "",
        maritalStatus: "",
        religion: "",
        province: "",
        city: "",
    };
    const technicalForm = {
        nationalCode: "",
        birthDay: "",
        email: "",
        // name: "",
        // lastName: "",
        // fatherName: "",
        // gender: "",
        maritalStatus: "",
        religion: "",
        province: "",
        city: "",
        shenasname: "",
        mobile: "",
    };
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

    const userFormik = useFormik({
        initialValues: userForm,
        validationSchema: userSchema,
        onSubmit: () => { },
    });
    const techFormik = useFormik({
        initialValues: technicalForm,
        validationSchema: technicalSchema,
        onSubmit: () => { },
    });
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

    const handleDegreeCheck = async () => {
        alert('ggg');
        const userErrors = await userFormik.validateForm();

        userFormik.setTouched(
            Object.keys(userFormik.values).reduce((a, c) => {
                a[c] = true;
                return a;
            }, {})
        );

        if (Object.keys(userErrors).length === 0) {
            setOpenDegree(true);
        }
    };

    const handleTechDegreeCheck = async () => {
        alert('ggg');
        const techErrors = await techFormik.validateForm();
        console.log(techErrors);
        techFormik.setTouched(
            Object.keys(techFormik.values).reduce((a, c) => {
                a[c] = true;
                return a;
            }, {})
        );

        if (Object.keys(techErrors).length === 0) {
            setOpenDegreeRepresentative(true);
        }
    };


    useEffect(() => {
        getData();
    }, []);

    useEffect(() => {
        if (openDegree) {
            getData2();
        }
    }, [openDegree]);

    useEffect(() => {
        getData3();
    }, [personalInfo]);

    // useEffect(() => {
    //     if (religion) {
    //         getReligionList();
    //     }
    // }, [religion]);

    // const getData = async () => {
    //     try {
    //         const res = await axiosReq("user/GetUserIdentity/1", "get");
    //         if ((res?.status === 200 || res?.status === 204)) {
    //             setResData(res.data.data);
    //             console.log(res.data.data);
    //         } else {
    //             console.warn("Unexpected API structure:", res);
    //         }
    //     } catch (err) {
    //         console.error("❌ Error fetching alerts:", err);
    //     }
    // };
    // const getData = async () => {
    //     try {
    //         const params = new URLSearchParams({
    //             trackingId: 2,
    //             token: "6E750E3B-B1E2-4B80-AE8D-603A907ADCAA",
    //         });

    //         // only append editId if it is not null
    //         if (editId !== null && editId !== undefined) {
    //             params.append("editId", editId);
    //         }

    //         const url = `request/GetInfoRequest?${params.toString()}`;
    //         console.log("Final URL:", url); // debug

    //         const res = await axiosReq(url, "get");

    //         if (res?.status === 200 || res?.status === 204) {
    //             setResData(res.data.data);
    //             console.log(res.data.data);
    //         } else {
    //             console.warn("Unexpected API structure:", res);
    //         }

    //     } catch (err) {
    //         console.error("❌ Error fetching alerts:", err);
    //     }
    // };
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
                setResData(res.data.data);
            } else {
                // اگر API گفت که این trackingId/token معتبر نیست
                window.location.href = SSO_REDIRECT_URL;
            }
        } catch (err) {
            // هر ارور → یعنی token مشکل دارد
            window.location.href = SSO_REDIRECT_URL;
        }
    };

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


    const getData3 = async () => {
        try {
            const res = await axiosReq("userIdentityDto", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                setResData3(res.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    const getReligionList = async () => {
        if (religionResData) return;
        try {
            const res = await axiosReq("baseInfo/GetRelegions", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                setReligionResData(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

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
        };

        setDegrees(prev => [...prev, newDegree]);
        degreeFormik.resetForm();
    };
    const tableData = degrees.map(item => ({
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
        date: (
            <p className="text-[14px] font-IRANYekanMedium">
                {item.date}
            </p>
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

        const newItem = {
            fieldOfStudy: (
                <p className="text-[14px] font-IRANYekanMedium">
                    {degreeTechnicalFormik.values.field.name}
                </p>
            ),
            degree: (
                <p className="text-[14px] font-IRANYekanMedium">
                    {degreeTechnicalFormik.values.degree.name}
                </p>
            ),
            university: (
                <p className="text-[14px] font-IRANYekanMedium">
                    {degreeTechnicalFormik.values.university}
                </p>
            ),
            date: (
                <p className="text-[14px] font-IRANYekanMedium">
                    {degreeTechnicalFormik.values.date}
                </p>
            ),
            Operation: (
                <p className="text-[14px] font-IRANYekanMedium pl-[67px] flex justify-end">
                    <button className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center">
                        <Trash />
                    </button>
                </p>
            ),
        };

        setResDataTech(prev => [...prev, newItem]);
        degreeTechnicalFormik.resetForm({ values: degreeTechnicalFormik.initialValues });
    };

    const submitAll = async () => {
        alert('mnmn');
        try {
            const userErrors = await userFormik.validateForm();
            const techErrors = await techFormik.validateForm();
            // const degreeErrors = await degreeFormik.validateForm();
            // const degreeTechnicalErrors = await degreeTechnicalFormik.validateForm();

            userFormik.setTouched(
                Object.keys(userFormik.values).reduce((a, c) => {
                    a[c] = true;
                    return a;
                }, {})
            );

            techFormik.setTouched(
                Object.keys(techFormik.values).reduce((a, c) => {
                    a[c] = true;
                    return a;
                }, {})
            );

            degreeFormik.setTouched(
                Object.keys(degreeFormik.values).reduce((a, c) => {
                    a[c] = true;
                    return a;
                }, {})
            );

            // degreeTechnicalFormik.setTouched(
            //     Object.keys(degreeTechnicalFormik.values).reduce((a, c) => {
            //         a[c] = true;
            //         return a;
            //     }, {})
            // );

            if (
                Object.keys(userErrors).length > 0 ||
                Object.keys(techErrors).length > 0
                // ||
                // Object.keys(degreeErrors).length > 0
                // ||
                // Object.keys(degreeTechnicalErrors).length > 0
            )
                return;

            const payload = {
                shensNum: userFormik.values.shenasname,
                email: userFormik.values.email,
                dinCo: userFormik.values.religion?.id,
                vazTaaholCo: userFormik.values.maritalStatus === "single" ? 1 : 2,
                sodoorPlace: userFormik.values.city?.name,

                name: resData?.name,
                family: resData?.lastName,
                fatherName: resData?.fatherName,
                codeMeli: resData?.nationalCode,
                birthDay: resData?.birthDay,

                modirCodeMelli: techFormik.values.nationalCode,
                modirMobile: techFormik.values.mobile,
                modeirGen: resData?.gender,
                modirProvince: techFormik.values.province?.name,
                modirDin: techFormik.values.religion?.id,
                modirEmail: techFormik.values.email,
                modirBirthDate: techFormik.values.birthDay,

                madarek: degrees.map(d => ({
                    idm: d.idm ?? 0,
                    reshtehTahsiliId: d.reshtehTahsiliId,
                    maghtaTahsiliId: d.maghtaTahsiliId,
                    date: d.date,
                    universityName: d.universityName,
                }))
            };

            const res = await axiosReq("request/createUserRequestInfo", "post", { user: payload });

            if (res?.status === 200 || res?.status === 204) {
                navigate("/user/requestInformation/additional");
            }
        } catch (err) {
            console.log("submit error:", err);
        }
    };

    function toShamsi(dateString) {
        return "\u200E" + moment(dateString).format("jYYYY/jMM/jDD");
    }

    const getGender = v => v === 1 ? "مرد" : v === 0 ? "زن" : "";

    return (
        <div className="w-full pb-14">
            <div className="py-[40px] px-[100px] z940:px-[25px] grid grid-cols-3 minxl:grid-cols-2 h800:grid-cols-1 gap-3">
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'نوع شخصیت'} value={resData?.userType} disable={true} /></div>
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'شماره تلفن همراه'} value={resData?.mobile} disable={true} /></div>
                <div className="col-span-1 mt-[25px]">
                    <MainInput2
                        label="ایمیل"
                        value={userFormik.values.email}
                        onChange={e => userFormik.setFieldValue("email", e.target.value)}
                        onBlur={() => userFormik.setFieldTouched("email", true)}
                        error={userFormik.touched.email && userFormik.errors.email}
                        holder="ایمیل خود را وارد کنید"
                    />
                </div>
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام'} value={resData?.name} disable={true} /></div>
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام خانوادگی'} value={resData?.family} disable={true} /></div>
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'شماره ملی'} value={resData?.codeMelli} disable={true} /></div>
                <div className="col-span-1 mt-[25px]">
                    <MainInput2
                        label={'شماره شناسنامه *'}
                        value={userFormik.values.shenasname}
                        onChange={e => userFormik.setFieldValue("shenasname", e.target.value)}
                        onBlur={() => userFormik.setFieldTouched("shenasname", true)}
                        error={userFormik.touched.shenasname && userFormik.errors.shenasname}
                        holder={'مثلا 183'} />
                </div>
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام پدر'} value={resData?.fatherName} disable={true} /></div>
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'تاریخ تولد'} value={toShamsi(resData?.birthDay)} disable={true} /></div>
                <div className="col-span-1 mt-[25px]"><MainInput2 label={'جنسیت'} value={getGender(resData?.gender)} disable={true} /></div>
                <div className="col-span-1 mt-[25px]">
                    <MainRadioInput
                        radioName={'maritalStatus'}
                        title={'وضعیت تاهل *'}
                        text1={'مجرد'}
                        text2={'متاهل'}
                        value1={'single'}
                        value2={'married'}
                        smallBlack={true}
                        selectedValue={userFormik.values.maritalStatus}
                        onChange={val => userFormik.setFieldValue("maritalStatus", val)}
                        onBlur={() => userFormik.setFieldTouched("maritalStatus", true)}
                        error={userFormik.touched.maritalStatus && userFormik.errors.maritalStatus}
                    />
                </div>
                <div className="col-span-1 mt-[25px]">
                    <MainInput2
                        onClick={getReligionList}
                        label={'دین *'}
                        listBox={true}
                        value={userFormik.values.religion}
                        onChange={val => userFormik.setFieldValue("religion", val)}
                        onBlur={() => userFormik.setFieldTouched("religion", true)}
                        error={userFormik.touched.religion && userFormik.errors.religion}
                        listItems={religionResData}
                        listBoxHolder={'انتخاب کنید'}
                    />
                </div>
                <div className="col-span-1 mt-[25px]">
                    <MainInput2
                        onClick={getProvincesList}
                        label={'محل صدور (استان) *'}
                        listBox={true}
                        value={userFormik.values.province}
                        onChange={val => userFormik.setFieldValue("province", val)}
                        onBlur={() => userFormik.setFieldTouched("province", true)}
                        error={userFormik.touched.province && userFormik.errors.province}
                        listItems={provincesResData}
                        listBoxHolder={'انتخاب کنید'}
                    />
                </div>
                <div className="col-span-1 mt-[25px]">
                    <MainInput2
                        onClick={getProvincesList}
                        label={'محل صدور (شهرستان) *'}
                        listBox={true}
                        value={userFormik.values.city}
                        onChange={val => userFormik.setFieldValue("city", val)}
                        onBlur={() => userFormik.setFieldTouched("city", true)}
                        error={userFormik.touched.city && userFormik.errors.city}
                        listItems={provincesResData}
                        listBoxHolder={'انتخاب کنید'}
                    />
                </div>
                {!openDegree && <div className="col-span-1 mt-[25px]">
                    <div className="w-full">
                        <p className=" text-[15px] font-IRANYekanBold mb-2">مدرک تحصیلی *</p>
                        <button onClick={handleDegreeCheck} className="w-full h-[40px] bg-mainOrange shadow-mainBlueButtonShadow rounded-[5px] flex justify-center items-center">
                            <p className="text-[15px] text-white font-IRANYekanBold">استعلام مدرک تحصیلی</p>
                        </button>
                    </div>
                </div>}
                {openDegree && <div className="col-span-3 minxl:col-span-2 h800:col-span-1 mt-[50px] px-[28px]">
                    <div className='flex justify-between md:flex-col-reverse'>
                        <p className="text-[18px] font-IRANYekanExtra mb-[11px]">لیست مدارک تحصیلی</p>
                        <div className='md:w-full md:flex md:justify-end'>
                            <button
                                type="button"
                                onClick={() => setShowAddEducationalDegreeModal(true)}
                                className="h-[40px] md:w-[200px] px-[18px] rounded-[6px] mb-2 md:mb-3 bg-mainOrange shadow-mainBlueButtonShadow flex items-center justify-center"
                            >
                                <p className="text-[14px] text-white font-IRANYekanBold">
                                    + افزودن مدرک تحصیلی
                                </p>
                            </button>
                        </div>
                    </div>
                    <div className="w-full"><DashboardTable1 data={tableData} columns={tableColumns1} /></div>

                </div>}


            </div>
            {technicalRepresentative && <div className='w-full border-t-[1px] border-borderColor pt-3'>
                {!technicalRepresentativeDefinition && <div className='w-full p-5 flex e1440:flex-col justify-start items-center'>
                    <p className='text-[15px] font-IRANYekanBold'>اطلاعاتی که در قسمت بالا ثبت شده اطلاعات مدیرعامل است،در صورت نیاز می‌توانید یک نفر به عنوان مدیر فنی تعریف کنید.</p>
                    <div className='e1440:flex e1440:w-full e1440:justify-end e1440:mt-3'>
                        <button onClick={() => setTechnicalRepresentativeDefinition(prev => !prev)} className='py-[7px] px-[11px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow flex justify-center items-center mr-4'>
                            <p className='text-[15px] text-white font-IRANYekanBold'>تعریف مدیر فنی</p>
                        </button>
                    </div>
                </div>}
                {technicalRepresentativeDefinition && <div className='w-full p-5'>
                    <p className='text-[18px] font-IRANYekanExtra'>اطلاعات هویتی مدیر فنی</p>
                    <div className='px-[80px] z940:px-[8px] grid grid-cols-3 minxl:grid-cols-2 h800:grid-cols-1 gap-3'>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                label={'شماره ملی *'}
                                value={techFormik.values.nationalCode}
                                onChange={e => techFormik.setFieldValue("nationalCode", e.target.value)}
                                onBlur={() => techFormik.setFieldTouched("nationalCode", true)}
                                error={techFormik.touched.nationalCode && techFormik.errors.nationalCode}
                                holder={'مثلا 0020698547'}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                label={'تاریخ تولد'}
                                value={techFormik.values.birthDay}
                                onChange={e => techFormik.setFieldValue("birthDay", e)}
                                error={techFormik.touched.birthDay && techFormik.errors.birthDay}
                                date={true}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                label={'آدرس پست الکترونیکی'}
                                value={techFormik.values.email}
                                onChange={e => techFormik.setFieldValue("email", e.target.value)}
                                onBlur={() => techFormik.setFieldTouched("email", true)}
                                error={techFormik.touched.email && techFormik.errors.email}
                                holder={'مثلا info@yahoo.com'}
                            />
                        </div>
                        {/* <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام *'} holder={'مثلا علی'} /></div>
                        <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام خانوادگی *'} holder={'مثلا دانایی'} /></div>
                        <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام پدر *'} holder={'مثلا دانایی'} /></div>
                        <div className="col-span-1 mt-[25px]"><MainInput2 label={'جنسیت*'} holder={'مثلا مرد'} /></div> */}
                        <div className="col-span-1 mt-[25px]">
                            <MainRadioInput
                                radioName={'maritalStatus2'}
                                title={'وضعیت تاهل *'}
                                text1={'مجرد'}
                                text2={'متاهل'}
                                value1={'single'}
                                value2={'married'}
                                smallBlack={true}
                                selectedValue={techFormik.values.maritalStatus}
                                onChange={val => techFormik.setFieldValue("maritalStatus", val)}
                                onBlur={() => techFormik.setFieldTouched("maritalStatus", true)}
                                error={techFormik.touched.maritalStatus && techFormik.errors.maritalStatus}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                onClick={getReligionList}
                                label={'دین *'}
                                listBox={true}
                                value={techFormik.values.religion}
                                onChange={val => techFormik.setFieldValue("religion", val)}
                                onBlur={() => techFormik.setFieldTouched("religion", true)}
                                error={techFormik.touched.religion && techFormik.errors.religion}
                                listItems={religionResData}
                                listBoxHolder={'انتخاب کنید'}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                onClick={getProvincesList}
                                label={'محل صدور (استان) *'}
                                listBox={true}
                                value={techFormik.values.province}
                                onChange={val => techFormik.setFieldValue("province", val)}
                                onBlur={() => techFormik.setFieldTouched("province", true)}
                                error={techFormik.touched.province && techFormik.errors.province}
                                listItems={provincesResData}
                                listBoxHolder={'انتخاب کنید'}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                onClick={getProvincesList}
                                label={'محل صدور (شهرستان) *'}
                                listBox={true}
                                value={techFormik.values.city}
                                onChange={val => techFormik.setFieldValue("city", val)}
                                onBlur={() => techFormik.setFieldTouched("city", true)}
                                error={techFormik.touched.city && techFormik.errors.city}
                                listItems={provincesResData}
                                listBoxHolder={'انتخاب کنید'}
                            />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                label={'شماره شناسنامه *'}
                                value={techFormik.values.shenasname}
                                onChange={e => techFormik.setFieldValue("shenasname", e.target.value)}
                                onBlur={() => techFormik.setFieldTouched("shenasname", true)}
                                error={techFormik.touched.shenasname && techFormik.errors.shenasname}
                                holder={'مثلا 183'} />
                        </div>
                        <div className="col-span-1 mt-[25px]">
                            <MainInput2
                                label={'شماره تلفن همراه *'}
                                value={techFormik.values.mobile}
                                onChange={e => techFormik.setFieldValue("mobile", e.target.value)}
                                onBlur={() => techFormik.setFieldTouched("mobile", true)}
                                error={techFormik.touched.mobile && techFormik.errors.mobile}
                                holder={'مثلا 09120869362'}
                            />
                        </div>
                        {!openDegreeRepresentative && <div className="col-span-1 mt-[25px]">
                            <div className="w-full">
                                <p className=" text-[15px] font-IRANYekanBold mb-2">مدرک تحصیلی *</p>
                                <button onClick={handleTechDegreeCheck} className="w-full h-[40px] bg-mainOrange shadow-mainBlueButtonShadow rounded-[5px] flex justify-center items-center">
                                    <p className="text-[15px] text-white font-IRANYekanBold">وارد کردن مدرک تحصیلی</p>
                                </button>
                            </div>
                        </div>}
                        {openDegreeRepresentative && <div className="col-span-3 minxl:col-span-2 h800:col-span-1 mt-[50px] px-[28px]">
                            <div className='flex justify-between md:flex-col-reverse'>
                                <p className="text-[18px] font-IRANYekanExtra mb-[11px]">لیست مدارک تحصیلی</p>
                                <div className='md:w-full md:flex md:justify-end'>
                                    <button
                                        type="button"
                                        onClick={() => setShowAddManagerEducationalDegreeModal(true)}
                                        className="h-[40px] md:w-[200px] px-[18px] rounded-[6px] mb-2 md:mb-3 bg-mainOrange shadow-mainBlueButtonShadow flex items-center justify-center"
                                    >
                                        <p className="text-[14px] text-white font-IRANYekanBold">
                                            + افزودن مدرک تحصیلی
                                        </p>
                                    </button>
                                </div>
                            </div>
                            <div className="w-full"><DashboardTable1 data={resDataTech} columns={tableColumns1} /></div>

                        </div>}


                    </div>
                    <div className="mt-[22px] w-full flex justify-end">
                        {technicalRepresentativeDefinition && <button onClick={submitAll} className="h-[48px] py-[9px] px-[22px] flex justify-center items-center rounded-[5px] shadow-mainBlueButtonShadow bg-mainBlue">
                            <p className="text-[18px] text-white font-IRANYekanExtra">ثبت و رفتن به گام بعدی</p>
                        </button>}
                    </div>
                </div>}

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
                            <div className="col-span-5 sm:col-span-12 mt-[20px]">
                                <MainInput2
                                    label={'دانشگاه *'}
                                    value={degreeFormik.values.university}
                                    onChange={e => degreeFormik.setFieldValue("university", e.target.value)}
                                    onBlur={() => degreeFormik.setFieldTouched("university", true)}
                                    error={degreeFormik.touched.university && degreeFormik.errors.university}
                                    holder={'دانشگاه'} />
                            </div>
                            <div className="col-span-5 sm:col-span-8 mt-[20px]">
                                <MainInput2
                                    label={'تاریخ اخذ مدرک *'}
                                    value={degreeFormik.values.date}
                                    onChange={e => degreeFormik.setFieldValue("date", e)}
                                    error={degreeFormik.touched.date && degreeFormik.errors.date}
                                    date={true}
                                />
                            </div>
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
                            <div className="col-span-5 mt-[20px]">
                                <MainInput2
                                    label={'دانشگاه *'}
                                    value={degreeTechnicalFormik.values.university}
                                    onChange={e => degreeTechnicalFormik.setFieldValue("university", e.target.value)}
                                    onBlur={() => degreeTechnicalFormik.setFieldTouched("university", true)}
                                    error={degreeTechnicalFormik.touched.university && degreeTechnicalFormik.errors.university}
                                    holder={'دانشگاه'} />
                            </div>
                            <div className="col-span-5 mt-[20px]">
                                <MainInput2
                                    label={'تاریخ اخذ مدرک *'}
                                    value={degreeTechnicalFormik.values.date}
                                    onChange={e => degreeTechnicalFormik.setFieldValue("date", e)}
                                    error={degreeTechnicalFormik.touched.date && degreeTechnicalFormik.errors.date}
                                    date={true}
                                />
                            </div>
                            <div className='col-span-2 mt-[20px] flex justify-center items-end'>
                                <button onClick={handleAddDegreeTechnical} className={`w-full h-[40px] ${(degreeTechnicalFormik.touched.university && degreeTechnicalFormik.errors.university) || (degreeTechnicalFormik.touched.date && degreeTechnicalFormik.errors.date) ? 'mb-[22px]' : 'mb-0'}  rounded-md bg-mainOrange flex justify-center items-center text-[18px] text-white font-IRANYekanBold`}>+ افزودن</button>
                            </div>

                            <div className="col-span-12 mt-[40px]">
                                <div className='flex justify-between md:flex-col-reverse'>
                                    <p className="text-[18px] font-IRANYekanExtra mb-[11px]">لیست مدارک تحصیلی</p>

                                </div>
                                <div className="w-full"><DashboardTable1 data={resDataTech} columns={tableColumns1} /></div>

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