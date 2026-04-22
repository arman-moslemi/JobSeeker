import * as Components from "../../../components";

const DashboardMainMaper = ({ mainComponentName, mainData }) => {
    // Dynamically pick the component by its name
    const DynamicComponent = Components[mainComponentName];

    if (!DynamicComponent) {
        return (
            <div className="text-red-500 p-4">
                Component <b>{mainComponentName}</b> not found.
            </div>
        );
    }

    return (
        <div className="w-full">
            {mainData.map((item, index) => (
                <div key={index} className="w-full mb-[14px]">
                    <DynamicComponent mainData={item} />
                </div>
            ))}
        </div>
    );
};

export default DashboardMainMaper;