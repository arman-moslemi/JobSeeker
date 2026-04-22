
import { Outlet } from "react-router-dom";
import { AdminSideBar,AdminTopBar } from "../components";
const AdminLayout = () =>{

    return (
        <>
             <div className="w-full flex">
                <AdminSideBar />
                <div className="w-full pb-28">
                    <div className="w-full"><AdminTopBar /></div>
                    <Outlet />
                </div>
            </div>
        </>
    )
}

export default AdminLayout;