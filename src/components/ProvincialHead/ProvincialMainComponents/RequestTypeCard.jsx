
import { Link } from "react-router-dom";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

const RequestTypeCard = ({ mainRole, statusTitle, total, statusCode,ostanCode }) => {
  return (
    <Link
      to={mainRole === "security" ? `/security/request/${statusCode}` : mainRole === "daryayi" ? `/daryayi/request/${statusCode}` : mainRole === "admin" ? `/admin/request/${statusCode}/${ostanCode}` : `/provincial/request/${statusCode}`}
      state={{ statusTitle }}
      className="block bg-[#F8F8F8] rounded-[16px] px-6 py-4 shadow-sm hover:shadow-md transition-all"
    >
      <div className="flex justify-between items-center gap-4">
        <div className="bg-lightYellow y408:hidden rounded-full p-2 h-[60px] w-[60px] flex justify-center items-center">
          <Analysis color="#F6AE2D" />
        </div>
        <div className="flex-1">
          <p className="text-[16px] font-IRANYekanExtra text-black leading-7">
            {statusTitle}
          </p>

          <p className="mt-2 text-[14px] text-black font-IRANYekanBold">
            تعداد : {total} عدد
          </p>
        </div>


      </div>
    </Link>
  );
};

export default RequestTypeCard;
