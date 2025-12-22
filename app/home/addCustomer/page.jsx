"use client"

import {useAuth} from "@/app/home/AuthContext";
import Loading from "@/app/loading";
import LoginError from "@/app/home/loginError";
import Sidebar from "@/app/home/sidebar";
import {useEffect, useState} from "react";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";
import Customer from "@/app/home/addCustomer/customer";
import plus from "@/app/assets/add_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import Image from "next/image";

export default function AddCustomer() {
    const {isLoggedIn , loading} = useAuth();
    const [loadingCus, setLoadingCus] = useState(true);
    const [customers, setCustomers] = useState([""]);
    const [addCustomerPage, setAddCustomerPage] = useState(false);
    const [customerInfo, setCustomerInfo] = useState({
        first_name: "",
        last_name: "",
        phone_number1: "",
        phone_number2: "",
        phone_number3: "",
        description: "",
    });
    const addCustomer = (e)=>{
        e.preventDefault();
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: JSON.stringify({
               customer: customerInfo
            }),
            redirect: "follow",
        };

        handledFetch("accounts/customer", requestOptions,(res)=>{
            console.log(res);
        })
    }
    useEffect(() => {
        const myHeaders2 = new Headers();
        myHeaders2.append("Content-Type", "application/json");
        myHeaders2.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "GET",
            headers: myHeaders2,
            redirect: "follow",
        };

        handledFetch("accounts/customer", requestOptions,(res)=>{
            console.log(res);
            setCustomers(res.customers);

        })

            .finally(() => setLoadingCus(false));
    }, []);

    if (loadingCus)  return <Loading />;
    return(
        <div className="flex flex-col items-center justify-center h-[180vh] sm:h-[100vh] w-[100vw] login-page">
            {
                loading ? <Loading/> :
                    isLoggedIn ? (
                        <div className="w-[100vw] min-h-[100vh] h-full">
                            <Sidebar/>
                            <div className="w-[calc(100%-5px)] sm:w-[calc(100%-50px)] h-full not-sm:mt-[20px] sm:mr-[50px] flex flex-col gap-5 justify-center items-center">
                                <div className="bg-white w-3/5 h-4/5 flex flex-col gap-4 p-4 rounded-3xl relative ">
                                    <div className="w-full flex flex-row justify-evenly">
                                        <div className="w-1/3 flex flex-row justify-center">نام و نام خانوادگی مشتری</div>
                                        <div className="w-1/3 flex flex-row justify-center">شماره تماس</div>
                                        <div className="w-1/3 flex flex-row justify-center">تغییرات</div>
                                    </div>
                                    <button className="absolute bottom-5 left-5 p-3 rounded-full bg-secondary/90 z-10" onClick={()=>setAddCustomerPage(true)}><Image width={40} src={plus} alt={"plus"}/></button>
                                    <div className="overflow-y-scroll flex flex-col gap-4 p-4">
                                    {
                                        customers.length > 0 ? customers.map((customer, index) => (
                                            <Customer key={index} {...customer} />
                                        )):(<div>
                                            no customers found...
                                        </div>)
                                    }
                                    </div>
                                    <div style={addCustomerPage?{display:"flex"}:{display:"none"}} className="inset-0 z-[100] justify-center items-center w-[100vw] h-[100vh] fixed">
                                            <div className="size-full bg-black/80 absolute z-10 " onClick={()=>setAddCustomerPage(false)}></div>
                                            <form onSubmit={addCustomer} className="w-3/5 h-3/5 flex flex-col items-center justify-evenly bg-white rounded-4xl z-20 relative">
                                                <div className="p-3 rounded-full absolute right-5 top-5 cursor-pointer" onClick={()=>setAddCustomerPage(false)}>X</div>
                                                <h2 className="font-bold ">اضافه کردن مشتری</h2>
                                                <div className="w-full flex flex-row justify-evenly">
                                                    <label htmlFor={"firstName"}>نام : </label>
                                                    <input id={"firstName"} onChange={e=>setCustomerInfo({...customerInfo,first_name:e.target.value})} className="w-1/3 rounded-full px-2 py-1 focus:border-secondary text-center" required/>
                                                    <label htmlFor={"lastName"}>نام خانوادگی : </label>
                                                    <input id={"lastName"} onChange={e=>setCustomerInfo({...customerInfo,last_name:e.target.value})} className="w-1/3 rounded-full px-1 py-0.5 focus:border-secondary text-center" required/>

                                                </div>
                                                <div className="w-full flex flex-row justify-evenly">
                                                    <input placeholder={"شماره تلفن اول"} maxLength={13} minLength={11} type={"number"} onChange={e=>setCustomerInfo({...customerInfo,phone_number1:e.target.value})} className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center" required/>
                                                    <input placeholder={"شماره تلفن دوم"} maxLength={13} minLength={11} type={"number"} onChange={e=>setCustomerInfo({...customerInfo,phone_number2:e.target.value})} className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"/>
                                                    <input placeholder={"شماره تلفن سوم"} maxLength={13} minLength={11} type={"number"} onChange={e=>setCustomerInfo({...customerInfo,phone_number3:e.target.value})} className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"/>
                                                </div>
                                                <label htmlFor={"des"}>توضیحات : </label>
                                                <textarea onChange={e=>setCustomerInfo({...customerInfo,description:e.target.value})} className="w-4/5 bg-[#F0F0F0] rounded-4xl max-h-[100px]" id={"des"}/>
                                                <button type={"submit"} className="bg-secondary rounded-4xl px-4 py-2 text-white">اضافه کردن</button>
                                            </form>

                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : <LoginError/>
            }
        </div>
    )
}