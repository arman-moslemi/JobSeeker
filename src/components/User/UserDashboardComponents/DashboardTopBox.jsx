const DashboardTopBox = ({ title, number, icon }) => {
    return (
        <div className="w-full h-full py-[15px] px-[13px] flex justify-start items-center">
            <div>{icon}</div>
            <div className="mr-[10px]">
                <p className="text-[16px] text-white font-IRANYekanExtra">{title}</p>
                <div className="flex items-center mt-[1px]">
                    <p className="text-[18px] text-white font-IRANYekanExtra ml-[6px]">{number}</p>
                    <p className="text-[16px] text-white font-IRANYekanMedium">مورد</p>
                </div>
            </div>
        </div>
    )
}

export default DashboardTopBox;