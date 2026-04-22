import { MainAlert,AddOldAgencyForm} from "../../../components";
import {useState} from "react";
import AlertIcon from "../../../assets/icons/UserIcon/Alert";
const typeList = [
    {
        id: 1,
        name: 'حقیقی'
    }, {
        id: 2,
        name: 'حقوقی'
    }
]
const AddOldAgency = () => {
    const [type,
        setType] = useState("all");

    return (
        <div className="w-full px-[23px] pt-[57px] pb-[70px]">
            <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">
                <MainAlert
                    type="error"
                    message="تکمیل تمامی اقلام اطلاعاتی زیر اجباری است!"
                    icon={< AlertIcon />}/>
              <AddOldAgencyForm/>
            </div>
        </div>
    )
}

export default AddOldAgency;