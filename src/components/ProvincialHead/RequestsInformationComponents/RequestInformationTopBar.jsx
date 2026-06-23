const RequestInformationTopBar = ({ isDakheli, activeTab, onTabChange }) => {
  return (
    <div className="pt-[14px]">
      <div className="w-full overflow-x-auto">
        <ul className="min-w-max flex items-stretch justify-center gap-3 px-[25px] border-b-[2px] border-mainBlue">
          <li
            className={`min-w-[180px] rounded-t-[10px] ${
              activeTab === "personal" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue flex-shrink-0`}
          >
            <button
              type="button"
              onClick={() => onTabChange("personal")}
              className="w-full h-full cursor-pointer flex justify-center items-center px-3"
            >
              <p
                className={`text-[18px] whitespace-nowrap ${
                  activeTab === "personal" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات هویتی
              </p>
            </button>
          </li>

          <li
            className={`min-w-[180px] rounded-t-[10px] ${
              activeTab === "additional" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue flex-shrink-0`}
          >
            <button
              type="button"
              onClick={() => onTabChange("additional")}
              className="w-full h-full cursor-pointer flex justify-center items-center px-3"
            >
              <p
                className={`text-[18px] whitespace-nowrap ${
                  activeTab === "additional" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات تکمیلی
              </p>
            </button>
          </li>

          <li
            className={`min-w-[180px] rounded-t-[10px] ${
              activeTab === "job" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue flex-shrink-0`}
          >
            <button
              type="button"
              onClick={() => onTabChange("job")}
              className="w-full h-full cursor-pointer flex justify-center items-center px-3"
            >
              <p
                className={`text-[18px] whitespace-nowrap ${
                  activeTab === "job" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات شغلی
              </p>
            </button>
          </li>

          <li
            className={`min-w-[180px] rounded-t-[10px] ${
              activeTab === "employment" ? "bg-mainBlue" : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue flex-shrink-0`}
          >
            <button
              type="button"
              onClick={() => onTabChange("employment")}
              className="w-full h-full cursor-pointer flex justify-center items-center px-3"
            >
              <p
                className={`text-[18px] whitespace-nowrap ${
                  activeTab === "employment" ? "text-white" : "text-mainBlue"
                } font-IRANYekanExtra`}
              >
                اطلاعات کاریابی
              </p>
            </button>
          </li>

          {isDakheli == false ? (
            <li
              className={`min-w-[180px] rounded-t-[10px] ${
                activeTab === "form" ? "bg-mainBlue" : "bg-lightLightBlue"
              } py-1 border-b-[2px] border-mainBlue flex-shrink-0`}
            >
              <button
                type="button"
                onClick={() => onTabChange("form")}
                className="w-full h-full cursor-pointer flex justify-center items-center px-3"
              >
                <p
                  className={`text-[18px] whitespace-nowrap ${
                    activeTab === "form" ? "text-white" : "text-mainBlue"
                  } font-IRANYekanExtra`}
                >
                  فرم تکمیلی
                </p>
              </button>
            </li>
          ) : null}

          <li
            className={`min-w-[180px] rounded-t-[10px] ${
              activeTab === "uploadDocuments"
                ? "bg-mainBlue"
                : "bg-lightLightBlue"
            } py-1 border-b-[2px] border-mainBlue flex-shrink-0`}
          >
            <button
              type="button"
              onClick={() => onTabChange("uploadDocuments")}
              className="w-full h-full cursor-pointer flex justify-center items-center px-3"
            >
              <p
                className={`text-[18px] whitespace-nowrap ${
                  activeTab === "uploadDocuments"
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
    </div>
  );
};

export default RequestInformationTopBar;
