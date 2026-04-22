import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../..";
import Date from '../../../assets/icons/UserIcon/Date';



const RequestInformationJobPage = () => {
    const navigate = useNavigate();
    return (
        <div className="w-full pb-[96px] pt-[40px] px-[100px] grid grid-cols-3 gap-3">
            <div className="col-span-1 mt-[25px]"><MainInput2 label={'عنوان شغل قبلی'} disable={true} value={'مثلا تدریس زبان انگلیسی'} /></div>
            <div className="col-span-1 mt-[25px]"><MainInput2 label={'سمت شغل قبلی'} disable={true} value={'مثلا دبیر'} /></div>
            <div className="col-span-1 mt-[25px]"><MainInput2 label={'نام محل خدمت'} disable={true} value={'مثلا موسسه زبان نیکو'} /></div>
            <div className="col-span-1 mt-[25px]">
                <p className='text-[15px] font-IRANYekanBold mb-[18px]'>نوع محل خدمت</p>
                <div className='w-full grid grid-cols-10 gap-3'>
                    <div className='flex items-center col-span-4'>
                        <input type="checkbox" className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]" name="state" id="1" />
                        <label className="font-IRANYekanBold text-[15px]">خصوصی</label>
                    </div>
                    <div className='flex items-center col-span-6'>
                        <input type="checkbox" className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]" name="state" id="2" />
                        <label className="font-IRANYekanBold text-[15px]">تعاونی</label>
                    </div>


                </div>
            </div>
            <div className="col-span-1 mt-[25px]"><MainInput2 disable={true} value={'1404/05/12'} leftIcon={<Date />} label={'تاریخ شروع فعالیت'} /></div>
            <div className="col-span-1 mt-[25px] grid grid-cols-10 gap-3">
                <div className="col-span-6"><MainInput2 disable={true} value={'1404/05/12'} leftIcon={<Date />} label={'تاریخ خاتمه فعالیت'} /></div>
                <div className="col-span-4">
                    <div className='flex items-center mt-[38px]'>
                        <input type="checkbox" className="w-[22px] h-[22px] border-[1px] rounded-2xl ml-[6px]" name="state" id="1" />
                        <label className="font-IRANYekanBold text-[15px]">مشغول به کار</label>
                    </div>
                </div>
            </div>
          
        </div>
    )
}

export default RequestInformationJobPage;