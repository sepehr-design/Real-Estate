"use client"

import {useEffect, useState} from "react";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";

export default function Details(props){
    const [melks, setMelks] = useState([]);
    useEffect(()=>{
            const myHeaders2 = new Headers();
            myHeaders2.append("Content-Type", "application/json");
            myHeaders2.append("Authorization", getCookie("accessToken"));

            const requestOptions = {
                method: "GET",
                headers: myHeaders2,
                redirect: "follow",
            };

            handledFetch("property/management/"+props.id, requestOptions,(res)=>{
                console.log(res);
                setMelks(res);
            })
        }
    ,[props.id])

    let pricePerMN = melks.total_price/melks.area;
    pricePerMN = Math.round(pricePerMN);
    const priceCon = (price=0) => {
        let flag = false;
        let stringPrice = price.toString();
        let finalPrice ="";
        for (let i = stringPrice.length - 1; i >= 0; i--){
            if (flag){
                finalPrice =   stringPrice[i] + "," + finalPrice ;
                flag = false;
            }else {
                finalPrice = stringPrice[i] + finalPrice;
            }
            if((stringPrice.length-i)%3===0) flag = true;
        }
        return finalPrice;
    }
    const pricePerM = priceCon(pricePerMN)
    const fullPrice = priceCon(melks.total_price)
    return (
        <div className="absolute inset-0 z-[100] flex justify-center items-center w-[100vw] h-[100vh]">
            <div className="bg-white rounded-4xl w-4/5 h-4/5 flex flex-row relative z-20" >
                <section className="w-1/2 h-full flex flex-col justify-evenly items-center">
                    <div className="py-2 px-5 bg-gray-300 rounded-3xl w-4/5 shadow-2xl">
                        <h2>تیتر : {melks.title}</h2>
                    </div>
                    <div className="flex flex-row justify-between items-center gap-5">
                        <div className={(melks.has_elevator? "bg-green-500" : "bg-red-500")+" shadow-2xl py-2 px-5 rounded-4xl"}>آسانسور : {melks.has_elevator?"دارد":"ندارد"}</div>
                        <div className={(melks.has_parking? "bg-green-500" : "bg-red-500")+" shadow-2xl py-2 px-5 rounded-4xl"}>پارکینگ : {melks.has_parking?"دارد":"ندارد"}</div>
                        <div className={(melks.has_storage? "bg-green-500" : "bg-red-500")+" shadow-2xl py-2 px-5 rounded-4xl"}>انبار : {melks.has_storage?"دارد":"ندارد"}</div>
                    </div>
                    <div className="flex flex-row justify-between items-center gap-5">
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl">نوع : {melks.type==="residental"?"مسکونی":melks.type==="office"?"اداری":melks.type==="commercial"?"تجاری":"صنعتی"}</div>
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl">متراژ : {melks.area} متر </div>
                    </div>
                    <div className="flex flex-row justify-evenly items-center gap-5 w-full">
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl">تعداد اتاق : {melks.rooms}</div>
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl">طبقه : {melks.floor}</div>
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl">واحد : {melks.unit}</div>
                    </div>

                    <div className="flex flex-row justify-evenly items-center gap-5 w-full">
                        <div className="flex flex-col items-center gap-1 py-2 px-5 bg-gray-300 rounded-3xl min-w-3/7 shadow-xl">
                            <h4>قیمت هر متر : </h4>
                            <div>{pricePerM} تومان </div>
                        </div>
                        <div className="flex flex-col items-center gap-1 py-2 px-5 bg-gray-300 rounded-3xl min-w-3/7 shadow-xl">
                            <h4>قیمت کل : </h4>
                            <div>{fullPrice} تومان </div>
                        </div>


                    </div>
                </section>
                <section className="w-1/2 h-full flex flex-col justify-evenly items-center">
                    <div className="w-full h-[30vh] flex flex-col items-center justify-center">
                        <div className="rounded-4xl h-7/10 w-full"></div>
                        <div className="rounded-4xl h-3/10 w-full bg-gray-300 shadow-2xl overflow-x-scroll"></div>
                    </div>
                </section>
                <button className="absolute top-3 right-3" onClick={()=>props.setDetails(false)}>X</button>

            </div>
            <div className="w-full h-full bg-black/50 absolute" onClick={()=>props.setDetails(false)}></div>
        </div>
    )
}