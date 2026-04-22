import { DashboardTopBox, DashboardMainBox, DashboardMainMaper, DashboardTable1 } from "../../components";
import SheetAttach from "../../assets/icons/UserIcon/SheetAttach";

const data1 = [
    {
        id: "#12563626",
        title: "صدور مجوز",
        type: "کاریابی داخلی",
        category: "الکترونیکی",
        date: "1404/08/01",
    },
    {
        id: "#12563627",
        title: "تمدید مجوز",
        type: "کاریابی خارجی",
        category: "---",
        date: "1404/09/15",
    },
];


const ProvincialHeadViewRequestsStepsPage = () => {
    return (
        <div className="w-full pt-[32px] px-[23px]">
            <div className="w-full mt-6"><DashboardMainBox icon={<SheetAttach />} title={'مشاهده وضعیت تقاضا'} mainComponent={<DashboardMainMaper mainComponentName={'DashboardRequestRow'} mainData={data1} />} /></div>

        </div>
    )
}

export default ProvincialHeadViewRequestsStepsPage;