import { Outlet } from "react-router-dom";
import { UserRequestInformationTopBar } from "../../components";

const UserRequestInformationPage = () => {
    return (
        <div className="w-full pt-[32px] px-[23px]">
            <div className="w-full bg-white rounded-[15px]">
                <UserRequestInformationTopBar />
                <div>
                    <Outlet />
                </div>

            </div>

        </div>
    )
}
export default UserRequestInformationPage;