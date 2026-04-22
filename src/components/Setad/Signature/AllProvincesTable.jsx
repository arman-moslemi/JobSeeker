import React from "react";
import { MainTable2 } from "../../../components";
import { provinceRowsMock } from "./ProvinceTable";

import GreenOk from "../../../assets/icons/UserIcon/GreenOk";
import RedCross from "../../../assets/icons/UserIcon/RedCross";
import YellowPencil from "../../../assets/icons/UserIcon/YellowPencil";
import Block from "../../../assets/icons/UserIcon/Block";
import Download from "../../../assets/icons/UserIcon/Download";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Trash from "../../../assets/icons/UserIcon/Trash";

// اگر mapData رو از والد می‌فرستی، فعلاً نیازی نیست; فقط برای آینده نگهش می‌داریم
const AllProvincesTable = ({ mapData }) => {
  // همه ردیف‌های همه استان‌ها رو در یک آرایه یکی می‌کنیم
  const rows = Object.values(provinceRowsMock).flat();

  const columns = [
    {
      name: "row",
      title: (
        <div className="w-full flex justify-start">
          <p>ردیف</p>
        </div>
      ),
    },
    {
      name: "province",
      title: (
        <div className="w-full flex justify-start">
          <p>استان</p>
        </div>
      ),
    },
    {
      name: "firstName",
      title: (
        <div className="w-full flex justify-start">
          <p>نام مدیر</p>
        </div>
      ),
    },
    {
      name: "lastName",
      title: (
        <div className="w-full flex justify-start">
          <p>نام خانوادگی مدیر</p>
        </div>
      ),
    },
    {
      name: "managerTitle",
      title: (
        <div className="w-full flex justify-center">
          <p>سمت مدیر</p>
        </div>
      ),
    },
    {
      name: "signatureStatus",
      title: (
        <div className="w-full flex justify-center">
          <p>وضعیت</p>
        </div>
      ),
    },
    {
      name: "operation",
      title: (
        <div className="w-full flex justify-center">
          <p>عملیات</p>
        </div>
      ),
    },
  ];

  const data = rows.map((item, index) => {
    // آیکون وضعیت بر اساس متن
    let statusIcon = null;
    if (item.signatureStatus === "فعال") {
      statusIcon = <GreenOk />;
    } else{
      statusIcon = <RedCross />;
    } 

    return {
      row: (
        <div className="w-full flex justify-start">
          <p>{index + 1}</p>
        </div>
      ),
      province: (
        <div className="w-full flex justify-start">
          <p>{item.province}</p>
        </div>
      ),
      firstName: (
        <div className="w-full flex justify-start">
          <p>{item.firstName}</p>
        </div>
      ),
      lastName: (
        <div className="w-full flex justify-start">
          <p>{item.lastName}</p>
        </div>
      ),
      managerTitle: (
        <div className="w-full flex justify-center text-center">
          <p>{item.managerTitle}</p>
        </div>
      ),
      signatureStatus: (
        <div className="w-full flex justify-center items-center">
          {statusIcon}
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center gap-2">
          <button className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center">
            <Eye color={"#F6AE2D"} />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-lightBlue flex justify-center items-center">
            <Download />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-[#E5E5E5] flex justify-center items-center">
            <Block />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-lightYellow flex justify-center items-center">
            <YellowPencil />
          </button>
     
          <button className="w-[40px] h-[40px] rounded-full bg-lightRed flex justify-center items-center">
            <Trash />
          </button>
        
          
        </div>
      ),
    };
  });

  return (
    <div className="w-full mt-6">
    
      <MainTable2 data={data} columns={columns} />
    </div>
  );
};

export default AllProvincesTable;
