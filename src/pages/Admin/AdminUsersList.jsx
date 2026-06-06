import { MapUserList } from "../../components";
import React, { useEffect, useState } from "react";
import { axiosReq } from "../../commons/axiosReq";

const AdminUsersList = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState(0);
  const [usersLoading, setUsersLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    getUsers();
  }, [page, row, searchText]);

  const getUsers = async () => {
    setUsersLoading(true);

    try {
      const url =
        "expert/GetAdminUsersForAdmin" +
        "?search=" +
        encodeURIComponent(searchText || "") +
        "&page=" +
        page +
        "&pageSize=" +
        row;

      const res = await axiosReq(url, "get");

      const list = res?.data?.data?.data ?? [];
      const totalCount = res?.data?.data?.count ?? 0;

      console.log("✅ admin users list:", list);

      setCount(totalCount);

      const mapped = list.map((u) => ({
        id: u.userId,

        /**
         * برای سازگاری با MapUserList
         */
        userId: u.userId,
        userName: u.userName,
        username: u.userName,

        name: u.name,
        family: u.family,
        active: u.active,
        mobile: u.mobile,
        gender: u.gender,

        /**
         * اگر API برای کاربران ستاد استان هم برگرداند،
         * این فیلدها خالی نمی‌مانند.
         */
        ostanName: u.ostanName,
        province: u.ostanCode,
      }));

      setUsers(mapped);
    } catch (err) {
      console.error("❌ GetAdminUsersForAdmin error:", err);
      console.log("❌ server:", err?.response?.data);
    } finally {
      setUsersLoading(false);
    }
  };

  return (
    <>
      <MapUserList
        users={users}
        count={count}
        page={page}
        setPage={setPage}
        row={row}
        setRow={setRow}
        searchText={searchText}
        setSearchText={setSearchText}
        getUsers={getUsers}
        usersLoading={usersLoading}
        setadUser={true}
      />
    </>
  );
};

export default AdminUsersList;
