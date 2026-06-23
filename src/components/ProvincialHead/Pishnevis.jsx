
import rightLogo from "../../files/sideLogo.png";
import leftLogo from "../../files/flagOfIran.png";

const Pishnevis = ({ }) => {

    return (
        <div className="w-[210mm] h-[297mm] bg-white p-2">
            <div className="w-full h-full border-2 p-[2px]">
                <div className="w-full h-full border-2 py-8 px-1 ">
                    <div className="w-full flex justify-between pt-1">
                        <div className="w-32 h-32 flex items-center justify-center pr-6 pl-1">
                            <img
                                src={rightLogo}
                                alt="right-logo"
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>
                        <div className="pt-7 px-6 flex flex-col items-center">
                            <p className="font-IRANYekanExtra text-[20px] text-center leading-8">مجوز دفتر مشاوره شغلی و کاریابی غیر دولتی استان {"مرکزی"}</p>
                            <p className="font-IRANYekanMedium text-[15px] mt-[6px]">ویژه اشخاص {"حقیقی"}</p>
                        </div>
                        <div className="w-32 h-32 flex items-center justify-center pt-3">
                            <img
                                src={leftLogo}
                                alt="left-logo"
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>

                    </div>
                    <div className="px-6 pt-16">
                        <p className="font-IRANYekanBold text-[17px]">شماره ثبت : {"2859"}</p>
                        <p className="font-IRANYekanBold text-[17px] mt-2">تاریخ صدور : {"11/3/1405"}</p>
                    </div>
                    <div className="px-6 pt-24">
                        {/* <p className="font-IRANYekanMedium text-[19px] text-justify leading-9">
                            بدین وسیله به آقای / خانم <span className="font-IRANYekanExtra text-[19px]">{" "}{"امیر مفید"}{" "}</span>
                            فرزند <span className="font-IRANYekanExtra text-[19px]">{" "}{"حسین"}{" "}</span>
                            با تاریخ تولد <span className="font-IRANYekanExtra text-[19px]">{" "}{"۸/۲/۱۳۷۶"}{" "}</span>
                            صادره از <span className="font-IRANYekanExtra text-[19px]">{" "}{"تهران"}{" "}</span>
                            کد ملی <span className="font-IRANYekanExtra text-[19px]">{" "}{"۲۶۵۳۸۹۷۶۳۶"}{" "}</span>
                            مجوز تاسیس کاریابی <span className="font-IRANYekanExtra text-[19px]">{" "}{"داخلی (فیزیکی)"}{" "}</span>
                            با نام <span className="font-IRANYekanExtra text-[19px]">{" "}{"فناوران"}{" "}</span>
                            صرفاً به منظور فعالیت در شهرستان <span className="font-IRANYekanExtra text-[19px]">{" "}{"اراک"}{" "}</span>
                            را اعطا می نماید.
                        </p> */}
                        <p className="font-IRANYekanMedium text-[19px] text-justify leading-9">
                            بدین وسیله به شرکت <span className="font-IRANYekanExtra text-[19px]">{" "}{"اکسیس"}{" "}</span>
                            با شناسه ملی <span className="font-IRANYekanExtra text-[19px]">{" "}{"۶۵۳۸۹۷۶۳۴۸"}{" "}</span>
                            به نمایندگی آقای / خانم <span className="font-IRANYekanExtra text-[19px]">{" "}{"امیر مفید"}{" "}</span>
                            فرزند <span className="font-IRANYekanExtra text-[19px]">{" "}{"حسین"}{" "}</span>
                            با تاریخ تولد <span className="font-IRANYekanExtra text-[19px]">{" "}{"۸/۲/۱۳۷۶"}{" "}</span>
                            صادره از <span className="font-IRANYekanExtra text-[19px]">{" "}{"تهران"}{" "}</span>
                            کد ملی <span className="font-IRANYekanExtra text-[19px]">{" "}{"۲۶۵۳۸۹۷۶۳۶"}{" "}</span>
                            مجوز تاسیس کاریابی <span className="font-IRANYekanExtra text-[19px]">{" "}{"داخلی (فیزیکی)"}{" "}</span>
                            با نام <span className="font-IRANYekanExtra text-[19px]">{" "}{"فناوران"}{" "}</span>
                            صرفاً به منظور فعالیت در شهرستان <span className="font-IRANYekanExtra text-[19px]">{" "}{"اراک"}{" "}</span>
                            را اعطا می نماید.
                        </p>
                    </div>
                    <div className="px-6 pt-16">
                        <p className="font-IRANYekanMedium text-[17px] text-justify leading-9">این مجوز قابل انتقال به غیر نبوده و مدت اعتبار آن از تاریخ صدور به مدت ۵ سال می باشد.</p>
                    </div>
                    <div className="px-6 pt-24 flex justify-end">
                        <div className="w-48 h-24 border-2 border-dashed rounded-xl flex justify-center items-center">
                            <p className="font-IRANYekanExtra text-[20px]">محل امضا</p>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    )
}

export default Pishnevis;