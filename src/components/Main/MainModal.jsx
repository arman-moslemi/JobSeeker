import Cross from "../../assets/icons/UserIcon/Cross";

const MainModal = ({ title, text, modalButton, noCross, setShowModal, big, mid }) => {
    return (
        <>
            <div
                className="justify-center items-center overflow-visible flex  fixed inset-0 z-50 outline-none focus:outline-none"
            >
                <div className={`relative mx-auto mb-10 mt-10 ${big ? 'w-[65%] max-h-[750px] overflow-y-auto overflow-x-visible md:w-[95%] z940:w-[80%]' : mid ? 'w-[42%] md:w-[95%] z940:w-[80%]' : 'w-[35%] md:w-[95%] z940:w-[80%]'}`}>

                    <div className="border-0 rounded-[6px]  shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
                        {title ?
                            <div className="w-full h-[60px] border-b-[1px] px-[25px]  border-borderGray flex justify-between items-center">
                                <p className="font-IRANYekanExtra text-[18px] ">{title}</p>
                                {noCross ? null :
                                    <button onClick={() => setShowModal(false)}><Cross /></button>
                                }
                            </div>
                            :
                            <div className="w-full  border-b-[1px] px-[15px] py-[10px] border-borderGray flex justify-between items-center">
                                <p className="font-IRANYekanBold text-[20px] text-mainBlue"></p>
                                {noCross ? null :
                                    <button onClick={() => setShowModal(false)}><Cross /></button>
                                }
                            </div>}
                        <div className="p-[25px] w-full">
                            <p className="font-IRANYekanBold text-[15px]">{text}</p>
                        </div>
                        <div className={` ${modalButton ? 'pt-[20px] pb-[30px]' : 'pt-0 pb-3'} px-[25px] w-full flex justify-center`}>{modalButton}</div>

                    </div>
                </div>
            </div>
            <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
        </>
    )
}

export default MainModal;