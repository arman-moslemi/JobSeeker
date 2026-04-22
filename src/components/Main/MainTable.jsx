
import React from "react";


const  MainTable =({
  columns,
  data,
  rowKey,
  className = "",
  emptyMessage = "داده‌ای یافت نشد",
  rtl = true,

  initialPage = 1,
  initialPageSize = 10,
  showPageSize = true,
  pageSizeOptions = [10, 20, 50],
count,
row,
  page,
  pageSize,
  setPage,
  setRow,
  total,
  onPageChange,
  onPageSizeChange,
}) =>{
  const isControlled = typeof page === "number" && typeof pageSize === "number" && typeof total === "number" && typeof onPageChange === "function";


  const [iPage, setIPage] = React.useState(initialPage);
  const [iPageSize, setIPageSize] = React.useState(initialPageSize);

  const curPage = isControlled ? page : iPage;
  const curPageSize = isControlled ? pageSize : iPageSize;

  const pageCount = React.useMemo(() => {
    const tot = typeof total === "number" ? total : data.length;
    return Math.max(1, Math.ceil(tot / Math.max(1, curPageSize)));
  }, [total, data.length, curPageSize]);

  const startIndex = (curPage - 1) * curPageSize;
  const endIndex = startIndex + curPageSize;


  // const visibleRows = isControlled ? data : data.slice(startIndex, endIndex);
  const visibleRows = data;

  const handleGoto = (p) => {
    const next = Math.min(Math.max(1, p), pageCount);
    if (isControlled) onPageChange(next);
    else setIPage(next);
  };

  const handlePrev = () => handleGoto(curPage - 1);
  const handleNext = () => handleGoto(curPage + 1);

  const handlePageSize = (size) => {
    if (isControlled) {
      onPageSizeChange && onPageSizeChange(size);
    } else {
      setIPageSize(size);
      setIPage(1);
    }
  };


  const pages = React.useMemo(() => {
    const arr = [];
    const windowSize = 1;
    for (let p = 1; p <= pageCount; p++) {
      if (p === 1 || p === pageCount || (p >= curPage - windowSize && p <= curPage + windowSize)) {
        arr.push(p);
      } else if (arr[arr.length - 1] !== "…") {
        arr.push("…");
      }
    }
    return arr;
  }, [curPage, pageCount]);

  return (
    <div className={`w-full ${className}`} dir={rtl ? "rtl" : "ltr"}>
      <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full text-right">
            <thead className="bg-gray-50 text-gray-600 text-sm">
              <tr>
                {columns.map((col, idx) => (
                  <th key={idx} className={`px-4 py-3 font-IRANYekanBold whitespace-nowrap ${col.className || ""}`}>
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-800">
              {visibleRows?.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="px-4 py-10 text-center text-gray-500 font-IRANYekanBold">
                    {emptyMessage}
                  </td>
                </tr>
              )}
              {visibleRows?.map((row, rIdx) => (
                <tr key={rowKey ? rowKey(row, startIndex + rIdx) : startIndex + rIdx} className="hover:bg-gray-50/70 font-IRANYekanBold">
                  {columns.map((col, cIdx) => {
                    const val = typeof col.accessor === "function"
                      ? col.accessor(row, startIndex + rIdx)
                      : typeof col.accessor === "string"
                      ? row[col.accessor]
                      : undefined;
                    return (
                      <td key={cIdx} className={`px-4 py-3 font-IRANYekanBold text-sm ${col.className || ""}`}>
                        {col.cell ? col.cell(val, row, startIndex + rIdx) : (val ?? "")}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

       
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-3 py-3">
          <div className="text-sm text-gray-600 font-IRANYekanBold">
 {
                                count?
                            <p className="text-sm text-right pr-4 mx-2">
                                {((page - 1) * row) + 1}-{count < row * page ? count : row * page} از {count}
                            </p>
                                :
                                ""
                            }          </div>
          <div className="flex items-center gap-2">
            {showPageSize && (
              <select
                value={row}
onChange={(e) => { setRow(e.target.value); setPage(1) }}
                className="h-9 rounded-xl border border-gray-300 px-2 text-sm bg-white font-IRANYekanBold"
              >
                {/* {pageSizeOptions.map((opt) => (
                  <option key={opt} value={opt}>{row} در صفحه</option>
                ))} */}
                     <option value="5" className=" ">۵ </option>
                                        <option value="10" selected className=" ">۱۰</option>
                                        <option value="25" className=" ">۲۵</option>
              </select>
            )}
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(page + 1)} disabled={count < row * page ? true : false} className="px-3 h-9 rounded-xl border font-IRANYekanMedium border-gray-300 disabled:opacity-50 hover:bg-gray-50">قبلی</button>
              {pages.map((p, idx) => p === "…" ? (
                <span key={idx} className="px-2 text-gray-500">…</span>
              ) : (
                <button
                  key={idx}
                  onClick={() => handleGoto(p)}
                  className={`px-3 h-9 rounded-xl border font-IRANYekanBold ${p === curPage ? "bg-blue-600 text-white border-blue-600" : "border-gray-300 hover:bg-gray-50"}`}
                >{p}</button>
              ))}
              <button onClick={() => setPage(page + 1)} disabled={count < row * page ? true : false} className="px-3 h-9 font-IRANYekanBold rounded-xl border border-gray-300 disabled:opacity-50 hover:bg-gray-50">بعدی</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default MainTable;