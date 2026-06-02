import React, { useMemo, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MainTable, MainInput2, MainTable2 } from "../..";
import { axiosReq } from "../../../commons/axiosReq";
import Cookies from 'universal-cookie';
import Eye from "../../../assets/icons/UserIcon/Eye";

function EyeIcon(props) {
  return (
    <svg width="24" height="17" viewBox="0 0 24 17" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.855 7.85365C21.5954 3.16935 17.1221 0 12 0C6.87791 0 2.40332 3.17156 0.144977 7.85409C0.0496614 8.05442 0 8.27575 0 8.50022C0 8.72469 0.0496614 8.94602 0.144977 9.14635C2.40457 13.8307 6.87791 17 12 17C17.1221 17 21.5967 13.8284 23.855 9.14591C23.9503 8.94558 24 8.72425 24 8.49978C24 8.2753 23.9503 8.05398 23.855 7.85365ZM12 14.875C10.8133 14.875 9.65327 14.5011 8.66657 13.8006C7.67988 13.1001 6.91084 12.1045 6.45671 10.9396C6.00259 9.77473 5.88377 8.49293 6.11528 7.2563C6.34679 6.01967 6.91823 4.88375 7.75735 3.99219C8.59647 3.10063 9.66557 2.49347 10.8295 2.24749C11.9933 2.00151 13.1997 2.12776 14.2961 2.61027C15.3925 3.09278 16.3295 3.90988 16.9888 4.95824C17.6481 6.0066 18 7.23914 18 8.5C18.0004 9.33729 17.8455 10.1665 17.5441 10.9401C17.2427 11.7137 16.8007 12.4167 16.2435 13.0087C15.6863 13.6008 15.0247 14.0703 14.2966 14.3906C13.5684 14.7108 12.788 14.8754 12 14.875ZM12 4.25C11.643 4.2553 11.2882 4.31174 10.9454 4.41779C11.228 4.82582 11.3636 5.32794 11.3276 5.8331C11.2917 6.33826 11.0865 6.81299 10.7494 7.17121C10.4122 7.52943 9.96541 7.74741 9.48997 7.78563C9.01453 7.82384 8.54194 7.67976 8.15791 7.37951C7.93923 8.23552 7.9787 9.14285 8.27078 9.97378C8.56285 10.8047 9.09282 11.5174 9.78608 12.0115C10.4793 12.5057 11.301 12.7564 12.1354 12.7284C12.9698 12.7004 13.7749 12.3951 14.4375 11.8554C15.1 11.3158 15.5866 10.569 15.8287 9.7201C16.0708 8.87124 16.0563 7.96307 15.7872 7.12343C15.5181 6.28379 15.008 5.55494 14.3286 5.03949C13.6492 4.52403 12.8348 4.24791 12 4.25Z" fill="#AAB7CA" />
    </svg>

  );
}


function HistoryIcon(props) {
  return (

    <svg width="34" height="33" viewBox="0 0 34 33" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M17.4507 0.822754H20.4653C22.4657 0.822747 24.034 0.822742 25.2946 0.92573C26.5781 1.0306 27.6385 1.24768 28.5982 1.73671C30.1761 2.54065 31.4589 3.82345 32.2628 5.40127C32.7518 6.36104 32.9689 7.42141 33.0738 8.70495C33.1768 9.96546 33.1768 11.5338 33.1768 13.5342V19.7495C33.1768 23.3913 30.2245 26.3436 26.5827 26.3436H25.7051C25.3427 26.3436 25.0949 26.7096 25.2295 27.0461C26.2309 29.5495 23.3477 31.8128 21.1537 30.2456L18.4461 28.3117C17.8399 28.527 17.1944 28.6576 16.524 28.6898C16.3633 28.6975 16.1625 28.6975 15.8459 28.6975H15.8068L15.7231 28.6976C14.7925 28.7036 13.8846 28.998 13.1213 29.5432L13.0668 29.5825L10.1056 31.7266C8.15385 33.1397 5.71949 31.071 6.56096 28.9386C6.58541 28.8767 6.57706 28.8179 6.54341 28.7675C6.51019 28.7178 6.46777 28.6975 6.41859 28.6975H5.73604C2.75537 28.6975 0.364258 26.2523 0.364258 23.2674L0.364258 18.3585C0.36425 16.7889 0.364243 15.545 0.445061 14.5424C0.527686 13.5173 0.70008 12.6492 1.09891 11.8557C1.74547 10.5695 2.7786 9.52097 4.05269 8.86294C4.31184 8.72909 4.57896 8.62026 4.85713 8.53145C4.96742 7.32287 5.18784 6.31462 5.65321 5.40127C6.45715 3.82345 7.73996 2.54065 9.31778 1.73671C10.2775 1.24768 11.3379 1.0306 12.6215 0.92573C13.882 0.822742 15.4503 0.822747 17.4507 0.822754ZM7.09906 8.1697C8.01827 8.11432 9.10469 8.11436 10.4101 8.11442L12.8492 8.11442C14.3961 8.11441 15.6248 8.1144 16.6158 8.19647C17.6303 8.28049 18.4922 8.45608 19.28 8.86294C20.5541 9.52097 21.5872 10.5695 22.2338 11.8557C22.6326 12.6492 22.805 13.5173 22.8876 14.5424C22.9684 15.545 22.9684 16.789 22.9684 18.3585V21.5419C22.9684 21.8319 22.9684 22.0163 22.9609 22.178C22.8683 24.1598 21.9456 25.9222 20.5322 27.1134L22.4251 28.4656C22.8414 28.7629 23.3885 28.3335 23.1985 27.8585C22.4891 26.0851 23.7951 24.1561 25.7051 24.1561H26.5827C29.0164 24.1561 30.9893 22.1832 30.9893 19.7495V13.5832C30.9893 11.5233 30.9884 10.0441 30.8935 8.88308C30.7997 7.73482 30.6194 6.99438 30.3137 6.39437C29.7195 5.22816 28.7714 4.28 27.6051 3.68579C27.0051 3.38007 26.2647 3.19978 25.1164 3.10596C23.9554 3.0111 22.4762 3.01025 20.4163 3.01025H17.4997C15.4398 3.01025 13.9606 3.0111 12.7996 3.10596C11.6513 3.19978 10.9109 3.38007 10.3109 3.68579C9.14467 4.28 8.19651 5.22816 7.60229 6.39438C7.36409 6.86186 7.2031 7.41177 7.09906 8.1697ZM10.5321 10.3019C8.3382 10.3019 7.03671 10.3063 6.08673 10.4782C5.65631 10.5561 5.33249 10.664 5.05649 10.8065C4.19634 11.2508 3.49426 11.9611 3.05338 12.8382C2.83407 13.2745 2.6974 13.826 2.62549 14.7181C2.55259 15.6226 2.55176 16.7784 2.55176 18.406V23.2674C2.55176 25.0722 3.99133 26.51 5.73604 26.51H6.41859C8.09612 26.51 9.19899 28.2129 8.59576 29.7416C8.57027 29.8062 8.57698 29.8408 8.58262 29.8596C8.59082 29.887 8.61152 29.9215 8.64785 29.9504C8.68423 29.9793 8.71786 29.9882 8.73684 29.9893C8.74616 29.9898 8.77224 29.9913 8.82272 29.9547L11.784 27.8107L11.8498 27.7632C12.9784 26.9571 14.3251 26.5191 15.7089 26.5101L15.8068 26.51C16.1751 26.51 16.3183 26.5096 16.4191 26.5048C17.0276 26.4756 17.603 26.3268 18.1248 26.0812C19.6273 25.3738 20.6924 23.8606 20.7758 22.0759C20.7806 21.972 20.7809 21.8427 20.7809 21.5089V18.406C20.7809 16.7784 20.7801 15.6226 20.7072 14.7181C20.6353 13.826 20.4986 13.2745 20.2793 12.8382C19.8384 11.9611 19.1363 11.2508 18.2762 10.8065C17.8508 10.5868 17.3121 10.4491 16.4352 10.3765C15.5451 10.3028 14.407 10.3019 12.8006 10.3019H10.5321Z" fill="#111111" />
      <path d="M8.74968 19.4165C8.74968 20.2219 8.09676 20.8748 7.29134 20.8748C6.48593 20.8748 5.83301 20.2219 5.83301 19.4165C5.83301 18.6111 6.48593 17.9582 7.29134 17.9582C8.09676 17.9582 8.74968 18.6111 8.74968 19.4165Z" fill="#111111" />
      <path d="M13.1247 19.4165C13.1247 20.2219 12.4718 20.8748 11.6663 20.8748C10.8609 20.8748 10.208 20.2219 10.208 19.4165C10.208 18.6111 10.8609 17.9582 11.6663 17.9582C12.4718 17.9582 13.1247 18.6111 13.1247 19.4165Z" fill="#111111" />
      <path d="M17.4997 19.4165C17.4997 20.2219 16.8468 20.8748 16.0413 20.8748C15.2359 20.8748 14.583 20.2219 14.583 19.4165C14.583 18.6111 15.2359 17.9582 16.0413 17.9582C16.8468 17.9582 17.4997 18.6111 17.4997 19.4165Z" fill="#111111" />
    </svg>


  );
}


function StatusBadge({ value = "" }) {
  const v = String(value).replace(/\s+/g, " ").trim();
  let cls = "bg-gray-100 text-gray-700 border-gray-200";
  if (v === "در انتظار بررسی") cls = "bg-white text-[#FFD200] border border-[#FFD200] h-[30px] w-fit text-center";
  else if (v === "بسته شده") cls = "bg-white text-[#FF2525] border border-[#FF2525] h-[30px] w-fit text-center";
  else if (v === "پاسخ داده شد") cls = "bg-[#fff]  text-[#4BA064]  h-[30px] border border-[#4BA064] w-fit text-center";
  return (
    <span className={`inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium text-center ${cls}`}>
      {value}
    </span>
  );
}

// داده نمونه
const rows = Array.from({ length: 5 }).map((_, i) => ({
  id: i + 1,
  ticketNo: 10000 + i,
  title:
    i % 3 === 0
      ? "درخواست بررسی مشکل ورود به سامانه"
      : i % 3 === 1
        ? "پیگیری وضعیت تغییر دپارتمان"
        : "سؤال دربارهٔ بارگذاری مدارک",
  department: ["پشتیبانی", "فنی"][i % 2],
  status: ["در انتظار بررسی", "پاسخ داده شد", "بسته شده"][i % 3],
  type: i % 2 === 0 ? "فنی" : "عادی",
}));


const tableColumns1 = [
  {
    name: 'row',
    title: <div className='w-full flex justify-start'><p>ردیف</p></div>,
  },
  {
    name: 'ticketNo',
    title: <div className='w-full flex justify-start'><p>شماره تیکت</p></div>,
  },
  {
    name: 'title',
    title: <div className='w-full flex justify-center'><p>عنوان</p></div>,
  },
  {
    name: 'department',
    title: <div className='w-full flex justify-center'><p>دپارتمان</p></div>,
  },
  {
    name: 'status',
    title: <div className='w-full flex justify-center'><p>وضعیت</p></div>,
  },
  {
    name: 'view',
    title: <div className='w-full flex justify-end pl-6'><p>مشاهده</p></div>,
  },
];

const UserTicketList = () => {
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState(0);
  const [statuses, setStatuses] = useState([]);
  const [typeFilter, setTypeFilter] = useState(0);
  const [data, setData] = useState([]);
  const [count, setCount] = useState();
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const columns = [
    {
      header: "شماره ردیف",
      className: "w-20 text-center",
      cell: (_val, _row, rowIndex) => rowIndex + 1,
    },
    { header: "شماره تیکت", accessor: "ticketNo", className: "w-40" },
    {
      header: "عنوان",
      accessor: (row) => row.title,
      className: "max-w-[420px]",
      cell: (val) => (
        <span className="block truncate" title={val}>{val}</span>
      ),
    },
    { header: "دپارتمان", accessor: "department", className: "w-40 text-center font-IRANYekanMedium" },
    {
      header: "وضعیت",
      accessor: "status",
      className: "w-36 text-center",
      cell: (val) => <StatusBadge value={val} />,
    },
    {
      header: "مشاهده",
      className: "w-28 text-center",
      accessor: (row) => row.ticketId,

      cell: (_v, row) => (
        <button
          onClick={() => navigate("/userTicketShow", { state: { id: _v, title: row?.title, status: row?.statusId } })}
          className="inline-flex items-center justify-center gap-2 rounded-full    w-[35px] h-[35px]  text-sm hover:bg-gray-50 active:scale-95 transition"
          aria-label={`مشاهده تیکت ${row.ticketNo}`}
        >
          <EyeIcon />
        </button>
      ),
    },
  ];


  const getTickets = async (id) => {
    try {
      const cookies = new Cookies();
      const response = await axiosReq("ticket/GetTicketsForUser?statusId=" + statusFilter + "&&departmentId=" + typeFilter + "&&nationalCode=" + cookies.get('userNationalCode'), "get");
      console.log(555)
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var propss = [];
        console.log(response.data)
        response.data?.data?.data?.map((item, index) => {
          propss.push({
            row: index + 1,
            ticketNo: item.ticketId,
            title: item.tittle,
            department: item.department,
            status: item.ticketStatus,
            statusId: item.ticketStatusId,
            type: item.workplaceNumber,
            ticketId: item?.ticketId,
            view:    <button
          onClick={() => navigate("/user/newTicket", { state: { id: item?.ticketId, title: item?.tittle, status: item?.ticketStatusId } })}
          className="inline-flex items-center justify-center gap-2 rounded-full    w-[35px] h-[35px]  text-sm hover:bg-gray-50 active:scale-95 transition"
          aria-label={`مشاهده تیکت ${row.ticketNo}`}
        >
          <EyeIcon />
        </button>
          })
        })
        setData(propss)
        setCount(response.data?.count)
        // setSelectedBox(true)
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const getStatus = async (id) => {
    try {
      const response = await axiosReq("ticket/GetTicketStatuses", "get");
      console.log(555)
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        console.log(77)
        console.log(response.data)
        var sta = [];
        response?.data?.data?.map((item) => {
          sta.push({ id: item.statusId, name: item.status })
        })
        setStatuses(sta)
        // setSelectedBox(true)
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  useEffect(() => {
    getTickets();
  }, [statusFilter]);
  useEffect(() => {
    getStatus();
  }, []);
  const logoutUser = async () => {
    try {
      const response = await axiosReq("Auth/Logout", "post");
      console.log(555)
      console.log(response)
      const cookies = new Cookies();

      if (response?.status === 200 || response?.status === 204) {
        console.log(response.data)

        // setStatuses(response.data)
        // setSelectedBox(true)
        cookies.remove("ID", { path: '/' })
        cookies.remove("Role", { path: '/' })
        cookies.remove("token", { path: '/' })
        navigate("/expertLogin");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const list1 = [
    { id: 1, name: 'همه' },
    { id: 2, name: 'فنی' },
    { id: 3, name: 'عادی' },
  ];

  return (
    <div className=" bg-white b1115:mx-4 rounded-[10px]" dir="rtl">

      <div className="mb-6 flex sm:flex-col-reverse items-end justify-between gap-3 flex-wrap shrink-0">

        {/* <div className="flex items-center gap-2 ml-4">
          <HistoryIcon className="text-gray-600" />
          <span className="text-[15px] whitespace-nowrap sm:text-2xl w-fit font-IRANYekanBold text-gray-800">
            تاریخچه تیکت‌ها
          </span>
        </div> */}


        <div className="flex sm:w-full sm:grid sm:grid-cols-2 y408:grid-cols-1 items-center gap-2 ">


          <div className="w-[130px] sm:w-full sm:col-span-1 ">
            {/* <label className="text-[15px]  ml-1 font-IRANYekanBold">وضعیت: </label> */}
            <MainInput2
              label={'وضعیت'}
              listBox={true}
              listItems={statuses}
              listBoxHolder={'همه'}
              defaultVal={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            />
            {/* <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-[5px] h-[40px] w-[100px] border border-gray-300 bg-white font-IRANYekanBold px-2 text-sm"
            >
              <option value={0} className="font-IRANYekanBold">همه</option>
              {
                statuses?.map((item) => {
                  return (
                    <option value={item?.statusId} className="font-IRANYekanBold">{item.status}</option>

                  )
                })
              }
            </select> */}
          </div>

          <div className="w-[130px] sm:w-full sm:col-span-1">
            {/* <label className="text-sm text-gray-700 mr-2 ml-1 font-IRANYekanBold" >نوع:</label> */}
            <MainInput2
              label={'نوع'}
              listBox={true}
              listItems={list1}
              listBoxHolder={'همه'}
              defaultVal={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            />
            {/* <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className=" rounded-[5px] h-[40px] border border-gray-300 font-IRANYekanBold bg-white px-2 text-sm"
            >
              <option value={0} className="font-IRANYekanBold">همه</option>
              <option value={2} className="font-IRANYekanBold">فنی</option>
              <option value={1} className="font-IRANYekanBold">عادی</option>
            </select> */}
          </div>
          {/* <div className="flex items-center justify-center gap-2" dir="rtl">
            <button
              onClick={() => logoutUser()}
              className="h-10 px-4 font-IRANYekanBold rounded-xl border border-gray-300 bg-white text-sm hover:bg-gray-50 active:scale-95">
              خروج از حساب کاربری
            </button>
          </div> */}
        </div>
        <button
          onClick={() => {
            navigate("/user/newTicket");
          }}
          className='w-[210px] q339:w-full h-[48px] bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'
        >
          <p className='text-[22px] font-IRANYekanExtra text-white ml-2'>+</p>
          <p className='text-[18px] q339:text-[16px] font-IRANYekanExtra text-white'> افزودن تیکت جدید</p>

        </button>
      </div>

      {/* <MainTable
        columns={columns}
        data={data}
        rowKey={(r) => r.id}
        initialPage={1}
        initialPageSize={10}
        isControlled={data}
        page={page}
        setPage={setPage}
        row={row}
        setRow={setRow}
        count={count}
      /> */}
      <div className='w-full mt-6'>
        <MainTable2 data={data} columns={tableColumns1} page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
          count={count} />
      </div>
    </div>
  );
}

export default UserTicketList;
