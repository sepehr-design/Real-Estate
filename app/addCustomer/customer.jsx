"use client"

import down from  "@/app/assets/keyboard_arrow_down_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import {useState} from "react";
import Image from "next/image";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";


export default function Customer(props) {
    const [moreInfo, setMoreInfo] = useState(false)
    const deleteCustomer = (e) => {
        e.preventDefault()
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
    return (
        <div className="flex flex-col justify-center items-center gap-1 ">
            <div className="w-full flex flex-row justify-evenly bg-gray-300 rounded-2xl p-2 relative">
                <div style={moreInfo?{transform:'rotate(180deg)'}: {}} className="absolute right-2 cursor-pointer transition-all" onClick={() => setMoreInfo(!moreInfo)}><Image src={down} alt={"down"} width={25}/></div>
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
                    <button>edit</button>
                    <button onClick={deleteCustomer}>delete</button>
                </div>

            </div>
            <div style={moreInfo?{display:"flex"}:{display:"none"}} className="bg-gray-300 w-full rounded-2xl p-2 transition-all">
                <p>{props.description}</p>
            </div>

        </div>
    )
}