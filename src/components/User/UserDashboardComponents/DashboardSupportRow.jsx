import Eye from "../../../assets/icons/UserIcon/Eye";

const DashboardSupportRow = ({ mainData }) => {
    return (
        <div className="w-full h-[80px] rounded-[15px] shadow-lightBlueShadow2 flex items-center px-5">
            <div className="w-full grid grid-cols-6 gap-3">
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.id}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.title}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.type}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.category}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.date}</p>
                <div className="col-span-1 flex items-center justify-end">
                    <button className="h-[20px] px-2 flex justify-center items-center">
                        <Eye />
                    </button>
                </div>

            </div>
        </div>
    )
}

export default DashboardSupportRow;