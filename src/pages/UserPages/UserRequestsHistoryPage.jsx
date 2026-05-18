import React, { useState, useEffect } from 'react';
import { OrbitProgress } from 'react-loading-indicators';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainTable2, MainButton, MainModal } from "../../components";
import Date from '../../assets/icons/UserIcon/Date';
import Eye from '../../assets/icons/UserIcon/Eye';
import Info from '../../assets/icons/UserIcon/InfoTab';
import Analysis from '../../assets/icons/UserIcon/Analysis';
import { axiosReq } from "../../commons/axiosReq";
import Cookies from 'universal-cookie';

const tableColumns1 = [
    {
        name: 'row',
        title: <div className='w-full flex justify-start'><p>ردیف</p></div>,
    },
    {
        name: 'number',
        title: <div className='w-full flex justify-start'><p>شماره درخواست</p></div>,
    },
    {
        name: 'requestType',
        title: <div className='w-full flex justify-center'><p>نوع درخواست</p></div>,
    },
    {
        name: 'employmentType',
        title: <div className='w-full flex justify-center'><p>نوع کاریابی</p></div>,
    },

    {
        name: 'date',
        title: <div className='w-full flex justify-center'><p>تاریخ ثبت درخواست</p></div>,
    },
    {
        name: 'latestStatus',
        title: <div className='w-full flex justify-center'><p>آخرین وضعیت</p></div>,
    },
    {
        name: 'view',
        title: <div className='w-full flex justify-end pl-6'><p>مشاهده پرونده</p></div>,
    },
];

const UserRequestsHistoryPage = () => {

    const navigate = useNavigate();
    const [protest, setProtest] = useState(true);
    const [requestTypeResData, setRequestTypeResData] = useState(null);
    const [page, setPage] = useState(1);
    const [row, setRow] = useState(10);
    const [count, setCount] = useState();
    const [tableData, setTableData] = useState([]);
    const [employmentTypeResData, setEmploymentTypeResData] = useState(null);
    const [requestStatusResData, setRequestStatusResData] = useState(null);
    const [tableLoading, setTableLoading] = useState(true);
    const [viewInfoModal, setViewInfoModal] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState("");

    const [filters, setFilters] = useState({
        requestType: 0,
        employmentType: 0,
        requestStatus: "",
        fromDate: "",
        toDate: "",
        noeShakhsCo: 0,
    });
    const updateFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
        }));
    };


    const getTableData = async () => {
        setTableLoading(true);
        try {
            // const params = new URLSearchParams();

            // params.append("pageNumber", page);
            // params.append("pageSize", row);
            // params.append("nationalCode", "6469566308");

            // if (filters.employmentType)
            //     params.append("karyabiTypeCo", filters.employmentType);

            // if (filters.requestStatus)
            //     params.append("vaziatCode", filters.requestStatus);

            // if (filters.fromDate)
            //     params.append("startDate", filters.fromDate);

            // if (filters.toDate)
            //     params.append("endDate", filters.toDate);

            // if (filters.requestType)
            //     params.append("requestType", filters.requestType);

            // const response = await axiosReq(
            //     `request/GetKaryabiRequestsByUser?${params.toString()}`,
            //     "get"
            // );
                            const cookies = new Cookies();
                                          const userNationalCode = cookies.get("userNationalCode");
            var noe = filters.noeShakhsCo ? filters.noeShakhsCo : "";
            const response = await axiosReq("request/GetKaryabiRequestsByUser?pageNumber=" + page + "&pageSize=" + row + "&karyabiTypeCo=" + filters.employmentType + "&vaziatCode=" + noe + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate + "&nationalCode=" + userNationalCode + "&requestType=" + filters.requestType + "&noeShakhsCo=" + filters.noeShakhsCo, "get");
            console.log("Response from getTableData API:");
            console.log(response)

            if (response?.status === 200 || response?.status === 204) {
                var prot = []
                setCount(response.data?.count)
                const list = response?.data?.data?.data ?? [];
                const mapped = list.map((u, index) => ({
                    row: index + 1,
                    number: u.requestNumber,
                    requestType: u.requestType,
                    employmentType: u.karyabiType,
                    date: u.insertDate,
                    latestStatus: u.vaziatName,
                    view: u.idm,
                }));

                setTableData(mapped);
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
        finally {
            setTableLoading(false);
        }
    };

    const getRequestTypeList = async () => {
        if (requestTypeResData) return;
        try {
            const res = await axiosReq("baseInfo/GetRequestTypes", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.id, name: item.title })
                });
                setRequestTypeResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getEmploymentTypeList = async () => {
        if (employmentTypeResData) return;
        try {
            const res = await axiosReq("baseInfo/GetKaryabiTypes", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.id, name: item.karyabiType })
                });
                setEmploymentTypeResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getRequestStatusList = async (employmentTypeId) => {
        if (!employmentTypeId) return;
        try {
            const res = await axiosReq(`baseInfo/GetVaziat/${employmentTypeId}`, "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.code, name: item.desc1 })
                });
                setRequestStatusResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    useEffect(() => {
        getTableData();
    }, [page, row, filters.employmentType, filters.requestStatus, filters.fromDate, filters.toDate, filters.requestType]);

    useEffect(() => {
        getRequestTypeList();
        getEmploymentTypeList();
    }, []);

    const tableData1 = tableData.map((data, index) => ({

        row: <div className='w-full flex justify-start'><p>{data.row}</p></div>,
        number: <div className='w-full flex justify-start'><p>{data.number}</p></div>,
        requestType: <div className='w-full flex justify-center'><p>{data.requestType}</p></div>,
        employmentType: <div className='w-full flex justify-center'><p>{data.employmentType}</p></div>,
        date: <div className='w-full flex justify-center'><p>{data.date}</p></div>,
        latestStatus: <div className='w-full flex justify-center'><div onClick={() => { setSelectedStatus(data.latestStatus); setViewInfoModal(true); }} className='cursor-pointer'><Info /></div></div>,
        view: <div className='w-full flex justify-end pl-12'><button onClick={() => navigate(`/user/requestInformation/personal?edit=${data.view}`)} className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Eye color={'#F6AE2D'} /></button></div>,

    }));

    return (
        <div className="w-full px-[23px] pt-[57px] pb-[70px]">
            <div className="w-full rounded-[15px] bg-white px-[24px] pt-[30px] pb-[70px]" >
                <div className="w-[180px] flex justify-end mr-auto">
                    <MainButton label={'دانلود اکسل'}
                        icon={<Analysis />}
                    />
                </div>
                <div className="w-full grid grid-cols-12 e1440:grid-cols-11 minxl:grid-cols-7 sm:grid-cols-4 gap-2 mt-4">
                    <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
                        <MainInput2
                            label={'نوع درخواست'}
                            listBox={true}
                            listBoxHolder={'انتخاب کنید'}
                            listItems={requestTypeResData}
                            value={requestTypeResData?.find(x => x.id === filters.requestType)}
                            onChange={(item) => updateFilter('requestType', item.id)}
                        />
                    </div>
                    <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
                        <MainInput2
                            label={'نوع کاریابی'}
                            listBox={true}
                            listBoxHolder={'انتخاب کنید'}
                            listItems={employmentTypeResData}
                            value={employmentTypeResData?.find(x => x.id === filters.employmentType)}
                            onChange={(item) => {
                                updateFilter('employmentType', item.id);
                                updateFilter('requestStatus', null);
                                setRequestStatusResData(null);
                                getRequestStatusList(item.id);
                            }}
                        />
                    </div>
                    <div className="col-span-3 minxl:col-span-3 sm:col-span-4">
                        <MainInput2
                            label={'وضعیت درخواست'}
                            listBox={true}
                            listBoxHolder={'انتخاب کنید'}
                            listItems={requestStatusResData}
                            disable={!filters.employmentType}
                            value={requestStatusResData?.find(x => x.id === filters.requestStatus)}
                            onChange={(item) => updateFilter('requestStatus', item.id)}
                        />
                    </div>
                    <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
                        <MainInput2
                            date={true}
                            leftIcon={<Date />}
                            label={'از تاریخ '}
                            value={filters.fromDate}
                            onChange={(val) => updateFilter('fromDate', val)}
                        />
                    </div>
                    <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
                        <MainInput2
                            date={true}
                            leftIcon={<Date />}
                            label={'تا تاریخ '}
                            value={filters.toDate}
                            onChange={(val) => updateFilter('toDate', val)}
                        />
                    </div>
                </div>
                <div className='w-full mt-6'>
                    {tableLoading ?
                        <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
                        :
                        <MainTable2 data={tableData1} columns={tableColumns1} count={count} page={page} setPage={setPage} row={row} setRow={setRow} />
                    }
                </div>
            </div>
            {viewInfoModal && (
                <MainModal
                    title={'آخرین وضعیت'}

                    setShowModal={setViewInfoModal}
                    text={
                        <p className='font-IRANYekanBold text-[17px]'>{selectedStatus}</p>
                    }
                />
            )}
        </div>
    )
}

export default UserRequestsHistoryPage;