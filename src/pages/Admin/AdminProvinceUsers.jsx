

import { MapUserList } from "../../components";
import React, { useEffect, useState } from "react";
import { axiosReq } from "../../commons/axiosReq";


const AdminProvinceUsers = () => {

    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [row, setRow] = useState(10);
    const [count, setCount] = useState();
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
                "?search=" + (searchText || "") +
                "&page=" + page +
                "&roleId=3" +
                "&sematId=1" +
                "&pageSize=" + row;

            const res = await axiosReq(url, "get");
            const list = res?.data?.data?.data ?? [];
            console.log("✅ users list:", list);
            setCount(res?.data?.data?.count);


            const mapped = list.map((u) => ({
                id: u.userId,
                ostanName: u.ostanName,
                name: u.name,
                family: u.family,
                active: u.active,
                mobile: u.mobile,
                username: u.userName,
                gender: u.gender,
                province: u.ostanCode,
            }));

            setUsers(mapped);
        } catch (err) {
            console.error("❌ GetHeiatOstanList error:", err);
            console.log("❌ server:", err?.response?.data);
        } finally {
            setUsersLoading(false);
        }
    };


    return (
        <>
            <MapUserList users={users}
                count={count}
                page={page}
                setPage={setPage}
                row={row}
                setRow={setRow}
                searchText={searchText}
                setSearchText={setSearchText}
                getUsers={getUsers}
                usersLoading={usersLoading}
            />
        </>
    )
}

export default AdminProvinceUsers;