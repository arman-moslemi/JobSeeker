import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1, UploadFile, MainModal } from "../..";
import NoData from '../../../assets/icons/UserIcon/NoData';
import Download from '../../../assets/icons/UserIcon/Download';
import Eye from '../../../assets/icons/UserIcon/Eye';
import MainSearch from '../../../assets/icons/UserIcon/MainSearch';
import Ok from '../../../assets/icons/UserIcon/Ok';
import Warning from '../../../assets/icons/UserIcon/Warning';
import NotOk from '../../../assets/icons/UserIcon/NotOk';
import { axiosReq } from '../../../commons/axiosReq';


const list1 = [
    {
        id: 1,
        name: 'عکس 4*3',
    },
    {
        id: 2,
        name: 'اساسنامه شرکت',
    },
    {
        id: 3,
        name: 'مستندات وب‌سایت (اسکرین شات از صفحه اصلی سایت)',
    },
    {
        id: 4,
        name: 'مدرک زبان ...',
    },
]

const tableColumns1 = [
    {
        name: 'name',
        title: <div className='w-full flex justify-start'><p className='text-[18px] font-IRANYekanExtra'>نام فایل</p></div>,
    },
    {
        name: 'type',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>نوع فایل</p></div>,
    },
    {
        name: 'Operation',
        title: <div className='w-full flex justify-end pl-14'><p className='text-[18px] font-IRANYekanExtra'>عملیات</p></div>,
    }
];



const tableColumns2 = [
    {
        name: 'title',
        title: <div className='w-full flex justify-start'><p className='text-[18px] font-IRANYekanExtra'>گام</p></div>,
    },
    {
        name: 'date',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>آخرین تاریخ به‌روزرسانی</p></div>,
    },
    {
        name: 'status',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>وضعیت</p></div>,
    }

];

const tableData2 = [
    {
        title: <p className="text-[15px] font-IRANYekanMedium">بررسی اولیه مدارک</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">ارسال دعوت‌نامه برای هیئت استانی</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">بررسی قبض مالیاتی</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Warning /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">درخواست شما رد شد.</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightRed flex justify-center items-center'><NotOk /></div></div>,
    },

];




const RequestInformationUploadDocumentsPage = ({ data, requestType }) => {

    const navigate = useNavigate();
    const [isFile, setIsFile] = useState(true);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showRejectReasonModal, setShowRejectReasonModal] = useState(false);
    const [protest, setProtest] = useState(false);
    const [signPreview, setSignPreview] = useState("");
    const [showPicModal, setShowPicModal] = useState(false);

    // const tableData1 = [
    //     {
    //         name: <>{protest ? <p className="text-[14px] text-mainOrange font-IRANYekanMedium">Pic.png</p>
    //             : <p className="text-[14px] font-IRANYekanMedium">Pic.png</p>
    //         }</>,
    //         type: <> {protest ? <p className="text-[14px] text-mainOrange font-IRANYekanMedium">عکس پرسنلی 4*3</p>
    //             : <p className="text-[14px] font-IRANYekanMedium">عکس پرسنلی 4*3</p>
    //         } </>,
    //         Operation: <> {protest ? <div className='flex justify-end items-center'><button onClick={() => setShowRejectReasonModal(true)} className='px-[7px] h-[26px] bg-mainOrange rounded-[5px] flex justify-center items-center'><p className='text-[14px] text-white font-IRANYekanMedium'>مشاهده علت و بارگذاری مجدد</p></button></div>
    //             : <div className='flex justify-end items-center pl-[46px]'><button className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button><button className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Eye color={'#F6AE2D'} /></button></div>
    //         }</>,
    //     },
    //     {
    //         name: <p className="text-[14px] font-IRANYekanMedium">اساسنامه.pdf</p>,
    //         type: <p className="text-[14px] font-IRANYekanMedium">اساسنامه شرکت</p>,
    //         Operation: <div className='flex justify-end items-center pl-[46px]'>
    //             <button className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button>
    //         </div>,
    //     }
    // ];
    const loadSignatureImage = async (fileName) => {
        try {

            const res = await axiosReq(
                `file/GetBase64?fileName=${fileName}`,
                "get"
            );

            setSignPreview(res.data.base64);

        } catch (err) {
            console.log(err);
        }
    };

    const download = async (name) => {
        try {
            const response = await axiosReq(`file/Download/${name}`, "get", {
                responseType: "blob", // important!
            });

            if (response.status === 200) {
                // Create a blob from the response
                const blob = new Blob([response.data], { type: response.headers['content-type'] });
                const url = window.URL.createObjectURL(blob);

                // Create a temporary link element
                const a = document.createElement('a');
                a.href = url;
                a.download = name; // you can also extract filename from headers if needed
                document.body.appendChild(a);
                a.click();

                // Cleanup
                a.remove();
                window.URL.revokeObjectURL(url);
            }
        } catch (error) {
            console.error("Error downloading file:", error);
        }
    };
const downloadBase64File = (base64Data, fileName) => {
  const byteCharacters = atob(base64Data);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
    const tableData1 = data?.existingUploaded?.map((item) => ({
        name: <p className="text-[14px] font-IRANYekanMedium">{item.fileName}</p>,
        type: <p className="text-[14px] font-IRANYekanMedium">{item.fileShowName}</p>,
        Operation: <div className='flex justify-end items-center pl-[46px]'>
            <button onClick={() =>item?.fileBase?downloadBase64File(item?.fileBase,item.fileName)  : download(item.fileName)} className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button>
            <button onClick={() => {item?.fileBase?setSignPreview("data:image/{"+item.fileName+"};base64,"+item?.fileBase)
                : loadSignatureImage(item.fileName); setShowPicModal(true); }} className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center ml-[6px]'><Eye color={'#F6AE2D'} /></button>
        </div>,
    })) || [];

    return (
        <>{requestType === "K010" || requestType === "D010" ? null :
            <div className="w-full pb-[40px] pt-[40px] px-[100px] z940:px-[5px]">
                <div className="w-full px-[50px] z940:px-[5px]">

                    {isFile &&
                        <div className=" mt-[50px] ">
                            <p className="text-[18px] font-IRANYekanExtra mb-[11px] px-[28px]">مدارک و مستندات بارگذاری شده</p>
                            <div className="w-full px-[28px]"><DashboardTable1 data={tableData1} columns={tableColumns1} /></div>

                        </div>
                    }
                    {!isFile && !protest &&
                        <div className='w-full flex flex-col items-center'>
                            <div><NoData /></div>
                            <p className='text-[20px] text-mainOrange font-IRANYekanExtra mt-4'>تاکنون هیچ فایلی بارگذاری نشده است !</p>
                        </div>
                    }
                </div>
            </div>
        }

            {showPicModal && (

                <MainModal
                    big={true}
                    setShowModal={setShowPicModal}
                    text={

                        <div className='flex flex-col items-center'>
                            {signPreview ? (
                                <img
                                    src={signPreview}
                                    alt="فایل"
                                    className="max-h-[200px] max-w-full object-contain border border-borderColor rounded-md p-2 bg-[#fafafa]"
                                />
                            ) : (
                                <div className="w-[260px] h-[120px] flex items-center justify-center border border-dashed border-borderColor rounded-md bg-[#fafafa]">
                                    <span className="text-[13px] font-IRANYekanMedium text-[#777]">
                                        فایل ثبت نشده است.
                                    </span>
                                </div>
                            )}
                        </div>
                    }

                />
            )
            }

        </>
    )
}

export default RequestInformationUploadDocumentsPage;