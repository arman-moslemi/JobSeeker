import MainButton from "../../Main/MainButton";
import { useNavigate } from "react-router-dom";
const DashboardApplicationsAwaitingCompletionOfDocument = ({ mainData }) => {
    const navigate = useNavigate();
    return (
        <div className="w-full h-[80px] bg-lightBlue rounded-[15px] shadow-lightBlueShadow flex items-center overflow-x-auto  px-5">
            <div className="w-full grid grid-cols-6 gap-4 min-w-[750px]">
                <p className="text-[18px] flex items-center text-white font-IRANYekanMedium col-span-1">{mainData.id}</p>
                <p className="text-[18px] flex items-center text-white font-IRANYekanMedium col-span-1">{mainData.title}</p>
                <p className="text-[18px] flex items-center text-white font-IRANYekanMedium col-span-1">{mainData.type}</p>
                <p className="text-[18px] flex items-center text-white font-IRANYekanMedium col-span-1">{mainData.category}</p>
                <p className="text-[18px] flex items-center text-white font-IRANYekanMedium col-span-1">{mainData.date}</p>
                <div className="col-span-1 flex items-center justify-end">
                    <div className="w-[150px]">
                        <MainButton
                            label={'تکمیل مدارک'}

                            onClick={() => navigate(`/user/requestInformation/personal?edit=${mainData.idm}`)}
                            className="h-[48px] min-w-[139px] bg-mainBlue px-5 flex justify-center items-center rounded-[5px] shadow-mainBlueButtonShadow " />


                    </div>
                </div>

            </div>
        </div>
    )
}

export default DashboardApplicationsAwaitingCompletionOfDocument;



