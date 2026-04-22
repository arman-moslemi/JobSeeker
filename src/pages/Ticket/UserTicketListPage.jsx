

import { UserTicketList } from "../../components";
import Cookies from 'universal-cookie';
import { useState,useEffect } from "react";
import { useNavigate} from "react-router-dom";

const UserTicketListPage = () =>{
  let navigate = useNavigate();

    // useEffect(() => {
     
    //      auth();
    //    }, []);
       const auth = async () => {
         const cookies = new Cookies();
         var token = cookies.get('token');
         console.log(token)
         if (!token) {
           navigate("/");
           // GetData()
     
         } else {
           if (cookies.get('Role') != "User" ) {
            
            navigate("/");
     
           }
         }
       }
  return(
    <>
    <UserTicketList/>
    </>
  )
}

export default UserTicketListPage;