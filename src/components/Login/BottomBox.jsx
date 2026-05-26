

const BottomBox = ({ mode }) => {

    return (
        <div className={`${mode ? "bg-mainBlue" : "bg-[#15367B]"} h-[65px] px-[100px] py-[25px] grid  grid-cols-5 sticky bottom-0`}>
            <span className="text-white text-[14px] font-IRANYekanMedium">
                بازدید کل : 1256903
            </span>
            <span className="text-white text-[14px] text-center font-IRANYekanMedium">
                آمار بازدید امروز : 95
            </span>
            <span className="text-white text-[14px] text-center font-IRANYekanMedium">
                کاربران آنلاین : 95
            </span>
            <span className="text-white text-[14px] text-center font-IRANYekanMedium">
                نمایش آی‌پی : 192.185.1.1
            </span>
            <span className="text-white text-[14px] font-IRANYekanMedium text-left">
                مرورگر : Chrome
            </span>
        </div>
    )
}

export default BottomBox;