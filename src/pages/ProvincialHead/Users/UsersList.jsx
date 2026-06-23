import { useEffect, useMemo, useState } from "react";
import { MainButton, MainInput2, MainTable2, MainModal } from "../../../components";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import YellowPencil from "../../../assets/icons/UserIcon/YellowPencil";
import Block from "../../../assets/icons/UserIcon/Block";
import Trash from "../../../assets/icons/UserIcon/Trash";
import UnBlock from "../../../assets/icons/UserIcon/UnBlock";
import { useNavigate, useLocation } from "react-router-dom";
import { OrbitProgress } from 'react-loading-indicators';
import Cookies from "universal-cookie";
import axios from "axios";
import { apiUrl } from "../../../commons/inFormTypes";
import { axiosReq } from "../../../commons/axiosReq";
import ExportExcel from "../../../components/Setad/ExcelExportModal";
const tableColumns1 = [
  {
    name: "row",
    title: (
      <div className="w-full flex justify-start">
        <p>ردیف</p>
      </div>
    ),
  },
  {
    name: "username",
    title: (
      <div className="w-full flex justify-start">
        <p>نام کاربری</p>
      </div>
    ),
  },
  {
    name: "fullName",
    title: (
      <div className="w-full flex justify-start">
        <p>نام و نام خانوادگی</p>
      </div>
    ),
  },
  {
    name: "role",
    title: (
      <div className="w-full flex justify-center">
        <p>نقش</p>
      </div>
    ),
  },
  {
    name: "position",
    title: (
      <div className="w-full flex justify-center">
        <p>سمت</p>
      </div>
    ),
  },
  {
    name: "status",
    title: (
      <div className="w-full flex justify-center">
        <p>وضعیت</p>
      </div>
    ),
  },
  {
    name: "operation",
    title: (
      <div className="w-full flex justify-center">
        <p>عملیات</p>
      </div>
    ),
  },
];

const UsersList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [excelOpen, setExcelOpen] = useState(false);

  // const [users, setUsers] = useState([
  //   {
  //     id: 1,
  //     username: "Ali@1256",
  //     fullName: "علی بهادری نوری",
  //     role: "اعضای هیئت استانی",
  //     position: "(نماینده کاریابی‌ها در استان)نماینده انجمن صنفی کاریابی‌ها",
  //     isActive: true,
  //   },
  //   {
  //     id: 2,
  //     username: "Sara@8899",
  //     fullName: "سارا محمدی",
  //     role: "اعضای هیئت استانی",
  //     position: "(نماینده کاریابی‌ها در استان)نماینده انجمن صنفی کاریابی‌ها",

  //     isActive: false,
  //   },
  // ]);

  const [users, setUsers] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [showUnBlockModal, setShowUnBlockModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [semat, setSemat] = useState([]);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [limitLoading, setLimitLoading] = useState(false);
  const [limitError, setLimitError] = useState(null);
  const tableData1 = users.map((user, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{index + 1}</p>
      </div>
    ),
    username: (
      <div className="w-full flex justify-start">
        <p>{user.username}</p>
      </div>
    ),
    fullName: (
      <div className="w-full flex justify-start">
        <p>{user.fullName}</p>
      </div>
    ),
    role: (
      <div className="w-full flex justify-center">
        <p>{user.role}</p>
      </div>
    ),
    position: (
      <div className="w-full flex justify-center text-center">
        <p>{user.position}</p>

      </div>
    ),
    status: (
      <div className="w-full flex justify-center">
        {user.isActive ? <GreenOk /> : <RedCross />}
      </div>
    ),
    operation: (
      <div className="w-full flex justify-center gap-2">

        <button
          className={`
              w-[30px] h-[30px] rounded-full flex justify-center items-center
              bg-lightBlue
            `}
          onClick={() => {
            setSelectedUser(user);
            if (user.isActive) {
              setShowBlockModal(true);
            } else {
              setShowUnBlockModal(true);
            }
          }}
        >
          {user.isActive ? (

            <Block />
          ) : (

            <UnBlock />
          )}
        </button>


        <button
          // onClick={() => {
          //   setSelectedUser(user);
          //   navigate("/provincial/usersList/add");
          // }}
          onClick={() => {
            navigate("/provincial/usersList/add", {
              state: { user: user },
            });
          }}
          className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
          <YellowPencil />
        </button>


        <button
          className="w-[30px] h-[30px] rounded-full bg-lightRed flex justify-center items-center"
          onClick={() => {
            setSelectedUser(user);
            setShowDeleteModal(true);
          }}
        >
          <Trash />
        </button>
      </div>
    ),

  }));

  const [filters, setFilters] = useState({
    role: 0,
    semat: 0,
  });
  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleConfirmDelete = async () => {
    if (!selectedUser?.id || deleteLoading) return;

    const ok = await deleteUserApi(selectedUser.id);
    if (!ok) return;
    setShowDeleteModal(false);
    setSelectedUser(null);


    await getUsers();
  };


  const handleConfirmBlock = async () => {
    if (!selectedUser?.id || limitLoading) return;

    const ok = await limitUserApi(selectedUser.id);
    if (!ok) return;

    setShowBlockModal(false);
    setSelectedUser(null);

    await getUsers();
  };

  const handleConfirmUnBlock = async () => {
    if (!selectedUser?.id || limitLoading) return;

    const ok = await limitUserApi(selectedUser.id);
    if (!ok) return;

    setShowUnBlockModal(false);
    setSelectedUser(null);

    await getUsers();
  };


  const getRoles = async () => {

    try {
      const cookies = new Cookies();

      const res = await axiosReq("expert/GetRoles", "get");

      console.log("✅ GetRoles list (res.data.data):", res.data?.data);
      if ((res?.status === 200 || res?.status === 204)) {
        const list = res.data?.data || [];
        setRoles(
          list.map((r) => ({
            id: r.roleId,
            name: r.roleName,
          }))
        );
        // setRoles(res.data.roleName);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  }
  const getSemat = async () => {
    try {
      const res = await axiosReq("expert/GetSemat", "get");

      const sematList = res.data?.data || [];
      setSemat(
        sematList.map((r) => ({
          id: r.sematId,
          name: r.sematName
        }))
      )
    }

    catch (err) {
      console.error("!Error fetching!", err)
    }
  }
  const getUsers = async () => {
    setUsersLoading(true);

    try {
      const cookies = new Cookies();
      const token = cookies.get("token");

      const res = await axiosReq("expert/GetHeiatOstanList?roleId=" + filters.role + "&sematId=" + filters.semat + "&page=" + page + "&pageSize=" + row, "get", {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });


      const list = res?.data?.data?.data ?? [];
      console.log("✅ users list:", list);


      const mapped = list.map((u) => ({
        id: u.userId,
        username: u.userName,
        fullName: u.fullName,
        role: u.role,
        position: u.semat,
        isActive: u.active,

        roleId: u.roleId,
        sematId: u.sematId,
        name: u.name,
        family: u.family,
        mobile: u.mobile,
        gender: u.gender,
      }));

      setUsers(mapped);
    } catch (err) {
      console.error("❌ GetHeiatOstanList error:", err);
      console.log("❌ server:", err?.response?.data);
    } finally {
      setUsersLoading(false);
    }
  };
  const deleteUserApi = async (userId) => {
    setDeleteLoading(true);
    setDeleteError(null);

    try {
      // const res = await axiosReq("expert/DeleteHeiatOstan?userId=" + userId, "put");
      const res = await axiosReq("expert/DeleteHeiatOstan?userId=" + userId, "post");

      console.log("✅ DeleteHeiatOstan response:", res);


      if (res === "BadRequest") {
        setDeleteError("درخواست نامعتبر است");
        return false;
      }

      if (res?.data?.isSuccess === false) {
        setDeleteError(res?.data?.error || "حذف ناموفق بود");
        return false;
      }

      if (res?.status === 200 || res?.status === 201 || res?.status === 204) {
        return true;
      }

      return false;

    } catch (err) {
      console.error("❌ DeleteHeiatOstan error:", err);


      const errorData = err?.data || err?.response?.data || err;
      const msg = errorData?.error ||
        errorData?.message ||
        "خطا در حذف کاربر";

      setDeleteError(String(msg));
      return false;
    } finally {
      setDeleteLoading(false);
    }
  };
  const limitUserApi = async (userId) => {
    setLimitLoading(true);
    setLimitError(null);

    try {
      // const res = await axiosReq("expert/LimitHeiatOstan?userId=" + userId, "put");
      const res = await axiosReq("expert/LimitHeiatOstan?userId=" + userId, "post");

      console.log("✅ LimitHeiatOstan response:", res);

      if (res === "BadRequest") {
        setLimitError("درخواست نامعتبر است");
        return false;
      }

      if (res?.data?.isSuccess === false) {
        setLimitError(res?.data?.error || "عملیات ناموفق بود");
        return false;
      }

      if (res?.status === 200 || res?.status === 201) {
        return true;
      }

      return false;

    } catch (err) {
      console.error("❌ LimitHeiatOstan error:", err);

      const errorData = err?.data || err?.response?.data || err;
      const msg = errorData?.error ||
        errorData?.message ||
        "خطا در تغییر وضعیت کاربر";

      setLimitError(String(msg));
      return false;
    } finally {
      setLimitLoading(false);
    }
  };


  useEffect(() => {
    getRoles();
    getSemat();
  }, []);
  useEffect(() => {
    getUsers();

  }, [filters.role, filters.semat, page, row]);

  const exportUrl = useMemo(() => {
    return (
      "expert/GetHeiatOstanList?roleId=" + filters.role + "&sematId=" + filters.semat +

      "&pageNumber=1&pageSize=100000"
    );
  }, [
    filters.role, filters.semat]);
  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">

        <div className="w-full flex flex-col-reverse gap-2 items-end">
          <div className="w-full grid gap-2 grid-cols-6">
            <div className="col-span-2 md:col-span-6 md:mt-2 ">
              <MainInput2
                label={"نقش"}
                listBox
                listItems={roles}
                listBoxHolder={"انتخاب کنید"}
                value={roles?.find(x => x.id === filters.role)}
                onChange={(item) => updateFilter('role', item.id)}
              />

            </div>

            <div className="col-span-3 minxl:col-span-4 md:col-span-6 md:mt-2 ">
              <MainInput2
                label={"سمت"}
                listBox
                listItems={semat}
                listBoxHolder={"انتخاب کنید"}
                value={semat?.find(x => x.id === filters.semat)}
                onChange={(item) => updateFilter('semat', item.id)}
              />
            </div>
          </div>
          <div className=" flex z940:block  xs:flex-col xs:w-[50%] k395:w-[70%] gap-2  justify-end">
            <div className="w-[220px] xs:w-full ">
              <MainButton label="اطلاعات مدیران کل قبلی"
                onClick={() => navigate("/provincial/oldManagerList")}
              />
            </div>
            <div className="w-[160px] xs:w-full z940:my-2">
              <MainButton label="+ افزودن کاربر"
                onClick={() => navigate("/provincial/usersList/add")}
              />
            </div>

            <div className="w-[180px] xs:w-full">
              <MainButton
                label="گزارش‌گیری"
                icon={<Analysis color={"#86BBD8"} />}
                onClick={() => setExcelOpen(true)}
              />
            </div>
          </div>
        </div>

        <div className="w-full mt-6">
          {/* {usersLoading && (
            <div className="w-full text-center font-IRANYekanMedium text-sm text-gray-500 mt-4">
              در حال دریافت لیست کاربران...
            </div>
          )} */}
          {usersLoading ?
            <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
            :

            <MainTable2 data={tableData1} columns={tableColumns1} count={count} page={page} setPage={setPage} row={row} setRow={setRow} />
          }
        </div>
      </div>

      {showDeleteModal && selectedUser && (
        <MainModal
          title={"حذف کاربر استانی"}
          mid={true}
          setShowModal={setShowDeleteModal}
          text={
            <div className="flex flex-col w-full">
              <div className="w-full mt-[10px]">
                <p className="font-IRANYekanBold text-[15px] text-center text-black">
                  آیا از حذف کاربر استانی{" "}
                  <span className="font-IRANYekanExtra">
                    {selectedUser.fullName}
                  </span>{" "}
                  اطمینان دارید؟
                </p>
              </div>

              {/* نمایش خطای حذف */}
              {/* {deleteError && (
                <div className="mt-3 p-2 bg-red-50 text-red-600 text-sm rounded text-center">
                  {deleteError}
                </div>
              )} */}

              <div className="w-full flex justify-center items-center gap-4 mt-6">
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-transparent"
                    textColor="text-black"
                    onClick={() => {
                      setShowDeleteModal(false);
                    }}
                    label={"انصراف"}
                    disabled={deleteLoading}
                  />
                </div>
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-darkRed"
                    textColor="text-white"
                    onClick={handleConfirmDelete}
                    label={deleteLoading ? "در حال حذف..." : "حذف"}
                    disabled={deleteLoading}
                  />
                </div>
              </div>
            </div>
          }
        />
      )}


      {showBlockModal && selectedUser && (
        <MainModal
          title={"غیر فعال‌سازی کاربر استانی"}
          mid={true}
          setShowModal={setShowBlockModal}
          text={
            <div className="flex flex-col w-full">
              <div className="w-full mt-[10px]">
                <p className="font-IRANYekanBold text-[15px] text-center text-black">
                  آیا از غیر فعال‌سازی کاربر استانی انتخاب شده اطمینان دارید؟
                </p>
              </div>
              <div className="w-full flex justify-center items-center gap-4 mt-6">
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-transparent"
                    textColor="text-black"
                    onClick={() => setShowBlockModal(false)}
                    label={"انصراف"}
                  />
                </div>
                <div className="w-[160px] h-[48px]">
                  <MainButton
                    bgColor="bg-darkRed"
                    textColor="text-white"
                    onClick={handleConfirmBlock}
                    label={limitLoading ? "در حال غیر فعال‌سازی..." : "غیر فعال‌سازی"}
                    disabled={limitLoading}
                  />
                </div>
              </div>
            </div>
          }
        />
      )}


      {showUnBlockModal && selectedUser && (
        <MainModal
          title={"فعال‌سازی کاربر استانی"}
          mid={true}
          setShowModal={setShowUnBlockModal}
          text={
            <div className="flex flex-col w-full">
              <div className="w-full mt-[10px]">
                <p className="font-IRANYekanBold text-[15px] text-center text-black">
                  آیا از فعال‌سازی کاربر استانی انتخاب شده اطمینان دارید؟
                </p>
              </div>
              <div className="w-full flex justify-center items-center gap-4 mt-6">
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-transparent"
                    textColor="text-black"
                    onClick={() => setShowUnBlockModal(false)}
                    label={"انصراف"}
                  />
                </div>
                <div className="w-[145px] h-[48px]">
                  <MainButton
                    bgColor="bg-mainGreen"
                    textColor="text-white"
                    onClick={handleConfirmUnBlock}
                    label={limitLoading ? "در حال فعال‌سازی..." : "فعال‌سازی"}
                    disabled={limitLoading}
                  />
                </div>
              </div>
            </div>
          }
        />
      )}

      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={tableColumns1}
              fileName="کاربران سامانه.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((u, idx) => ({
                  row: idx + 1,
                  id: u.userId,
                  username: u.userName,
                  fullName: u.fullName,
                  role: u.role,
                  position: u.semat,
                  isActive: u.active,

                  roleId: u.roleId,
                  sematId: u.sematId,
                  name: u.name,
                  family: u.family,
                  mobile: u.mobile,
                  gender: u.gender,
                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default UsersList;
