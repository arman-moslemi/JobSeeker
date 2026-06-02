import { useMemo, useState, useEffect } from "react";
import { MainButton, MainInput2, MainTable2, MainModal } from "../../../components";
import { axiosReq } from "../../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import ExportExcel from "../../../components/Setad/ExcelExportModal";

const OldManagerList = () => {

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [tableData, setTableData] = useState([]);
  const [tableLoading, setTableLoading] = useState(true);
  const [signPreview, setSignPreview] = useState("");
  const [showPicModal, setShowPicModal] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);


  useEffect(() => {
    getTableData();
  }, [page, row]);

  const loadSignatureImage = async (fileName) => {
    try {

      const res = await axiosReq(
        `file/GetBase64?fileName=${fileName}`,
        "get"
      );

      setSignPreview(res.data.base64);

    } catch (err) {
      console.log(err);
    }
  };

  const getTableData = async () => {
    setTableLoading(true);
    try {
      const response = await axiosReq("expert/GetSigns?page=" + page + "&pageSize=" + row, "get");
      console.log("Response from getTableData API:");
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var prot = []
        setCount(response.data?.count)
        const list = response?.data?.data?.data ?? [];
        const mapped = list.map((u, index) => ({
          id: u.id,
          ostan: u.ostanName,
          name: u.modirName,
          family: u.modirFamily,
          sematModir: u.modirSemat,
          active: u.isValid,
          signName: u.sign,
        }));

        setTableData(mapped);
      }

    } catch (error) {
      console.error("Error fetching data:", error);
    }
    finally {
      setTableLoading(false);
    }
  };

  // ✅ برای دراپ‌داون پایین صفحه
  const managerOptions =
    tableData.map((m) => ({
      id: m.id,
      name: `${m.name} ${m.family} ${m.sematModir}`,
    }));

  const [selectedManager, setSelectedManager] = useState(managerOptions[0] || null);

  // ✅ ستون‌های جدول طبق تصویر
  const tableColumns = useMemo(
    () => [
      { name: "row", title: <div className="w-full flex justify-center"><p>نام ردیف</p></div> },
      { name: "ostan", title: <div className="w-full flex justify-center"><p>استان</p></div> },
      { name: "name", title: <div className="w-full flex justify-center"><p>نام مدیر</p></div> },
      { name: "family", title: <div className="w-full flex justify-center"><p>نام خانوادگی مدیر</p></div> },
      { name: "sematModir", title: <div className="w-full flex justify-center"><p>سمت مدیر</p></div> },
      { name: "active", title: <div className="w-full flex justify-center"><p>فعال</p></div> },
      { name: "viewSign", title: <div className="w-full flex justify-center"><p>نمایش امضاء</p></div> },
    ],
    []
  );

  // ✅ داده‌های جدول طبق تصویر
  const tableData2 =
    tableData.map((m, index) => ({
      row: (
        <div className="w-full flex justify-center">
          <p>{index + 1}</p>
        </div>
      ),
      ostan: (
        <div className="w-full flex justify-center">
          <p>{m.ostan}</p>
        </div>
      ),
      name: (
        <div className="w-full flex justify-center">
          <p>{m.name}</p>
        </div>
      ),
      family: (
        <div className="w-full flex justify-center">
          <p>{m.family}</p>
        </div>
      ),
      sematModir: (
        <div className="w-full flex justify-center text-center">
          <p>{m.sematModir}</p>
        </div>
      ),
      active: (
        <div className="w-full flex justify-center">
          <input
            type="checkbox"
            checked={m.active}
            className="w-5 h-5 accent-blue-600"
          />
        </div>
      ),
      viewSign: (
        <div className="w-full flex justify-center">
          <button
            type="button"
            className="w-[34px] h-[34px] rounded-full flex items-center justify-center bg-[#EEF4FF] hover:opacity-80"
            // onClick={() => { loadSignatureImage(m.signName); setShowPicModal(true); }}
            onClick={() => { setSignPreview(m.signName); setShowPicModal(true); }}
            title="نمایش امضاء"
          >
            🔍
          </button>
        </div>
      ),
    }))
    ;

  const handlePickSignature = () => {
    console.log("✅ انتخاب امضاء برای:", selectedManager);
  };
  const exportUrl = useMemo(() => {
    return (
      "expert/GetSigns" +

      "&pageNumber=1&pageSize=100000"
    );
  }, []);
  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[30px] pb-[70px]">
        {/* ====== بالا: جدول مدیرکل‌های قبلی ====== */}
        <div className="w-full flex justify-start">
          <h2 className="text-[20px]  font-IRANYekanExtra text-black">
            اطلاعات مدیر کل های قبلی
          </h2>
        </div>

        <div className="w-full mt-6" dir="rtl">
          {tableLoading ?
            <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
            :
            <MainTable2 data={tableData2} columns={tableColumns} count={count} page={page} setPage={setPage} row={row} setRow={setRow} />
          }
        </div>

        {/* ====== پایین: انتخاب امضاء ====== */}
        <div className="w-full mt-16">
          <div className="w-full flex justify-start">
            <h2 className="text-[20px] font-IRANYekanExtra text-black">
              انتخاب امضا مدیر کل برای درج در مجوز ها
            </h2>
          </div>

          <div className="w-full mt-6 flex items-center justify-between gap-4 flex-wrap">

            {/* دراپ‌داون وسط */}
            <div className="flex-1 min-w-[320px]">
              <MainInput2
                listBox
                listItems={managerOptions}
                listBoxHolder="انتخاب کنید"
                value={selectedManager}
                onChange={(item) => setSelectedManager(item)}
              />
            </div>
            {/* دکمه سمت چپ */}
            <div className="w-[150px] mt-2">
              <MainButton label="انتخاب امضاء" onClick={handlePickSignature} />
            </div>



          </div>
        </div>
      </div>
      {showPicModal && (

        <MainModal
          big={true}
          setShowModal={setShowPicModal}
          text={

            <div className='flex flex-col items-center'>
              {signPreview ? (
                <img
                  src={signPreview}
                  alt="فایل"
                  className="max-h-[200px] max-w-full object-contain border border-borderColor rounded-md p-2 bg-[#fafafa]"
                />
              ) : (
                <div className="w-[260px] h-[120px] flex items-center justify-center border border-dashed border-borderColor rounded-md bg-[#fafafa]">
                  <span className="text-[13px] font-IRANYekanMedium text-[#777]">
                    فایل ثبت نشده است.
                  </span>
                </div>
              )}
            </div>
          }

        />
      )
      }


      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={tableColumns}
              fileName="کاریابی‌های قدیمی.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((u, idx) => ({
                  row: idx + 1,
                  id: u.id,
                  ostan: u.ostanName,
                  name: u.modirName,
                  family: u.modirFamily,
                  sematModir: u.modirSemat,
                  active: u.isValid,
                  signName: u.sign,
                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default OldManagerList;
