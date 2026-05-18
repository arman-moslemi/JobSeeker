import { useState, useEffect } from "react";
import { UserNoticesBox } from "../../components";
import NoticOK from "../../assets/icons/UserIcon/NoticOK";
import NoticBell from "../../assets/icons/UserIcon/NoticBell";
import NoticX from "../../assets/icons/UserIcon/NoticX";
import { axiosReq } from "../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import TableRight from "../../assets/icons/UserIcon/TableRight";
import TableLeft from "../../assets/icons/UserIcon/TableLeft";
import moment from 'jalali-moment';
import Cookies from "universal-cookie";

const UserNoticesPage = () => {

    const [active, setActive] = useState("all");
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [row] = useState(10);
    const [count, setCount] = useState(0);

    const getNotices = async () => {
        try {
                        const cookies = new Cookies();
                        const userNationalCode = cookies.get("userNationalCode");
            setLoading(true);
            const res = await axiosReq("his/GetHisByUser?pageNumber=" + page + "&pageSize=" + row + "&nationalCode=" + userNationalCode+"&type="+active, "get");
            if (res?.status === 200 || res?.status === 204) {
                setNotices(res?.data?.data?.data || []);
                setCount(res?.data?.data?.count || 0);
            }
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getNotices();
    }, [page,active]);

    const totalPages = Math.ceil(count / row);

    return (
        <div className="w-full px-[23px] xs:px-[8px] pt-[57px] pb-[70px]">
            <div className="w-full rounded-[15px] bg-white px-[77px] minxl:px-4 pt-[50px] pb-[77px]" >
                <div className="w-full flex justify-center items-center">
                    {active === 'all' ?
                        <button className="w-[130px] h-[40px] rounded-[10px] bg-mainBlue flex justify-center items-center ml-[10px] xs:ml-[4px] shadow-mainBlueButtonShadow">
                            <p className="text-[18px] xs:text-[16px] font-IRANYekanExtra text-white">همه</p>
                        </button>
                        :
                        <button onClick={() => setActive("all")} className="w-[130px] h-[40px] rounded-[10px] bg-lightLightBlue flex justify-center items-center ml-[10px] xs:ml-[4px]">
                            <p className="text-[18px] xs:text-[16px] font-IRANYekanExtra text-mainBlue">همه</p>
                        </button>
                    }
                    {active === 'action' ?
                        <button className="w-[130px] h-[40px] rounded-[10px] bg-mainBlue flex justify-center items-center ml-[10px] xs:ml-[4px] shadow-mainBlueButtonShadow">
                            <p className="text-[18px] xs:text-[16px] q339:text-[14px] font-IRANYekanExtra text-white">نیاز به اقدام</p>
                        </button>
                        :
                        <button onClick={() => setActive("action")} className="w-[130px] h-[40px] rounded-[10px] bg-lightLightBlue flex justify-center items-center ml-[10px] xs:ml-[4px]">
                            <p className="text-[18px] xs:text-[16px] q339:text-[14px] font-IRANYekanExtra text-mainBlue">نیاز به اقدام</p>
                        </button>
                    }
                    {active === 'info' ?
                        <button className="w-[130px] h-[40px] rounded-[10px] bg-mainBlue flex justify-center items-center shadow-mainBlueButtonShadow">
                            <p className="text-[18px] xs:text-[16px] font-IRANYekanExtra text-white">اطلاع‌رسانی</p>
                        </button>
                        :
                        <button onClick={() => setActive("info")} className="w-[130px] h-[40px] rounded-[10px] bg-lightLightBlue flex justify-center items-center">
                            <p className="text-[18px] xs:text-[16px] font-IRANYekanExtra text-mainBlue">اطلاع‌رسانی</p>
                        </button>
                    }
                </div>
                {loading ?
                    <div className='w-full flex justify-center mt-[30px]'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
                    :
                    <div className="w-full grid grid-cols-2 h800:grid-cols-1 gap-3 mt-[35px]">
                        {notices.map((item) => (
                            <div className="col-span-1"><UserNoticesBox
                                icon={<div className="w-[48px] h-[48px] rounded-full bg-lightYellow flex justify-center items-center"><NoticBell /></div>}
                                title1={item.vaziatName}
                                title2={"درخواست" + " " + item.rahgiri}
                                date={moment(item.dateIns).locale("fa").format("jYYYY/jMM/jDD")}
                                time={moment(item.dateIns).format("HH:mm")}
                                type={"کاریابی" + " " + item.karyabiType}
                                text={item.info}
                            /></div>
                        ))}
                        {/* <div className="col-span-1"><UserNoticesBox
                            icon={<div className="w-[48px] h-[48px] rounded-full bg-lightGreen flex justify-center items-center"><NoticOK /></div>}
                            title1="اعلام نقص شده"
                            title2="درخواست 12356"
                            date="1404/05/28"
                            time="13:50"
                            type="کاریابی -فیزیکی"
                            text="برخی مدارک بارگذاری‌شده ناقصند یا قالب نامعتبر دارند. لطفاً «اساسنامه شرکت» و «گواهی عدم سوءپیشینه» را مجدداً بارگذاری کنید"
                            mainButton={<button className="px-[17px] h-[37px] bg-mainBlue rounded-[5px] flex justify-center items-center"><p className="text-[15px] text-white font-IRANYekanBold">رفع نقص</p></button>}
                        /></div>
                        <div className="col-span-1"><UserNoticesBox
                            icon={<div className="w-[48px] h-[48px] rounded-full bg-lightRed flex justify-center items-center"><NoticX /></div>}
                            title1="درخواست رد شده"
                            title2="درخواست 12356"
                            date="1404/05/28"
                            time="13:50"
                            type="کاریابی داخلی-فیزیکی"
                            text="درخواست شما به دلیل عدم بارگزاری صحیح مدارک رد شد."
                        /></div>
                        <div className="col-span-1"><UserNoticesBox
                            icon={<div className="w-[48px] h-[48px] rounded-full bg-lightYellow flex justify-center items-center"><NoticBell /></div>}
                            title1="تیکت"
                            title2="درخواست 12356"
                            date="1404/05/28"
                            time="13:50"
                            type="کاریابی داخلی-فیزیکی"
                            text="پاسخی برای تیکت شما ثبت شده است !"
                            mainButton={<button className="px-[6px] h-[37px] bg-mainBlue rounded-[5px] flex justify-center items-center"><p className="text-[15px] text-white font-IRANYekanBold">پاسخ به تیکت</p></button>}
                        /></div> */}
                    </div>
                }

                {/* <div className="flex justify-center items-center mt-8 gap-2">

                    <button
                        disabled={page === 1}
                        onClick={() => setPage(prev => prev - 1)}
                        className="px-2 py-1 bg-lightBlue rounded "
                    >
                        <TableRight />
                    </button>

                    {[...Array(totalPages)].map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setPage(index + 1)}
                            className={`px-3 py-1 rounded ${page === index + 1
                                ? "bg-mainBlue text-white"
                                : "bg-lightLightBlue"
                                }`}
                        >
                            {index + 1}
                        </button>
                    ))}

                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(prev => prev + 1)}
                        className="px-2 py-1 bg-lightBlue rounded "
                    >
                        <TableLeft />
                    </button>

                </div> */}
   <div className="flex justify-center items-center mt-8 gap-2 font-IRANYekanMedium">

                            <p className="text-sm text-right pr-4 mx-2">
                                {((page - 1) * row) + 1}-{count < row * page ? count : row * page} از {count}
                            </p>
                            <div className="flex mr-2">
                                <button
                                    className="w-[38px] h-[38px] bg-lightBlue rounded-[10px] flex justify-center items-center disabled:opacity-40"
                                    onClick={() => setPage && setPage(page + 1)}
                                    disabled={count <= row * page}
                                >
                                    <TableRight />
                                </button>

                                <button
                                    className="w-[38px] h-[38px] bg-mainBlue rounded-[10px] flex justify-center items-center mr-2 disabled:opacity-40"
                                    onClick={() => setPage && setPage(page - 1)}
                                    disabled={page === 1}
                                >
                                    <TableLeft />
                                </button>

                            </div>
                        </div>
            </div>
        </div>
    )
}

export default UserNoticesPage;