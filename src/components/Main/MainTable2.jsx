import TableLeft from "../../assets/icons/UserIcon/TableLeft";
import TableRight from "../../assets/icons/UserIcon/TableRight";
import { OrbitProgress } from "react-loading-indicators";

const MainTable2 = ({ data = [], columns, noDataComponent, count, page, setPage, row, setRow, loading, showPagination = true }) => {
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
        <>
            <div className="w-full overflow-auto border-[1px] border-darkBlue rounded-[10px] shadow-sm bg-white my-2">
                <div className="min-w-[480px] overflow-y-auto">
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

                            <table className="w-full text-sm text-center border-collapse">

                                {/* Header */}
                                {columns && (
                                    <thead className="">
                                        <tr>
                                            {autoColumns.map((col, index) => (
                                                <th
                                                    key={index}
                                                    className={`
                                            px-4 py-5 border-b-[1px] border-b-darkBlue bg-lightBlue
                                            ${index === 0 ? " right-0 bg-gray-100 " : ""}
                                            ${index === autoColumns.length - 1 ? " left-0 bg-gray-100 " : ""}
                                        `}
                                                >
                                                    <p className="text-[16px] font-IRANYekanBold">{col.title}</p>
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
                                            <tr key={i} className={`${!isLastRow ? "border-b-[1px]" : ""}`}>
                                                {autoColumns.map((col, j) => {
                                                    const isFirst = j === 0;
                                                    const isLast = j === autoColumns.length - 1;

                                                    return (
                                                        <td
                                                            key={j}
                                                            className={`
                                                    px-4 py-5 text-[14px] font-IRANYekanMedium 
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
            {showPagination && (
                <div className="  w-full py-3">
                    <div className="flex sm:flex-col items-center justify-between">
                        <div className="flex sm:w-full sm:justify-start sm:mb-3 items-center">
                            <p className="text-sm text-right pl-2 font-IRANYekanMedium">
                                تعداد ردیف در هر صفحه :
                            </p>
                            <div className="flex flex-col w-[60px] ml-20 sm:ml-0 font-IRANYekanMedium">
                                <div class=" ">
                                    <select
                                        name="rowNumber"
                                        id="rowNumber"
                                        value={row}   // کنترل‌شده
                                        onChange={(e) => {
                                            const newRow = Number(e.target.value);   // حتماً عدد بشه
                                            if (setRow) setRow(newRow);             // اگر از بیرون پاس داده شده
                                            if (setPage) setPage(1);                // اگر از بیرون پاس داده شده
                                        }}
                                        className="text-right bg-white border border-gray-300 text-gray-900 text-sm rounded-md focus:ring-mainColor focus:border-mainColor block w-full px-2 py-1"
                                    >
                                        <option value={5}>۵</option>
                                        <option value={10}>۱۰</option>
                                        <option value={25}>۲۵</option>
                                    </select>

                                </div>
                            </div>
                        </div>
                        <div className="flex sm:w-full sm:justify-end items-center font-IRANYekanMedium">

                            <p className="text-sm text-right pr-4 mx-2">
                                {((page - 1) * row) + 1}-{count < row * page ? count : row * page} از {count}
                            </p>
                            <div className="flex mr-2">
                                <button
                                    className="w-[38px] h-[38px] bg-lightBlue rounded-[10px] flex justify-center items-center disabled:opacity-40"
                                    onClick={() => setPage && setPage(page + 1)}
                                    disabled={count <= row * page}
                                >
                                    <TableRight />
                                </button>

                                <button
                                    className="w-[38px] h-[38px] bg-mainBlue rounded-[10px] flex justify-center items-center mr-2 disabled:opacity-40"
                                    onClick={() => setPage && setPage(page - 1)}
                                    disabled={page === 1}
                                >
                                    <TableLeft />
                                </button>

                            </div>
                        </div>
                    </div>

                </div>
            )}
        </>
    );
};

export default MainTable2;