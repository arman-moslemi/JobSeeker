import React, { useState, useMemo, useEffect } from "react";
import { axiosReq } from "../../commons/axiosReq";
import Cookies from "universal-cookie";

const BottomBox = ({ mode, getFromCookie }) => {

    const [resData, setResData] = useState(null);


    useEffect(() => {
        console.log(getFromCookie);
        if (getFromCookie) {
            const cookies = new Cookies();
            const data = cookies.get("FooterData");
            setResData(data ?? null);
        } else {
            getFooterProps();
        }
    }, []);

    const getFooterProps = async () => {
        try {
            const res = await axiosReq("user/FooterProps", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                setResData(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };


    return (
        <div className={`${mode ? "bg-mainBlue" : "bg-[#15367B]"} h-[65px] px-[100px] lg:h-auto lg:px-[10px] py-[25px] grid  grid-cols-5 lg:grid-cols-3 sticky bottom-0`}>
            <span className="text-white text-[14px] font-IRANYekanMedium">
                کاربران سامانه : {resData?.totalViews}
            </span>
            <span className="text-white text-[14px] text-center font-IRANYekanMedium">
                آمار بازدید امروز : {resData?.todayViews}
            </span>
            <span className="text-white text-[14px] text-center font-IRANYekanMedium">
                کاربران آنلاین : 1
            </span>
            <span className="text-white text-[14px] text-center font-IRANYekanMedium lg:mt-[20px]">
                نمایش آی‌پی : {resData?.ip}
            </span>
            <span className="text-white text-[14px] font-IRANYekanMedium text-left lg:mt-[20px]">
                مرورگر : {resData?.browser}
            </span>
        </div>
    )
}

export default BottomBox;