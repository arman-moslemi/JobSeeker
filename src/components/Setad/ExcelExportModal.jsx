import React, { useMemo, useState } from "react";
import * as XLSX from "xlsx-js-style";
import axios from "axios";

export default function ExportExcel({
  apiUrl,
  columns = [],
  fileName = "report.xlsx",
  onClose,
  mapData,
}) {
  const selectableColumns = useMemo(
    () => columns.filter((c) => c?.name),
    [columns]
  );

  const [selected, setSelected] = useState(
    selectableColumns.map((c) => c.name)
  );
  const [loading, setLoading] = useState(false);

  const toggleColumn = (key) => {
    setSelected((prev) =>
      prev.includes(key)
        ? prev.filter((x) => x !== key)
        : [...prev, key]
    );
  };

  const extractText = (node) => {
    if (node === null || node === undefined) return "";
    if (typeof node === "string" || typeof node === "number") {
      return String(node);
    }
    if (Array.isArray(node)) {
      return node.map(extractText).join(" ").trim();
    }
    if (React.isValidElement(node)) {
      return extractText(node.props.children);
    }
    return "";
  };

  const getHeaderTitle = (col) => {
    if (typeof col.title === "string") return col.title;
    const extracted = extractText(col.title);
    return extracted || col.name;
  };

  const handleSelectAll = () => {
    setSelected(selectableColumns.map((c) => c.name));
  };

  const handleClearAll = () => {
    setSelected([]);
  };

  const handleExport = async () => {
    if (!selected.length) {
      alert("حداقل یک ستون را انتخاب کنید");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.get(apiUrl);

      const apiData =
        res?.data?.data?.data ||
        res?.data?.data ||
        res?.data ||
        [];

      const normalizedApiData = Array.isArray(apiData) ? apiData : [];

      const formattedData = mapData
        ? mapData(normalizedApiData)
        : normalizedApiData;

      const visibleCols = selectableColumns.filter((col) =>
        selected.includes(col.name)
      );

      const finalData = formattedData.map((item) => {
        const rowObj = {};
        visibleCols.forEach((col) => {
          const header = getHeaderTitle(col);
          rowObj[header] = item?.[col.name] ?? "";
        });
        return rowObj;
      });

      if (!finalData.length) {
        alert("داده‌ای برای خروجی اکسل وجود ندارد");
        return;
      }

      const ws = XLSX.utils.json_to_sheet(finalData);

      // استایل هدرها
      const range = XLSX.utils.decode_range(ws["!ref"]);
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const cellAddress = XLSX.utils.encode_cell({ r: 0, c: C });

        if (ws[cellAddress]) {
          ws[cellAddress].s = {
            font: {
              bold: true,
              sz: 14,
              name: "Arial",
              color: { rgb: "000000" },
            },
            alignment: {
              horizontal: "center",
              vertical: "center",
              wrapText: true,
            },
            fill: {
              fgColor: { rgb: "D9EAF7" },
            },
            border: {
              top: { style: "thin", color: { rgb: "999999" } },
              bottom: { style: "thin", color: { rgb: "999999" } },
              left: { style: "thin", color: { rgb: "999999" } },
              right: { style: "thin", color: { rgb: "999999" } },
            },
          };
        }
      }

      // استایل بدنه
      for (let R = 1; R <= range.e.r; ++R) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
          if (ws[cellAddress]) {
            ws[cellAddress].s = {
              font: {
                sz: 12,
                name: "Arial",
                color: { rgb: "000000" },
              },
              alignment: {
                horizontal: "center",
                vertical: "center",
                wrapText: true,
              },
              border: {
                top: { style: "thin", color: { rgb: "D9D9D9" } },
                bottom: { style: "thin", color: { rgb: "D9D9D9" } },
                left: { style: "thin", color: { rgb: "D9D9D9" } },
                right: { style: "thin", color: { rgb: "D9D9D9" } },
              },
            };
          }
        }
      }

      // عرض ستون‌ها به صورت خودکار
      const headers = Object.keys(finalData[0] || {});
      ws["!cols"] = headers.map((header) => {
        const maxDataLength = Math.max(
          header.length,
          ...finalData.map((row) => String(row[header] ?? "").length)
        );

        return {
          wch: Math.min(Math.max(maxDataLength + 5, 15), 40),
        };
      });

      // ارتفاع ردیف هدر
      ws["!rows"] = [{ hpt: 28 }];

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Report");
      XLSX.writeFile(wb, fileName);

      onClose?.();
    } catch (err) {
      console.error(err);
      alert("خطا در دریافت اطلاعات یا ساخت فایل اکسل");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.backdrop}>
      <div style={styles.modal}>
        <h3 style={styles.title}>انتخاب ستون‌های خروجی اکسل</h3>

        <div style={styles.actionsTop}>
          <button type="button" onClick={handleSelectAll} style={styles.lightBtn}>
            انتخاب همه
          </button>
          <button type="button" onClick={handleClearAll} style={styles.lightBtn}>
            حذف همه
          </button>
        </div>

        <div style={styles.list}>
          {selectableColumns.map((col) => (
            <label key={col.name} style={styles.item}>
              <input
                type="checkbox"
                checked={selected.includes(col.name)}
                onChange={() => toggleColumn(col.name)}
              />
              <span>{getHeaderTitle(col)}</span>
            </label>
          ))}
        </div>

        <div style={styles.footer}>
          <button type="button" onClick={onClose} style={styles.cancelBtn}>
            انصراف
          </button>
          <button
            type="button"
            onClick={handleExport}
            disabled={loading || !selected.length}
            style={{
              ...styles.submitBtn,
              opacity: loading || !selected.length ? 0.6 : 1,
              cursor: loading || !selected.length ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "در حال دریافت..." : "گزارش‌گیری"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  modal: {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    width: 500,
    maxWidth: "95%",
    maxHeight: "85vh",
    overflowY: "auto",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  },
  title: {
    margin: "0 0 16px 0",
    fontSize: 18,
    fontWeight: 700,
  },
  actionsTop: {
    display: "flex",
    gap: 8,
    marginBottom: 16,
  },
  list: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
    marginBottom: 20,
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 14,
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 8,
  },
  lightBtn: {
    border: "1px solid #d9d9d9",
    background: "#fff",
    padding: "8px 12px",
    borderRadius: 8,
    cursor: "pointer",
  },
  cancelBtn: {
    border: "1px solid #d9d9d9",
    background: "#fff",
    padding: "9px 16px",
    borderRadius: 8,
    cursor: "pointer",
  },
  submitBtn: {
    border: "none",
    background: "#1677ff",
    color: "#fff",
    padding: "9px 16px",
    borderRadius: 8,
    cursor: "pointer",
  },
};
