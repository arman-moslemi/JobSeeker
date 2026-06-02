import { useState } from "react";
import { UploadFile, MainButton, MainInput2, MainRadioInput } from "../../../components";
import Date from "../../../assets/icons/UserIcon/Date";
const DefectReReview = ({ handleApprove, handleReject, rejectText, setRejectText, files, setFiles }) => {
    const [decision,
        setDecision] = useState("");
    const [approveDate,
        setApproveDate] = useState(null);

    const handleRadioChange = (value) => {
        setDecision(value); // value یکی از "approved" یا "rejected"
    };
    const agreeCount = 4;
    const disagreeCount = 1;
    const [trueVote, setTrueVote] = useState("");
    const [falseVote, setFalseVote] = useState("");
    return (

        <div className="border-t border-t-lightBlue py-4 mt-[50px]">
            <div className="w-[90%] mx-auto mt-8">

                <div className="mb-[20px]">
                    <span className="font-IRANYekanExtra text-[16px] text-black mt-[50px]">
                        لازم است صورتجلسه را در قالب استاندارد نوشته و بارگذاری کنید. در ابتدا قالب
                        استاندارد را دانلود کرده و پس از تکمیل آن نسخه‌نهایی را بارگذاری کنید.
                    </span>
                </div>
                <div className="grid grid-cols-2 w-[100%] mx-auto
        mt-5">
                    <div className="col-span-1 lg:col-span-2 justify-end">
                        <div className="flex flex-col justify-end">
                            <span className="font-IRANYekanBold mb-2">
                                دانلود قالب صورتجلسه
                            </span>
                            <button
                                className="w-[380px] lg:w-[100%] flex items-center justify-center border bg-backGray cursor-pointer rounded-[5px]  border-dashed border-darkGray  h-[40px]">

                                <svg
                                    width="18"
                                    height="20"
                                    viewBox="0 0 18 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M1 13.2044L1 16.8925C1 17.4514 1.21071 17.9875 1.58579 18.3827C1.96086 18.778 2.46957 19 3 19H15C15.5304 19 16.0391 18.778 16.4142 18.3827C16.7893 17.9875 17 17.4514 17 16.8925V13.2044M9.00112 1V12.9425M9.00112 12.9425L13.5725 8.3793M9.00112 12.9425L4.42969 8.3793"
                                        stroke="#33658A"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round" />
                                </svg>

                                <span className="font-IRANYekanMedium mr-4">
                                    دانلود قالب
                                </span>

                            </button>
                        </div>
                    </div>
                    <div className="col-span-1 lg:col-span-2 lg:mt-[10px] justify-start">
                        <div className="flex flex-col">
                            <span className="font-IRANYekanBold mb-2">
                                بارگذاری فایل صورتجلسه
                            </span>
                            <UploadFile setFile={setFiles} small />
                        </div>
                    </div>
                </div>
                <div className="mt-8 w-full max-w-[500px] mx-auto">
                    <p className="font-IRANYekanBold text-[15px] mb-2">
                        خلاصه آراء اعضای هیئت
                    </p>
                    <div className="border border-borderColor rounded-[10px] overflow-hidden">
                        {/* هدر جدول */}
                        <div className="flex bg-backGray py-2 px-3">
                            <div className="w-1/2 text-right font-IRANYekanBold text-[14px]">
                                نوع رأی
                            </div>
                            <div className="w-1/2 text-center font-IRANYekanBold text-[14px]">
                                تعداد
                            </div>
                        </div>

                        {/* ردیف موافق */}
                        <div className="flex items-center border-t border-borderColor py-2 px-3">
                            <div className="w-1/2 text-right font-IRANYekanMedium text-[14px]">
                                تعداد آراء موافق

                            </div>
                            <div className="w-1/2 text-center font-IRANYekanExtra text-[15px]">
                                <MainInput2
                                    value={trueVote}
                                    onChange={(e) => {
                                        if (/^\d*$/.test(e.target.value)) {
                                            setTrueVote(e.target.value);
                                        }
                                    }}
                                />
                            </div>
                        </div>

                        {/* ردیف مخالف */}
                        <div className="flex items-center border-t border-borderColor py-2 px-3">
                            <div className="w-1/2 text-right font-IRANYekanMedium text-[14px]">
                                تعداد آراء مخالف
                            </div>
                            <div className="w-1/2 text-center font-IRANYekanExtra text-[15px]">
                                <MainInput2
                                    value={falseVote}
                                    onChange={(e) => setFalseVote(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-[20px] mt-10">
                    <span className="font-IRANYekanBold text-[15px] text-black mt-[50px]">
                        ثبت نتیجه نهایی جلسه هیئت استانی
                    </span>
                </div>
                <MainRadioInput radioName={"finalDecision"} onChange={handleRadioChange} // ✅ این‌بار تابع
                    selectedValue={decision} text1={"مورد تایید است"} text2={"مورد تایید نیست"} value1={"approved"} value2={"rejected"} smallBlack={true} />
            </div>
            {/* اگر تایید شد → اینپوت تاریخ */}
            {(decision === "approved" && trueVote && falseVote && Number(trueVote) > Number(falseVote)) && (

                <div className="w-[220px]">
                    {files ?
                        <MainButton
                            onClick={handleApprove}
                            label={'ثبت و ارسال برای متقاضی'}
                            bgColor="bg-mainOrange"
                            className="mr-[70px] mt-[10px]" />
                        : null}

                </div>
            )}

            {/* اگر عدم تایید شد → تکست باکس توضیح */}
            {(decision === "rejected" && trueVote && falseVote && Number(falseVote) > Number(trueVote)) && (
                <div className="my-4 w-[90%] mx-auto ">
                    <p className="font-IRANYekanBold text-[14px] mb-2">
                        علت عدم تایید
                    </p>
                    <textarea
                        className="w-full h-[80px] mb-4 border border-borderColor rounded-[8px] p-2 text-[13px] font-IRANYekanMedium focus:outline-none focus:border-mainBlue"
                        placeholder="علت عدم تایید را وارد کنید..."
                        value={rejectText}
                        onChange={(e) => setRejectText(e.target.value)} />
                    <div className="w-[200px]">
                        {rejectText && files ?
                            <MainButton onClick={handleReject} label={'ثبت و ارسال'} bgColor="bg-mainOrange" className="" />
                            : null}
                    </div>

                </div>
            )}

        </div>

    )
}

export default DefectReReview;