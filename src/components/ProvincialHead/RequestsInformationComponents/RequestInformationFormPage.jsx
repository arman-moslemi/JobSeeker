import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1 } from "../..";
import Date from '../../../assets/icons/UserIcon/Date';



const RequestInformationJobPage = ({ data }) => {
    const navigate = useNavigate();
    return (
        <div className="w-full py-[40px] px-[100px] z940:px-[25px] flex flex-col gap-6">
            {/* 1 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    1. هدف شما از تاسیس دفتر مشاوره شغلی و کاریابی غیردولتی خارجی چیست؟
                    به طور خلاصه بیان کنید.
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k01}

                />
            </div>

            {/* 2 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    2. کشور هدف شما برای اعزام نیروی کار کدام است؟ دلایل انتخاب خود را
                    بیان نمایید.
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k02}

                />
            </div>

            {/* 3 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    3. در زمینه قوانین کار، مهاجرت و ویزای کار کشور هدف توضیحات مختصری
                    ارائه نمایید.
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k03}

                />
            </div>

            {/* 4 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    4. قرارداد بین‌المللی با کارفرمای خارجی چگونه منعقد می‌گردد؟
                    دربرگیرنده چه مواردی می‌باشد؟
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k04}

                />
            </div>

            {/* 5 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    5. برنامه عملیاتی شما در زمینه شناسایی و کسب فرصت‌های شغلی،
                    بکارگماری و اعزام نیروی کار به کشور هدف چیست؟
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k05}

                />
            </div>

            {/* 6 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    6. به نظر شما چه تفاوتی بین مهاجرت، اعزام نیروی کار و خروج نخبگان و
                    دانش‌آموختگان وجود دارد؟ توضیح دهید.
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k06}

                />
            </div>

            {/* 7 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    7. راهکارهای شما برای حل چالش‌های اعزام نیروی کار به خارج از کشور
                    چیست؟
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k07}

                />
            </div>

            {/* 8 */}
            <div>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    8. پیش‌بینی شما برای به‌کارگیری نیروی کار ایرانی در کشور هدف،
                    سالانه چند نفر است و در چه رسته‌های شغلی می‌باشد؟
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k08}

                />
            </div>

            {/* 9 - English */}
            <div style={{ direction: "ltr" }}>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    9. summarize your motivation, work plans and goals for establishing
                    recruitment agencies.
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k09}

                />
            </div>

            {/* 10 - English */}
            <div style={{ direction: "ltr" }}>
                <p className="text-[15px] font-IRANYekanBold mb-2">
                    10. explain the rules and regulations of migration of your
                    destination country you are familiar with.
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k10}

                />
            </div>

            {/* 11 - English */}
            <div style={{ direction: "ltr" }}>
                <p className="text-[15px] font-IRANYekanBold mb-2 text-left ">
                    11.what is difference between migration and sending labour force
                    abroad?
                </p>
                <MainInput2
                    longTextDisable={true}
                    value={data?.k11}

                />
            </div>
        </div>
    )
}

export default RequestInformationJobPage;