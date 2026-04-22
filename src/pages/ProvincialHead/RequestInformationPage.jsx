import { Outlet } from "react-router-dom";
import { RequesInformationTopBar } from "../../components";

const RequestInformationPage = () => {
    return (
        <div className="w-full pt-[32px] px-[23px]">
            <div className="w-full bg-white rounded-[15px]">
                <RequesInformationTopBar />
                <div>
                    <Outlet />
                </div>

            </div>

        </div>
    )
}

export default RequestInformationPage;