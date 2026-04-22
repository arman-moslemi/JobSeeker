
import { MainInput2, MainButton, MainModal } from "../../components";
import { useState } from "react";
const typeList = [
    {
        id: 1,
        name: 'حقیقی'
    }, {
        id: 2,
        name: 'حقوقی'
    }
]
const cityList = [
    {
        id: 1,
        name: 'دماوند'
    }, {
        id: 2,
        name: 'فیروزکوه'
    }
]
const AddOldAgencyForm = () => {
    const [type,
        setType] = useState("all");
    const [city,
        setCity] = useState("all");
    const [showModal,
        setShowModal] = useState(false);

    return (
        <>
            <div className="grid gap-4 grid-cols-6 h800:grid-cols-3">
                <div className="col-span-3 xl:col-span-4 b1115:col-span-3">
                    <MainInput2
                        label={'متقاضی تاسیس کاریابی غیردولتی در قالب شخصیت : '}
                        listBox={true}
                        listItems={typeList}
                        onChange={(item) => setType(item)} />
                </div>
                <div className="col-span-3 xl:hidden b1115:flex h800:hidden">

                </div>
                <div className="col-span-3">
                    <MainInput2 holder={'نام را اینجا وارد کنید'} label={'نام'} />
                </div>
                <div className="col-span-3">
                    <MainInput2 holder={'نام خانوادگی را اینجا وارد کنید'} label={'نام خانوادگی'} />
                </div>
                <div className="col-span-3">
                    <MainInput2 holder={'کد ملی را اینجا وارد کنید'} label={'کد ملی'} />
                </div>
                <div className="col-span-3">
                    <MainInput2
                        label={'شهرستان'}
                        listBox={true}
                        listItems={cityList}
                        onChange={(item) => setCity(item)} />
                </div>

            </div>
            <div className="w-[150px] block mr-auto mt-4">
                <MainButton label={'ثبت نهایی'} bgColor="bg-[#F26419]" onClick={() => setShowModal(true)} />
            </div>

            {showModal && (
                <MainModal title={' ثبت کاریابی قدیمی'}
                    mid={true}
                    setShowModal={setShowModal}
                    text={

                        <div className='flex flex-col w-full'>
                            <div className="w-full mt-[10px]">
                                <p className="font-IRANYekanMedium text-center text-black text-[15px]">
                                    ثبت کاریابی قدیمی با موفقیت انجام شد !
                                </p>
                            </div>
                            <div className='w-full flex justify-center'>
                                <button onClick={() => { setShowModal(false) }} className='w-[145px] h-[48px] mt-10 bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'>
                                    <p className='text-[18px] text-white font-IRANYekanExtra'>بستن</p>
                                </button>
                            </div>
                        </div>
                    } />
            )}
        </>
    )
}

export default AddOldAgencyForm;