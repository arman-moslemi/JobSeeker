// TicketCreateForm.jsx
import React, { useCallback, useMemo, useRef, useState, useEffect } from "react";
import axios from "axios";
import { apiUrl } from "../../../commons/inFormTypes";
import Cookies from "universal-cookie";
import MainButton from "../../Main/MainButton";
import { axiosReq } from "../../../commons/axiosReq";

const DEFAULT_ACCEPT = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "text/plain",
];

const EXT_REGEX = /\.(pdf|jpe?g|png|docx?|txt)$/i;

const UserTicketCreateForm = ({
  className = "",
  replyMode = false,           // حالت پاسخ
  defaultDepartment = "",
  defaultIdm = "",
  maxFiles = 5,
  maxFileSize = 10 * 1024 * 1024, // 10MB
  accept = DEFAULT_ACCEPT,     // آرایه MIME
  departments = ["فنی", "پشتیبانی"],
  // token = "",                  // 👈 توکن برای آپلود
  onSubmit,
  onSuccess,
  status,
  nationalCode
}) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [department, setDepartment] = useState(defaultDepartment || "");
  const [idm, setIdm] = useState(defaultIdm || "");
  const [idms, setIdms] = useState([]);
  const [files, setFiles] = useState([]); // File[]
  const [errors, setErrors] = useState({ title: "", body: "", department: "", files: "" });
  const [submitting, setSubmitting] = useState(false);

  // uploaded items state: one per local file
  // { key, file, name, size, status: 'idle'|'uploading'|'done'|'error', progress: 0-100, serverName?: string, errorMsg?: string }
  const [uploads, setUploads] = useState([]);

  const inputRef = useRef(null);
  const dropRef = useRef(null);

  // sync external defaultDepartment if it changes
  useEffect(() => {
    if (defaultDepartment) setDepartment(defaultDepartment);
  }, [defaultDepartment]);
  useEffect(() => {
    if (defaultIdm) setIdm(defaultIdm);
  }, [defaultIdm]);
  const prettySize = (bytes) =>
    bytes < 1024
      ? `${bytes} B`
      : bytes < 1024 * 1024
        ? `${(bytes / 1024).toFixed(1)} KB`
        : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

  const totalSize = useMemo(() => files.reduce((s, f) => s + f.size, 0), [files]);

  const clearFieldError = (key) => setErrors((e) => ({ ...e, [key]: "" }));

  const validate = () => {
    const newErr = { title: "", body: "", department: "", files: "" };
    if (!replyMode) {
      if (!title || title.trim().length < 3) newErr.title = "عنوان باید حداقل ۳ کاراکتر باشد";
      if (!department) newErr.department = "دپارتمان را انتخاب کنید";
    }
    if (!body || body.trim().length < 2) newErr.body = "متن پیام را وارد کنید";
    if (files.length > maxFiles) newErr.files = `حداکثر ${maxFiles} فایل مجاز است`;
    setErrors(newErr);
    return !newErr.title && !newErr.body && !newErr.department && !newErr.files;
  };

  const fileAccepted = (file) => {
    const byMime = Array.isArray(accept) && accept.includes(file.type);
    const byExt = EXT_REGEX.test(file.name);
    return byMime || byExt;
  };

  // --- upload to server ---
  const uploadSingle = useCallback(
    async (itemKey, file) => {
      setUploads((prev) =>
        prev.map((u) => (u.key === itemKey ? { ...u, status: "uploading", progress: 0, errorMsg: "" } : u))
      );

      try {
        const cookies = new Cookies();

        const formData = new FormData();
        formData.append("FileDetails", file);

        const { data, status } = await axios.post(`${apiUrl}file/UploadFile`, formData, {
          headers: {
            Authorization: `Bearer ${cookies.get('token')}`,
            // let browser set Content-Type boundary
          },
          onUploadProgress: (e) => {
            if (!e.total) return;
            const p = Math.round((e.loaded * 100) / e.total);
            setUploads((prev) => prev.map((u) => (u.key === itemKey ? { ...u, progress: p } : u)));
          },
        });

        if (status === 200 || status === 201 || status === 204) {
          const serverName = data?.data;
          setUploads((prev) =>
            prev.map((u) =>
              u.key === itemKey ? { ...u, status: "done", progress: 100, serverName } : u
            )
          );
        } else {
          throw new Error("آپلود فایل با خطا مواجه شد");
        }
      } catch (err) {
        console.error(err);
        setUploads((prev) =>
          prev.map((u) =>
            u.key === itemKey
              ? { ...u, status: "error", errorMsg: "خطا در آپلود. دوباره تلاش کنید." }
              : u
          )
        );
      }
    },
    []
  );

  // add files to UI + start upload
  const addFiles = useCallback(
    (fileList) => {
      const arr = Array.from(fileList || []);
      if (!arr.length) return;

      let fileErr = "";
      const cleaned = [];

      const room = Math.max(0, maxFiles - files.length);

      for (const f of arr) {
        if (!fileAccepted(f)) {
          fileErr = "نوع فایل مجاز نیست";
          continue;
        }
        if (f.size > maxFileSize) {
          fileErr = `حجم هر فایل نباید بیشتر از ${prettySize(maxFileSize)} باشد`;
          continue;
        }
        const dup = files.some(
          (x) => x.name === f.name && x.size === f.size && x.lastModified === f.lastModified
        );
        if (!dup) cleaned.push(f);
      }

      let merged = [...files];
      if (cleaned.length > 0) {
        merged = [...merged, ...cleaned].slice(0, maxFiles);
        if (files.length + cleaned.length > maxFiles) {
          fileErr = `حداکثر ${maxFiles} فایل مجاز است`;
        }
      }

      // create upload items for newly added files (respecting maxFiles slice)
      const newlyAdded = merged.slice(files.length); // only the tail part
      const newUploadItems = newlyAdded.map((f) => ({
        key: `${f.name}-${f.size}-${f.lastModified}-${Math.random().toString(36).slice(2)}`,
        file: f,
        name: f.name,
        size: f.size,
        status: "idle",
        progress: 0,
      }));

      setFiles(merged);
      setUploads((prev) => [...prev, ...newUploadItems]);

      if (fileErr) setErrors((e) => ({ ...e, files: fileErr }));
      else clearFieldError("files");

      if (inputRef.current) inputRef.current.value = "";

      // kick off uploads
      newUploadItems.forEach((it) => uploadSingle(it.key, it.file));
    },
    [files, maxFiles, maxFileSize, uploadSingle]
  );

  // UI handlers
  const onFileInput = (e) => addFiles(e.target.files);

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addFiles(e.dataTransfer.files);
    dropRef.current?.classList.remove("ring-2", "ring-blue-400");
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropRef.current?.classList.add("ring-2", "ring-blue-400");
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropRef.current?.classList.remove("ring-2", "ring-blue-400");
  };

  const retryUpload = (key) => {
    const it = uploads.find((u) => u.key === key);
    if (it) uploadSingle(key, it.file);
  };

  const removeFile = (idx) => {
    const f = files[idx];
    const keyPrefix = `${f.name}-${f.size}-${f.lastModified}`;
    setFiles((fs) => fs.filter((_, i) => i !== idx));
    setUploads((prev) => prev.filter((u) => !u.key.startsWith(keyPrefix)));
    if (files.length - 1 <= maxFiles) clearFieldError("files");
  };

  // submit
  const handleSubmit = async (e) => {
    console.log(999)
    e.preventDefault();
    if (!validate()) return;

    // block submit if any upload still in progress
    const hasUploading = uploads.some((u) => u.status === "uploading" || u.status === "idle");
    if (hasUploading) {
      alert("لطفاً تا پایان آپلود فایل‌ها صبر کنید.");
      return;
    }
    // collect server file names (only successful ones)
    const ticketFileNames = uploads
      .filter((u) => u.status === "done" && u.serverName)
      .map((u) => u.serverName);

    setSubmitting(true);
    try {
      if (replyMode) {
        await onSubmit?.({ body: body.trim(), files, ticketFileNames });
      } else {
        await onSubmit?.({ title: title.trim(), body: body.trim(), department, files, ticketFileNames,idm });
      }

      // reset appropriately
      if (!replyMode) {
        setTitle("");
        setDepartment(defaultDepartment || "");
      }
      setBody("");
      setFiles([]);
      setUploads([]);
      clearFieldError("files");

      onSuccess?.();
    } catch (err) {
      console.error(err);
      alert("خطایی رخ داد. دوباره تلاش کنید.");
    } finally {
      setSubmitting(false);
    }
  };

  // build accept attribute for input
  const acceptAttr = Array.isArray(accept) ? accept.join(",") : String(accept);


const getMotegazi = async () => {

    try {
      const res = await axiosReq(`request/user/${nationalCode.toString()}`, "get");
      if (res?.status === 200 || res?.status === 204) {
        var cit = []
        res.data.data.map(item => (

          cit.push({
            id: item.id,
            name: item.id+"-"+item.karyabiname,
          })));
        setIdms(cit);
      }
    } catch (err) {
      console.error("❌ Error fetching user cities:", err);
    }
  };


  return (
    <form onSubmit={handleSubmit} className={`space-y-5 ${className}`}>
      {/* عنوان + دپارتمان فقط در حالت ساخت */}
      {!replyMode && (
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
          <div className="col-span-1">
            <label className="block mb-2 text-sm font-IRANYekanBold text-gray-700">عنوان تیکت</label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) clearFieldError("title");
              }}
              className={`w-full h-11 font-IRANYekanMedium rounded-[10px] border border-dGray px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.title ? "border-rose-300" : "border-gray-300"
                }`}
              placeholder="مثلاً مشکل ورود به سامانه"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "err-title" : undefined}
            />
            {errors.title && (
              <p id="err-title" className="mt-1 text-xs text-rose-600">
                {errors.title}
              </p>
            )}
          </div>
          <div className="col-span-1">
            <label className="block mb-2 text-sm font-IRANYekanBold text-gray-700">دپارتمان</label>
            <select
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                if (errors.department) clearFieldError("department");
              }}
              className={`w-full h-11 font-IRANYekanMedium rounded-[10px] border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.department ? "border-rose-300" : "border-gray-300"
                }`}
              aria-invalid={!!errors.department}
              aria-describedby={errors.department ? "err-dept" : undefined}
            >
              <option value="">انتخاب کنید…</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {errors.department && (
              <p id="err-dept" className="mt-1 text-xs text-rose-600">
                {errors.department}
              </p>
            )}
          </div>
          <div className="col-span-1">
            <label className="block mb-2 text-sm font-IRANYekanBold text-gray-700">درخواست</label>
            <select
              value={idm}
              onChange={(e) => {
                setIdm(e.target.value);
                if (errors.idm) clearFieldError("idm");
              }}
              onClick={()=>getMotegazi()}
              className={`w-full h-11 font-IRANYekanMedium rounded-[10px] border px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.idm ? "border-rose-300" : "border-gray-300"
                }`}
              aria-invalid={!!errors.idm}
              aria-describedby={errors.idm ? "err-dept" : undefined}
            >
              <option value="">انتخاب کنید…</option>
              {idms.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            {errors.idm && (
              <p id="err-dept" className="mt-1 text-xs text-rose-600">
                {errors.idm}
              </p>
            )}
          </div>
        </div>
      )}

      {/* متن پیام (همیشه) */}
      {
        status != 3 ?
          <div>
            <label className="block mb-2 text-sm font-IRANYekanBold text-gray-700">
              {replyMode ? "پاسخ شما" : "متن پیام"}
            </label>
            <textarea
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                if (errors.body) clearFieldError("body");
              }}
              className={`w-full font-IRANYekanMedium min-h-[120px] rounded-[10px] border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.body ? "border-rose-300" : "border-dGray"
                }`}
              placeholder={replyMode ? "متن پاسختان را بنویسید..." : "جزئیات مشکل یا سؤال خود را بنویسید..."}
              aria-invalid={!!errors.body}
              aria-describedby={errors.body ? "err-body" : undefined}
              disabled={status == 3 ? true : false}
            />
            {errors.body && (
              <p id="err-body" className="mt-1 text-xs text-rose-600">
                {errors.body}
              </p>
            )}
          </div>
          :
          null}

      {/* پیوست‌ها (اختیاری – همیشه) */}
      {
        status != 3 ?
          <div>
            <label className="block mb-1 text-sm font-IRANYekanBold text-gray-700">پیوست‌ها (اختیاری)</label>
            <div
              ref={dropRef}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              className="rounded-xl border border-dashed border-dGray bg-gray-50 p-4 text-center hover:bg-gray-100 transition"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  inputRef.current?.click();
                }
              }}
              aria-label="افزودن فایل"
            >
              <p className="text-sm text-gray-600 mb-3 font-IRANYekanMedium">
                فایل‌ها را اینجا رها کنید یا از دکمهٔ زیر انتخاب کنید
              </p>
              <div className="flex flex-col items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="px-3 h-10 font-IRANYekanMedium rounded-xl border border-gray-300 bg-white hover:bg-gray-50 active:scale-95 transition text-sm inline-flex items-center gap-2"
                >
                  انتخاب فایل
                </button>
                <span className="text-xs text-gray-500 font-IRANYekanMedium">
                  PDF, JPG, PNG, DOC/DOCX, TXT • حداکثر {maxFiles} فایل • هرکدام تا {prettySize(maxFileSize)}
                </span>
              </div>
              <input
                ref={inputRef}
                type="file"
                multiple
                accept={`${Array.isArray(accept) ? accept.join(",") : String(accept)},.pdf,.jpg,.jpeg,.png,.doc,.docx,.txt`}
                className="hidden"
                onChange={onFileInput}
              />
            </div>
            {errors.files && <p className="mt-1 text-xs text-rose-600">{errors.files}</p>}

            {/* Files list with progress / actions */}
            {files.length > 0 && (
              <div className="mt-3 space-y-2">
                {files.map((f, idx) => {
                  const keyPrefix = `${f.name}-${f.size}-${f.lastModified}`;
                  const u = uploads.find((x) => x.key.startsWith(keyPrefix));
                  return (
                    <div
                      key={`${f.name}-${f.size}-${f.lastModified}-${idx}`}
                      className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm"
                    >
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="truncate font-IRANYekanMedium" title={f.name}>
                          {f.name} <span className="text-xs text-gray-500">({prettySize(f.size)})</span>
                        </span>
                        {u?.status === "uploading" && (
                          <div className="w-full h-1 bg-gray-200 rounded">
                            <div className="h-1 bg-blue-600 rounded" style={{ width: `${u.progress || 0}%` }} />
                          </div>
                        )}
                        {u?.status === "done" && (
                          <span className="text-xs text-emerald-600">آپلود شد</span>
                        )}
                        {u?.status === "error" && (
                          <span className="text-xs text-rose-600">{u.errorMsg || "خطا در آپلود"}</span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        {u?.status === "error" && (
                          <button
                            type="button"
                            onClick={() => retryUpload(u.key)}
                            className="text-blue-600 hover:underline font-IRANYekanMedium"
                          >
                            تلاش مجدد
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeFile(idx)}
                          className="text-rose-600 hover:underline font-IRANYekanMedium"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  );
                })}
                <div className="text-xs text-gray-600 font-IRANYekanMedium">حجم کل: {prettySize(totalSize)}</div>
              </div>
            )}
          </div>
          : null}
      {/* ارسال */}
      {
        status != 3 ?

          // <div className="flex items-center justify-end gap-2 pt-2">
          //   <MainButton
          //     type="submit"
          //     disabled={submitting}
          //     className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-blue-600 text-white font-IRANYekanBold shadow hover:opacity-95 active:scale-95 disabled:opacity-60"
          //   >
          //     {submitting ? "در حال ارسال..." : replyMode ? "ارسال پاسخ" : "ارسال و ثبت"}
          //   </MainButton>
          // </div>
          <div className="flex justify-end">
            <div className="w-[180px]">
              <MainButton type="submit" label={submitting ? "در حال ارسال..." : replyMode ? "ارسال پاسخ" : "ارسال و ثبت"} />
            </div>

          </div>
          :
          null
      }
    </form>
  );
};

export default UserTicketCreateForm;
