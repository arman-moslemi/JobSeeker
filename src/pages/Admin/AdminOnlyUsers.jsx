
import { MapUserList } from "../../components";
import React, { useEffect, useState } from "react";
import { axiosReq } from "../../commons/axiosReq";


const AdminOnlyUsers = () => {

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
                "setad/AllMoteghazis" +
                "?search=" + (searchText || "") +
                "&pageNumber=" + page +
                "&karyabiType=0" +
                "&pageSize=" + row;

            const res = await axiosReq(url, "get");
            const list = res?.data?.data?.data ?? [];
            console.log("✅ users list:", list);
            setCount(res?.data?.data?.count);


            const mapped = list.map((u) => ({
                id: u.userId,
                ostanName: u.ostanName,
                city: u.city,
                fullName: u.fullName,
                noeShakhsCo: u.noeShakhsCo,
                shMelli: u.shMelli,
                nationalCode: u.nationalCode,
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
                moteghazi={true}
                usersLoading={usersLoading}
            />
        </>
    )
}

export default AdminOnlyUsers;