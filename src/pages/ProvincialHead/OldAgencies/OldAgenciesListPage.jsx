import { MainInput2, MainTable2, MainButton, MainModal } from "../../../components";
import Date from "../../../assets/icons/UserIcon/Date";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import Download from "../../../assets/icons/UserIcon/Download";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { axiosReq } from "../../../commons/axiosReq";
import { OrbitProgress } from "react-loading-indicators";
import Cookies from "universal-cookie";
import { apiUrl } from "../../../commons/inFormTypes";
import ExportExcel from "../../../components/Setad/ExcelExportModal";

const personTypeList = [
  { id: 0, name: "همه" },
  { id: 1, name: "حقیقی" },
  { id: 2, name: "حقوقی" },
  { id: 3, name: "حقیقی خارجی" },
  { id: 4, name: "حقوقی خارجی" },
];

const tableColumns1 = [
  {
    name: "row",
    title: (
      <div className="w-full flex justify-start">
        <p>ردیف</p>
      </div>
    ),
  },
  {
    name: "fullName",
    title: (
      <div className="w-full flex justify-start">
        <p>نام و نام خانوادگی</p>
      </div>
    ),
  },
  {
    name: "employmentType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع کاریابی</p>
      </div>
    ),
  },
  {
    name: "requestType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع درخواست </p>
      </div>
    ),
  },
  {
    name: "personType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع شخصیت</p>
      </div>
    ),
  },
  {
    name: "nationalCode",
    title: (
      <div className="w-full flex justify-center">
        <p>کدملی</p>
      </div>
    ),
  },
  // {
  //   name: "agencyName",
  //   title: (
  //     <div className="w-full flex justify-center">
  //       <p>نام کاریابی</p>
  //     </div>
  //   ),
  // },
  {
    name: "city",
    title: (
      <div className="w-full flex justify-center">
        <p>شهرستان</p>
      </div>
    ),
  },
  {
    name: "status",
    title: (
      <div className="w-full flex justify-center">
        <p>وضعیت تعیین شده</p>
      </div>
    ),
  },
  // {
  //   name: "opinion",
  //   title: (
  //     <div className="w-full flex justify-center">
  //       <p>ثبت نظر</p>
  //     </div>
  //   ),
  // },
  {
    name: "operation",
    title: (
      <div className="w-full flex justify-center">
        <p>عملیات</p>
      </div>
    ),
  },
];

const OldAgenciesListPage = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState(0);

  const [tableData, setTableData] = useState([]);
  const [employmentTypeResData, setEmploymentTypeResData] = useState([]);
  const [requestStatusResData, setRequestStatusResData] = useState([]);
  const [tableLoading, setTableLoading] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);

  const [filters, setFilters] = useState({
    employmentType: 0,
    requestStatus: "",
    fromDate: "",
    toDate: "",
    noeShakhsCo: 0,
    search: "",
  });

  const updateFilter = (key, value) => {
    setPage(1);
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // const getEmploymentTypeList = useCallback(async () => {
  //   try {
  //     const res = await axiosReq("baseInfo/GetKaryabiTypes", "get");

  //     if (res?.status === 200 || res?.status === 204) {
  //       const list =
  //         res?.data?.data?.map((item) => ({
  //           id: item.id,
  //           name: item.karyabiType,
  //         })) || [];

  //       setEmploymentTypeResData([{ id: 0, name: "همه" }, ...list]);
  //     }
  //   } catch (err) {
  //     console.error("❌ Error fetching employment types:", err);
  //   }
  // }, []);

  const getRequestStatusList = useCallback(async (employmentTypeId) => {
    if (!employmentTypeId || employmentTypeId === 0) {
      setRequestStatusResData([]);
      return;
    }

    try {
      const res = await axiosReq(`baseInfo/GetVaziat/${employmentTypeId}`, "get");

      if (res?.status === 200 || res?.status === 204) {
        const list =
          res?.data?.data?.map((item) => ({
            id: item.code,
            name: item.desc1,
          })) || [];

        setRequestStatusResData(list);
      }
    } catch (err) {
      console.error("❌ Error fetching request statuses:", err);
    }
  }, []);
  const getEmploymentTypeName = (id) => {
    const item = employmentTypeResData?.find((x) => x.id === id);
    return item?.name || "-";
  };

  const getPersonTypeName = (id) => {
    const item = personTypeList?.find((x) => x.id === id);
    return item?.name || "-";
  };

  const getTableData = useCallback(async () => {
    setTableLoading(true);

    try {
      const params = new URLSearchParams({
        pageNumber: page,
        pageSize: row,
        // karyabiTypeCo: filters.employmentType || "",
        startDate: filters.fromDate || "",
        endDate: filters.toDate || "",
        noeShakhsCo: filters.noeShakhsCo || "",
        search: filters.search || "",
      });

      const response = await axiosReq(
        `expert/GetOldKaryabi?${params.toString()}`,
        "get"
      );

      if (response?.status === 200 || response?.status === 204) {
        const apiList = response?.data?.data?.data || [];
        const apiCount = response?.data?.data?.count || 0;

        setCount(apiCount);

        const mapped = apiList.map((u, index) => ({
          row: (
            <div className="w-full flex justify-start">
              <p>{(page - 1) * row + index + 1}</p>
            </div>
          ),

          fullName: (
            <div className="w-full flex justify-start">
              <p>{u.fullName || "-"}</p>
            </div>
          ),

          employmentType: (
            <div className="w-full flex justify-center">
              <p>{u.karyabiType}</p>
            </div>
          ),

          requestType: (
            <div className="w-full flex justify-center">
              <p>{u.requestType || "-"}</p>
            </div>
          ),

          personType: (
            <div className="w-full flex justify-center">
              <p>{u.noeShakhs || getPersonTypeName(u.noeShakhsId)}</p>
            </div>
          ),

          nationalCode: (
            <div className="w-full flex justify-center">
              <p>{u.nationalCode || "-"}</p>
            </div>
          ),

          // agencyName: (
          //   <div className="w-full flex justify-center">
          //     <p>{u.karyabiName || "-"}</p>
          //   </div>
          // ),

          city: (
            <div className="w-full flex justify-center">
              <p>{u.shahrestanName || "-"}</p>
            </div>
          ),

          // status: (
          //   <div className="w-full flex justify-center">
          //     <p>{u.vaziatName || "-"}</p>
          //   </div>
          // ),

          status: (
            <div className="w-full flex justify-center">

              {
                u.vaziatCode == null ?
                  <button
                    onClick={() =>
                      navigate("/provincial/oldAgenciesList/detail", { state: { id: u.id, code: u.vaziatCode } })
                    }
                    className="text-[13px] font-IRANYekanBold border-b border-dashed pb-1 border-[#000]"
                  >
                    اعلام نظر
                  </button>

                  :
                  u.vaziatCode == 0 ?

                    <p className="px-3 py-[5px] min-w-[80px]  rounded-full bg-lightRed text-darkRed text-[13px] font-IRANYekanBold">
                      {u.vaziatName}
                    </p>
                    :


                    <p className="px-3 py-[5px] min-w-[80px] rounded-full bg-[#D4F5D7] text-[#167B1B] text-[13px] font-IRANYekanBold">
                      {u.vaziatName}

                    </p>
              }
            </div>

          ),

          operation: (
            <div className="w-full flex justify-center gap-2">
              <button
                className="w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center"
                onClick={() => {
                  // اگر API دانلود داشتی اینجا وصلش کن
                  handleDownload(u.id);
                }}
              >
                <Download />
              </button>

              <button
                onClick={() =>
                  navigate(`/provincial/oldAgenciesList/detail`, { state: { id: u.id, code: u.vaziatCode } })
                }
                className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center"
              >
                <Eye color={"#F6AE2D"} />
              </button>
            </div>
          ),
        }));

        setTableData(mapped);
      }
    } catch (error) {
      console.error("❌ Error fetching old agencies list:", error);
      setTableData([]);
      setCount(0);
    } finally {
      setTableLoading(false);
    }
  }, [page, row, filters, navigate]);
  const handleDownload = async (item) => {
    try {
      const cookies = new Cookies();

      // const token = localStorage.getItem('token'); // or wherever you store your token
      const response = await fetch(`${apiUrl}file/download/${item}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${cookies.get('token')}`, // if needed
          'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();

      // Get filename from Content-Disposition header
      const contentDisposition = response.headers.get('content-disposition');
      let filename = item;
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1].replace(/['"]/g, '');
        }
      }

      // Ensure filename has correct extension
      // if (!filename.endsWith('.xlsx') && !filename.endsWith('.xls')) {
      //     filename += '.xlsx';
      // }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();

      // Cleanup
      setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }, 100);

    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  // useEffect(() => {
  //   getEmploymentTypeList();
  // }, [getEmploymentTypeList]);

  useEffect(() => {
    //  getEmploymentTypeList();
    getTableData();
  }, [getTableData]);

  useEffect(() => {
    if (filters.employmentType) {
      getRequestStatusList(filters.employmentType);
    } else {
      setRequestStatusResData([]);
    }
  }, [filters.employmentType, getRequestStatusList]);
  const exportUrl = useMemo(() => {

    return (
      "expert/GetOldKaryabi" +
      "?startDate=" + (filters.fromDate || "") +
      "&endDate=" + (filters.toDate || "") +
      "&noeShakhsCo=" + (filters.noeShakhsCo || "") +
      "&search=" + (filters.search || "") +

      "&pageNumber=" + 1 +
      "&pageSize=" + 100000
    );
  }, [
    filters.fromDate,
    filters.endDate,
    filters.noeShakhsCo,
    filters.search,
    page,
    row,
  ]);
  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">
        <div className="flex justify-end">
          <div>
            <MainButton
              label="گزارش‌گیری"
              icon={<Analysis color={"#86BBD8"} />}
              onClick={() => setExcelOpen(true)}

            />
          </div>
        </div>

        <div className="w-full grid grid-cols-4 a1475:grid-cols-2 sm:grid-cols-1 gap-3 mt-3">
          <div className="col-span-4 a1475:col-span-2 mb-3 sm:col-span-1">
            <div className="w-[75%] a1475:w-full">
              <MainInput2
                label={"جستجو"}
                holder={"جستجو بر اساس نام و نام خانوادگی متقاضی و کدملی و نام کاریابی و ..."}
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
              />
            </div>
          </div>

          {/* <div className="col-span-1">
            <MainInput2
              label={"نوع کاریابی"}
              listBox={true}
              listBoxHolder={"انتخاب کنید"}
              listItems={employmentTypeResData}
              value={employmentTypeResData?.find(
                (x) => x.id === filters.employmentType
              )}
              onChange={(item) => {
                updateFilter("employmentType", item?.id ?? 0);
                updateFilter("requestStatus", "");
              }}
            />
          </div> */}

          <div className="col-span-1">
            <MainInput2
              label={"نوع شخصیت"}
              listBox={true}
              listBoxHolder={"انتخاب کنید"}
              listItems={personTypeList}
              value={personTypeList?.find(
                (x) => x.id === filters.noeShakhsCo
              )}
              onChange={(item) => updateFilter("noeShakhsCo", item?.id ?? 0)}
            />
          </div>

          <div className="col-span-1">
            <MainInput2
              date={true}
              leftIcon={<Date />}
              label={"از تاریخ"}
              value={filters.fromDate}
              onChange={(val) => updateFilter("fromDate", val)}
            />
          </div>

          <div className="col-span-1">
            <MainInput2
              date={true}
              leftIcon={<Date />}
              label={"تا تاریخ"}
              value={filters.toDate}
              onChange={(val) => updateFilter("toDate", val)}
            />
          </div>
        </div>

        <div className="w-full mt-6">
          {tableLoading ? (
            <div className="w-full flex justify-center">
              <OrbitProgress
                variant="dotted"
                color="#33658A"
                size="medium"
                text=""
                textColor=""
              />
            </div>
          ) : (
            <MainTable2
              data={tableData}
              columns={tableColumns1}
              page={page}
              setPage={setPage}
              row={row}
              setRow={setRow}
              count={count}
            />
          )}
        </div>
      </div>
      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={tableColumns1}
              fileName="گزارش کاریابی‌های قدیمی.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((x, idx) => ({
                  row: idx + 1,
                  id: x.row ?? idx,
                  fullName: x.fullName,
                  employmentType: x.karyabiType,
                  karyabiType: x.karyabiType,
                  personType: x.personType,
                  nationalCode: x.nationalCode,
                  city: x.shahrestanName,
                  status: x.vaziatName,
                }

                ),
                )}

            />
          }
        />

      )}
    </div>
  );
};

export default OldAgenciesListPage;

