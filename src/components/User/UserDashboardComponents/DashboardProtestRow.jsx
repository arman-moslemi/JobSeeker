import Eye from "../../../assets/icons/UserIcon/Eye";
import { useNavigate } from "react-router-dom"
const DashboardProtestRow = ({ mainData }) => {
    const navigate = useNavigate();
    return (
        <div className="w-full h-[80px] rounded-[15px] shadow-lightBlueShadow2 flex items-center overflow-x-auto px-5">
            <div className="w-full grid grid-cols-6 min-w-[750px] gap-3">
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.id}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.title}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.type}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.date}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.category}</p>
                <div className="col-span-1 flex items-center justify-end z940:justify-center">
                    <button className="h-[20px] px-2 flex justify-center items-center" onClick={() => navigate('/user/protests')}>
                        <Eye />
                    </button>
                </div>

            </div>
        </div>
    )
}

export default DashboardProtestRow;