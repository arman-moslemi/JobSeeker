import React from "react";
import { axiosReq } from "../../commons/axiosReq";

export default function ChatBubble({
  side = "user",       // "user" | "agent"
  text = "",
  time = "",           // "۱۴ مهر ۱۴۰۴، ۱۰:۲۵"
  files = [],          // [{name: '...'}, ...]
  className = "",
}) {
  const isUser = side === "user";
  const align = isUser ? "ml-auto" : "mr-auto";
  const bubbleCls = isUser ? "bg-blue-50 border-blue-200" : "bg-gray-50 border-gray-200";
  const headerBg = isUser ? "bg-mainBlue" : "bg-lightBlue";
  //  const download = async (name) => {
  //         try {
  //           const response = await axiosReq("ticket/download/"+name, "get");
  //           console.log(555)
  //             console.log(name)
  //           console.log(response)

  //           if (response?.status === 200 || response?.status === 204) {
  // console.log(response)


  //             // setSelectedBox(true)

  //           }
  //         } catch (error) {
  //           console.error("Error fetching user data:", error);
  //         }
  //       };
  const download = async (name) => {
    try {
      const response = await axiosReq(`file/download/${name}`, "get", {
        responseType: "blob", // important!
      });

      if (response.status === 200) {
        // Create a blob from the response
        const blob = new Blob([response.data], { type: response.headers['content-type'] });
        const url = window.URL.createObjectURL(blob);

        // Create a temporary link element
        const a = document.createElement('a');
        a.href = url;
        a.download = name; // you can also extract filename from headers if needed
        document.body.appendChild(a);
        a.click();

        // Cleanup
        a.remove();
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  return (
    <div className={`max-w-[700px] w-[48%] ${align} min-w-[250px] q339:min-w-[200px] ${className}`} dir="rtl">
      <div className={`rounded-[10px] border border-dGray ${bubbleCls}`}>
        {time && (
          <div className={`w-full px-3 h-9 ${headerBg} rounded-t-[10px] flex justify-between items-center`}>
            <span className="text-white font-IRANYekanBold text-[12px]">
             {side ==="user" ? " پیام کاربر" : "پیام کارشناس"}
            </span>
            <span className="  text-white text-[12px] font-IRANYekanBold">{time}</span>
           
          </div>
        )}

        <div className="p-3">
          <p
            className="text-sm leading-7 whitespace-pre-wrap break-words font-IRANYekanMedium"
            style={{ overflowWrap: "anywhere", wordBreak: "break-word" }}
          >
            {text}
          </p>

          {Array.isArray(files) && files.length > 0 && (
            <ul className="mt-2 text-xs text-sky-900 bg-blue-200 space-y-1 bg-[#c9c9c9] w-fit px-[10px] h-[30px] flex items-center rounded-full 
            font-IRANYekanMedium
            ">
              {files.map((f, i) => (
                <li
                  key={i}
                  onClick={() => download(f)}  // ✅ pass the file object directly
                  className="truncate cursor-pointer"
                >
                  {f.name || String(f)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
