

import MainButton from "../../Main/MainButton";
const UserNoticesBox = ({ icon, title1, title2, date, time, type, text, mainButton }) => {
    return (
        <div className="w-full h-full bg-white p-4 rounded-[10px] shadow-mainBlueButtonShadow">
            <div className="w-full flex xs:flex-col justify-between items-center">
                <div className="flex items-center ml-4">
                    <div>{icon}</div>
                    <div className="mr-[10px]">
                        <p className="text-[16px] font-IRANYekanBold">{title1}</p>
                        <p className="text-[14px] font-IRANYekanMedium mt-[1px]">{title2}</p>
                    </div>
                </div>
                <div className="flex xs:mt-2 xs:pr-6 flex-col justify-center items-end">
                    <div className="flex justify-end items-center">
                        <p className="text-[16px] font-IRANYekanBold">{date}</p>
                        <p className="text-[16px] font-IRANYekanMedium mx-[1px]">-</p>
                        <p className="text-[16px] font-IRANYekanMedium">{time}</p>
                    </div>
                    <p className="text-[14px] font-IRANYekanMedium mt-[1px]">{type}</p>
                </div>
            </div>
            <div className="w-full mt-6 mb-2">
                <p className="w-full text-[15px] font-IRANYekanMedium text-justify">{text}</p>
            </div>
            {mainButton ?
                <div className="w-[140px] mr-auto">
                    <MainButton label={mainButton} />
                </div>

                :
                <div className="h-7"></div>
            }

        </div>
    )
}

export default UserNoticesBox;