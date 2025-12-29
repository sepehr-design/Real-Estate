"use client"

import down from "@/app/assets/keyboard_arrow_down_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import {useState} from "react";
import Image from "next/image";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";
import edit from "@/app/assets/edit_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import deletePost from "@/app/assets/delete_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import Swal from "sweetalert2";


export default function Customer(props) {
    const [moreInfo, setMoreInfo] = useState(false)
    const [editMode, setEditMode] = useState(false)
    const [customerInfo, setCustomerInfo] = useState({
        first_name: props.first_name,
        last_name: props.last_name,
        phone_number1: props.phone_number1,
        phone_number2: props.phone_number2,
        phone_number3: props.phone_number3,
        description: props.description,
    });
    const deleteCustomer = (e) => {
        e.preventDefault()
        Swal.fire({
            icon: "info",
            title: "آیا میخواهید این مشتری را حذف کنید؟",
            showDenyButton: true,
            denyButtonText: `حذف`,
            confirmButtonText: "انصراف",

        }).then((result) => {
            if (result.isDenied) {
                const myHeaders = new Headers();
                myHeaders.append("Content-Type", "application/json");
                myHeaders.append("Authorization", getCookie("accessToken"));

                const requestOptions = {
                    method: "DELETE",
                    headers: myHeaders,
                    redirect: "follow",
                };

                handledFetch("accounts/customer/"+props.phone_number1, requestOptions,(res)=>{
                    console.log(res);
                })
            }
        })
    }
    const editCustomer = (e) => {
        console.log(customerInfo)
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "PUT",
            headers: myHeaders,
            body: JSON.stringify({
                customer: customerInfo,
            }),
            redirect: "follow",
        };

        handledFetch("accounts/customer/"+props.phone_number1, requestOptions,(res)=>{
            console.log(res);
            Swal.fire("تغییرات با موفقیت انجام شد", "", "success");
        })
    }
    return (
        <div className="flex flex-col justify-center items-center gap-1 ">
            <div className="w-full flex flex-row justify-evenly bg-gray-300 rounded-2xl p-2 relative">
                <div style={moreInfo?{transform:'rotate(180deg)'}: {}} className="absolute top-3.5 hover:shadow-[0_0_10px_#000_inset] rounded-full right-2 cursor-pointer transition-all" onClick={() => setMoreInfo(!moreInfo)}><Image src={down} alt={"down"} width={25}/></div>
                <div className="w-1/3 flex flex-row justify-center border-l-2 border-white gap-1" onClick={() => setMoreInfo(!moreInfo)}>
                    <h3>{props.first_name}</h3>
                    <h3>{props.last_name}</h3>
                </div>
                <div className="w-1/3 flex justify-center border-l-2 border-white phone">
                    <div>{props.phone_number1}</div>
                    <div>{props.phone_number2}</div>
                    <div>{props.phone_number3}</div>
                </div>
                <div className="w-1/3 flex flex-row justify-evenly">
                    <button className="rounded-2xl p-1.5" onClick={()=>setEditMode(true)}><Image src={edit} alt="edit"/></button>
                    <button className="rounded-2xl p-1.5" onClick={deleteCustomer}><Image src={deletePost} alt="delete"/></button>
                </div>

            </div>
            <div style={moreInfo?{display:"flex"}:{display:"none"}} className="bg-gray-300 w-full rounded-2xl p-2 transition-all">
                <p>{props.description}</p>
            </div>
            <div style={editMode?{display:"flex"}:{display:"none"}} className="inset-0 z-[100] justify-center items-center w-[100vw] h-[100vh] fixed">
                <div className="size-full bg-black/80 absolute z-10 " onClick={()=>setEditMode(false)}></div>
                <form onSubmit={editCustomer} className="w-3/5 h-3/5 flex flex-col items-center justify-evenly bg-white rounded-4xl z-20 relative">
                    <div className="p-3 rounded-full absolute right-5 top-5 cursor-pointer" onClick={()=>setEditMode(false)}>X</div>
                    <h2 className="font-bold ">اضافه کردن مشتری</h2>
                    <div className="w-full flex flex-row justify-evenly">
                        <label htmlFor={"firstName"}>نام : </label>
                        <input id={"firstName"} defaultValue={props.first_name} onChange={e=>setCustomerInfo({...customerInfo,first_name:e.target.value})} className="w-1/3 rounded-full px-2 py-1 focus:border-secondary text-center" required/>
                        <label htmlFor={"lastName"}>نام خانوادگی : </label>
                        <input id={"lastName"} defaultValue={props.last_name} onChange={e=>setCustomerInfo({...customerInfo,last_name:e.target.value})} className="w-1/3 rounded-full px-1 py-0.5 focus:border-secondary text-center" required/>

                    </div>
                    <div className="w-full flex flex-row justify-evenly">
                        <input id="phone1"  defaultValue={props.phone_number1} placeholder={"شماره تلفن اول"} maxLength={13} minLength={11} type={"text"} inputMode={"numeric"} onChange={e=>setCustomerInfo({...customerInfo,phone_number1:e.target.value})} className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center" disabled required/>
                        <input id="phone2" defaultValue={props.phone_number2??""} placeholder={"شماره تلفن دوم"} maxLength={13} minLength={11} type={"text"} inputMode={"numeric"} onChange={e=>setCustomerInfo({...customerInfo,phone_number2:e.target.value})} className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"/>
                        <input id="phone3" defaultValue={props.phone_number3??""} placeholder={"شماره تلفن سوم"} maxLength={13} minLength={11} type={"text"} inputMode={"numeric"} onChange={e=>setCustomerInfo({...customerInfo,phone_number3:e.target.value})} className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"/>
                    </div>
                    <label htmlFor={"des"}>توضیحات : </label>
                    <textarea defaultValue={props.description??""} onChange={e=>setCustomerInfo({...customerInfo,description:e.target.value})} className="w-4/5 bg-[#F0F0F0] rounded-4xl max-h-[100px]" id={"des"}/>
                    <button type={"submit"} className="bg-secondary rounded-4xl px-4 py-2 text-white">تغییر دادن</button>
                </form>

            </div>

        </div>
    )
}