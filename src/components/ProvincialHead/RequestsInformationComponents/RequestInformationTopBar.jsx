// دیگه نیازی به useLocation و Link نیست
// import { useLocation, Link } from "react-router-dom";

const RequestInformationTopBar = ({ isDakheli, activeTab, onTabChange }) => {

  return (
    <div className="pt-[14px]">

      <ul className={`w-full border-b-[2px] border-mainBlue px-[25px] grid ${isDakheli == false ? "grid-cols-6" : "grid-cols-5"} gap-3`}>
        <li
          className={`col-span-1 rounded-t-[10px] ${activeTab === "personal" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
        >
          <button
            type="button"
            onClick={() => onTabChange("personal")}
            className="w-full h-full cursor-pointer flex justify-center items-center"
          >
            <p
              className={`text-[18px] ${activeTab === "personal" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
            >
              اطلاعات هویتی
            </p>
          </button>
        </li>

        <li
          className={`col-span-1 rounded-t-[10px] ${activeTab === "additional" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
        >
          <button
            type="button"
            onClick={() => onTabChange("additional")}
            className="w-full h-full cursor-pointer flex justify-center items-center"
          >
            <p
              className={`text-[18px] ${activeTab === "additional" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
            >
              اطلاعات تکمیلی
            </p>
          </button>
        </li>

        <li
          className={`col-span-1 rounded-t-[10px] ${activeTab === "job" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
        >
          <button
            type="button"
            onClick={() => onTabChange("job")}
            className="w-full h-full cursor-pointer flex justify-center items-center"
          >
            <p
              className={`text-[18px] ${activeTab === "job" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
            >
              اطلاعات شغلی
            </p>
          </button>
        </li>

        <li
          className={`col-span-1 rounded-t-[10px] ${activeTab === "employment" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue`}
        >
          <button
            type="button"
            onClick={() => onTabChange("employment")}
            className="w-full h-full cursor-pointer flex justify-center items-center"
          >
            <p
              className={`text-[18px] ${activeTab === "employment" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
            >
              اطلاعات کاریابی
            </p>
          </button>
        </li>

        {isDakheli == false ?
          <li
            className={`col-span-1 rounded-t-[10px] ${activeTab === "form" ? "bg-mainBlue" : "bg-lightLightBlue"
              } py-1 border-b-[2px] border-mainBlue`}
          >
            <button
              type="button"
              onClick={() => onTabChange("form")}
              className="w-full h-full cursor-pointer flex justify-center items-center"
            >
              <p
                className={`text-[18px] ${activeTab === "form" ? "text-white" : "text-mainBlue"
                  } font-IRANYekanExtra`}
              >
                فرم تکمیلی
              </p>
            </button>
          </li> : null}

        <li
          className={`col-span-1 rounded-t-[10px] ${activeTab === "uploadDocuments"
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
              className={`text-[18px] ${activeTab === "uploadDocuments"
                ? "text-white"
                : "text-mainBlue"
                } font-IRANYekanExtra`}
            >
              بارگذاری مدارک
            </p>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default RequestInformationTopBar;
