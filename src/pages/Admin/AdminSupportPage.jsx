

import { AdminTicketList, UserTicketShow } from "../../components";
import Cookies from 'universal-cookie';
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminSupportPage = () => {
    let navigate = useNavigate();

    // useEffect(() => {

    //      auth();
    //    }, []);
    const auth = async () => {
        const cookies = new Cookies();
        var token = cookies.get('token');
        console.log(token)
        if (!token) {
            navigate("/");
            // GetData()

        } else {
            if (cookies.get('Role') != "User") {

                navigate("/");

            }
        }
    }
    return (
        <div className="w-full px-[23px] pt-[57px] pb-[70px]">
            <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">
                <AdminTicketList />
            </div>
        </div>
    )
}

export default AdminSupportPage;