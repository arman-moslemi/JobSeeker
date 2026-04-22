const ProvincialHeadDashboardMainBox = ({ icon, title, mainComponent, buttonComponent }) => {
    return (
        <div className="w-full h-full p-5 bg-white rounded-[15px]">
            <div className="flex sm:flex-col justify-between items-center mb-5">
                <div className="flex sm:w-full  justify-start items-center">
                    <div className="w-[35px] h-[35px] bg-lightYellow rounded-full flex justify-center items-center ml-[13px]">
                        {icon}
                    </div>
                    <p className="text-[18px] font-IRANYekanExtra">{title}</p>
                </div>
                <div className="sm:w-full sm:flex sm:justify-end"><div className=" sm:w-[150px] q339:w-full sm:mt-3">{buttonComponent}</div></div>

            </div>
            <div className="w-full">{mainComponent}</div>
        </div>
    )
}

export default ProvincialHeadDashboardMainBox;