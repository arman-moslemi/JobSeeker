import { OrbitProgress } from "react-loading-indicators";

const DashboardTable1 = ({ data = [], columns, noDataComponent, loading }) => {
    if ((!data || data.length === 0) && loading != true) {
        return (
            <div className="w-full p-4 border border-borderGray rounded-[10px] bg-white font-IRANYekanMedium">
                {noDataComponent || "هیچ داده‌ای برای نمایش وجود ندارد."}
            </div>
        );
    }

    // Here autoColumns becomes an array of column objects
    const autoColumns = columns || Object.keys(data[0]).map((key) => ({ name: key, title: key }));

    return (
        <div className="w-full overflow-auto border border-borderGray rounded-[10px] shadow-sm bg-white my-2">
            <div className="min-w-[640px] overflow-y-auto">
                {
                    loading ?

                        <div className="w-full py-5 flex justify-center">
                            <OrbitProgress
                                variant="dotted"
                                color="#33658A"
                                size="medium"
                                text=""
                                textColor=""
                            />
                        </div>
                        :
                        <table className="w-full text-sm text-right border-collapse">

                            {/* Header */}
                            {columns && (
                                <thead className="">
                                    <tr>
                                        {autoColumns.map((col, index) => (
                                            <th
                                                key={index}
                                                className={`
                                            px-4 py-5 border-b  border-borderGray
                                            ${index === 0 ? "sticky right-0 bg-gray-100 z-20" : ""}
                                            ${index === autoColumns.length - 1 ? "sticky left-0 bg-gray-100 z-20" : ""}
                                        `}
                                            >
                                                {col.title}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                            )}

                            {/* Body */}
                            <tbody>
                                {data.map((row, i) => {
                                    const isLastRow = i === data.length - 1;

                                    return (
                                        <tr key={i} className={`${!isLastRow ? "border-b border-borderGray" : ""}`}>
                                            {autoColumns.map((col, j) => {
                                                const isFirst = j === 0;
                                                const isLast = j === autoColumns.length - 1;

                                                return (
                                                    <td
                                                        key={j}
                                                        className={`
                                                    px-4 py-5 text-[15px] font-IRANYekanBold 
                                                    ${isFirst ? "text-right pr-5" : ""}
                                                    ${isLast ? "text-left pl-5" : ""}
                                                    ${!isFirst && !isLast ? "text-center" : ""}
                                                `}
                                                    >
                                                        {row[col.name] ?? "-"}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>
                }
            </div>
        </div>
    );
};

export default DashboardTable1;