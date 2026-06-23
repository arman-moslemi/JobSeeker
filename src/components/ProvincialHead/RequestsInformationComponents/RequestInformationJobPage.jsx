import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../..";
import Date from '../../../assets/icons/UserIcon/Date';



const RequestInformationJobPage = ({ data }) => {
    const navigate = useNavigate();
    return (
        <div className="w-full pb-[96px] pt-[40px]  px-[100px] z940:px-[5px] grid grid-cols-3 gap-3">
            <div className="col-span-2 mt-[25px] z940:col-span-3"><MainInput2 label={'عنوان و سمت شغل قبلی'} disable={true} value={data?.title} /></div>
            {/* <div className="col-span-1 mt-[25px]"><MainInput2 label={'سمت شغل قبلی'} disable={true} value={data?.title} /></div> */}
            <div className="col-span-1 mt-[25px] z940:col-span-3"><MainInput2 label={'نام محل خدمت'} disable={true} value={data?.locName} /></div>
            <div className="col-span-1 mt-[25px] z940:col-span-3">
                <MainInput2 label={"نوع محل خدمت"} value={data?.noeShoghlCo == 1 ? "دولتی" : data?.noeShoghlCo == 2 ? "خصوصی" : data?.noeShoghlCo == 3 ? "تعاونی" : ""} disable={true} />
            </div>
            <div className="col-span-1 mt-[25px] z940:col-span-3"><MainInput2 disable={true} value={data?.startDate} leftIcon={<Date />} label={'تاریخ شروع فعالیت'} /></div>
            <div className="col-span-1 mt-[25px] z940:col-span-3 grid grid-cols-10 gap-3">
                <div className="col-span-6 z940:col-span-10"><MainInput2 disable={true} value={data?.endDate} leftIcon={<Date />} label={'تاریخ خاتمه فعالیت'} /></div>
                <div className="col-span-4 z940:col-span-10">
                    <div className='flex items-center mt-[38px]'>
                        <input type="checkbox" checked={data?.workedNow} disabled className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]" name="state" id="1" />
                        <label className="font-IRANYekanBold text-[15px]">مشغول به کار</label>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default RequestInformationJobPage;