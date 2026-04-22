// دیگه نیازی به useLocation و Link نیست
// import { useLocation, Link } from "react-router-dom";

const RequestInformationTopBar = ({ activeTab, onTabChange }) => {

    return (
      <div className="pt-[14px]">
        <p className="text-[18px] font-IRANYekanExtra pr-5 mb-[60px]">
          اطلاعات خواسته شده را به ترتیب مراحل تکمیل کنید تا درخواست شما ثبت شود.
        </p>
        <ul className="w-full border-b-[2px] border-mainBlue px-[25px] grid grid-cols-5 gap-3">
          <li
            className={`col-span-1 rounded-t-[10px] ${
              activeTab === "personal" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
          >
            <button
              type="button"
              onClick={() => onTabChange("personal")}
              className="w-full h-full cursor-pointer flex justify-center items-center"
            >
              <p
                className={`text-[18px] ${
                  activeTab === "personal" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات هویتی
              </p>
            </button>
          </li>
  
          <li
            className={`col-span-1 rounded-t-[10px] ${
              activeTab === "additional" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
          >
            <button
              type="button"
              onClick={() => onTabChange("additional")}
              className="w-full h-full cursor-pointer flex justify-center items-center"
            >
              <p
                className={`text-[18px] ${
                  activeTab === "additional" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات تکمیلی
              </p>
            </button>
          </li>
  
          <li
            className={`col-span-1 rounded-t-[10px] ${
              activeTab === "job" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
          >
            <button
              type="button"
              onClick={() => onTabChange("job")}
              className="w-full h-full cursor-pointer flex justify-center items-center"
            >
              <p
                className={`text-[18px] ${
                  activeTab === "job" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات شغلی
              </p>
            </button>
          </li>
  
          <li
            className={`col-span-1 rounded-t-[10px] ${
              activeTab === "employment" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
          >
            <button
              type="button"
              onClick={() => onTabChange("employment")}
              className="w-full h-full cursor-pointer flex justify-center items-center"
            >
              <p
                className={`text-[18px] ${
                  activeTab === "employment" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات کاریابی
              </p>
            </button>
          </li>
  
          <li
            className={`col-span-1 rounded-t-[10px] ${
              activeTab === "uploadDocuments"
                ? "bg-mainBlue"
                : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
          >
            <button
              type="button"
              onClick={() => onTabChange("uploadDocuments")}
              className="w-full h-full cursor-pointer flex justify-center items-center"
            >
              <p
                className={`text-[18px] ${
                  activeTab === "uploadDocuments"
                    ? "text-white"
                    : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                بارگزاری مدارک
              </p>
            </button>
          </li>
        </ul>
      </div>
    );
  };
  
  export default RequestInformationTopBar;
  