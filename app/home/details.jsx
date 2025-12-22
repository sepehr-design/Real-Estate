"use client";

import {useEffect, useState} from "react";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";

export default function Details(props) {
    const [editModeOff, setEditModeOff] = useState(true);

    const [melks, setMelks] = useState({
        title: "",
        description: "",
        address: "",
        owner: "",
        area: 0,
        year: "",
        total_price: 0,
        floor: "",
        unit: "",
        rooms: "",
        type: "",
        has_elevator: false,
        has_parking: false,
        has_storage: false,
        attachments: [],
        contact:null,
    });
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [address, setAddress] = useState("");
    const [owner, setOwner] = useState("");
    const [area, setArea] = useState(0);
    const [year, setYear] = useState("");
    const [total_price, setTotalPrice] = useState(0);
    const [floor, setFloor] = useState("");
    const [unit, setUnit] = useState("");
    const [room, setRoom] = useState("");
    const [type, setType] = useState("");
    const [has_elevator, setHas_elevator] = useState(null);
    const [has_parking, setHas_parking] = useState(null);
    const [has_storage, setHas_storage] = useState(null);
    const [attachment, setAttachment] = useState([]);
    const [contact, setContact] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const myHeaders2 = new Headers();
        myHeaders2.append("Content-Type", "application/json");
        myHeaders2.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "GET",
            headers: myHeaders2,
            redirect: "follow",
        };

        handledFetch(
            "property/management/" + props.id,
            requestOptions,
            (res) => {
                console.log(res);
                setMelks(res);
                setLoading(false);
            }
        );
    }, [props.id]);

    const submitEditMode = (e) => {
        e.preventDefault();
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "PUT",
            headers: myHeaders,
            body: JSON.stringify(melks),
            redirect: "follow",
        };
        handledFetch(
            `property/management/${props.id}/`,
            requestOptions,
            (res) => {
                console.log(res);
                setEditModeOff(true);
            }
        );

    }

    const pricePerMN =
        melks.area && melks.total_price
            ? Math.round(melks.total_price / melks.area)
            : 0;

    const priceCon = (price = 0) =>
        price.toLocaleString("fa-IR");

    const pricePerM = priceCon(pricePerMN);
    const fullPrice = priceCon(melks.total_price);

    return (
        <div className="fixed inset-0 z-100 flex justify-center items-center w-screen h-screen">
            <div className="bg-white rounded-4xl w-4/5 h-4/5 flex flex-row relative z-20">
                <section className="w-1/2 h-full flex flex-col justify-evenly items-center">
                    <div className="py-2 px-5 bg-gray-300 rounded-3xl w-4/5 shadow-2xl flex flex-row gap-3">
                        <h2>تیتر :</h2>
                        <input defaultValue={melks.title} disabled={editModeOff} onChange={(e)=>setTitle(e.target.value)} className="w-7/10" style={editModeOff?{background:"transparent"}:{background:"white"}}/>
                    </div>

                    <div className="flex gap-5">
                        <div
                            onClick={() => {
                                if (editModeOff) return;

                                if(has_elevator===null){
                                    setHas_elevator(!melks.has_elevator);
                                }
                                else {
                                    setHas_elevator(!has_elevator);
                                }
                            }}
                            className={`${
                                melks.has_elevator ? "bg-green-500" : "bg-red-500"
                            } py-2 px-5 text-white rounded-4xl shadow-2xl ${editModeOff ? "" : "cursor-pointer"}`}
                        >
                            آسانسور : {melks.has_elevator ? "دارد" : "ندارد"}
                        </div>
                        <div
                            onClick={() => {
                                if (editModeOff) return;

                                setMelks(prev => ({
                                    ...prev,
                                    has_parking: !prev.has_parking,
                                }));
                            }}
                            className={`${melks.has_parking ? "bg-green-500" : "bg-red-500"} py-2 px-5 text-white rounded-4xl shadow-2xl ${editModeOff ? "" : "cursor-pointer"}`}>
                            پارکینگ : {melks.has_parking ? "دارد" : "ندارد"}
                        </div>
                        <div
                            onClick={() => {
                                if (editModeOff) return;

                                setMelks(prev => ({
                                    ...prev,
                                    has_storage: !prev.has_storage,
                                }));
                            }}
                            className={`${melks.has_storage ? "bg-green-500" : "bg-red-500"} py-2 px-5 text-white rounded-4xl shadow-2xl ${editModeOff ? "" : "cursor-pointer"}`}>
                            انبار : {melks.has_storage ? "دارد" : "ندارد"}
                        </div>
                    </div>

                    <div className="flex gap-5 w-full items-center justify-center">
                        <div className="w-2/5 py-2 px-4 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4 className="py-2">نوع :</h4>
                            {
                                editModeOff?(melks.type === "residental"
                                ? <div>مسکونی</div>
                                : melks.type === "office"
                                        ? <div>اداری</div>
                                    : melks.type === "commercial"
                                            ? <div>تجاری</div>
                                            :<div>صنعتی</div>):(
                                    <select
                                        onChange={e => setMelks(prev=>({
                                            ...prev,
                                            type: e.target.value
                                        }))}
                                        className="w-[100px] rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none "
                                        id={"type"} defaultValue={melks.type}>
                                        <option value={"residential"}>مسکونی</option>
                                        <option value={"office"}>اداری</option>
                                        <option value={"commercial"}>تجاری</option>
                                        <option value={"industrial"}>صنعتی</option>
                                    </select>
                                )}
                        </div>
                        <div className="w-1/3 py-2 px-4 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-1 justify-center items-center">
                            <h4>متراژ : </h4>
                            <input value={melks.area} disabled={editModeOff} onChange={(e)=>setMelks(prev => ({
                                ...prev,
                                area: e.target.value ,
                            }))} className="w-10 text-center p-2 rounded-full" style={editModeOff?{background:"transparent"}:{background:"white"}}/>
                            <h4> متر</h4>
                        </div>
                    </div>

                    <div className="flex gap-5">
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>اتاق : </h4>
                            <input value={melks.rooms} disabled={editModeOff} onChange={(e)=>setMelks(prev => ({
                                ...prev,
                                rooms: e.target.value ,
                            }))} className="w-10 text-center p-2 rounded-full" style={editModeOff?{background:"transparent"}:{background:"white"}}/>
                        </div>
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>طبقه : </h4>
                            <input value={melks.floor} disabled={editModeOff} onChange={(e)=>setMelks(prev => ({
                                ...prev,
                                floor: e.target.value ,
                            }))} className="w-10 text-center p-2 rounded-full" style={editModeOff?{background:"transparent"}:{background:"white"}}/>
                        </div>
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>واحد : </h4>
                            <input value={melks.unit} disabled={editModeOff} onChange={(e)=>setMelks(prev => ({
                                ...prev,
                                unit: e.target.value ,
                            }))} className="w-10 text-center p-2 rounded-full" style={editModeOff?{background:"transparent"}:{background:"white"}}/>
                        </div>
                    </div>

                    <div className="flex gap-5">
                        <div className="flex flex-col items-center py-2 px-5 bg-gray-300 rounded-3xl shadow-xl">
                            <h4>قیمت هر متر</h4>
                            <div>{pricePerM} تومان</div>
                        </div>
                        <div className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>قیمت کل</h4>
                            {
                                editModeOff?<div>{fullPrice} تومان</div>:(<input value={melks.total_price} disabled={editModeOff} onChange={(e)=>setMelks(prev => ({
                                    ...prev,
                                    total_price: e.target.value ,
                                }))} className="w-30 text-center p-2 rounded-full" style={editModeOff?{background:"transparent"}:{background:"white"}}/>)
                            }

                        </div>
                    </div>
                </section>

                <section className="w-1/2 h-full flex flex-col justify-evenly items-center">

                    <div className="w-full h-[30vh] flex flex-col items-center justify-center">
                        <div className="rounded-4xl h-7/10 w-full"></div>
                        <div className="rounded-4xl h-3/10 w-full bg-gray-300 shadow-2xl overflow-x-scroll"></div>
                    </div>
                    <div className="flex gap-5 w-full">
                        <h3>آدرس :</h3>
                        <p>{melks.address}</p>
                    </div>
                    <div className="flex gap-5 w-full">
                        <h3>توضیحات :</h3>
                        <p>{melks.description}</p>
                    </div>
                </section>

                <button
                    onClick={()=>setEditModeOff(false)}
                    className="absolute top-2 left-10 flex flex-row-reverse rounded-full py-2 px-6 text-white bg-primary items-center justify-center hover:bg-white hover:text-primary group">
                    <svg xmlns="http://www.w3.org/2000/svg" className=" group-hover:fill-primary" height="24px"
                         viewBox="0 -960 960 960" width="24px" fill="#ffffff">
                        <path
                            d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/>
                    </svg>
                    ویرایش
                </button>
                <button
                    className="absolute top-2 right-4 rounded-full size-10 flex justify-center items-center hover:!shadow-none"
                    onClick={() => props.setDetails(false)}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="hover:fill-red-500" height="32px"
                         viewBox="0 -960 960 960" width="32px" fill="#000000">
                        <path
                            d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                    </svg>
                </button>
                <button
                    onClick={submitEditMode}
                    className="absolute top-2 left-100 w-5 flex flex-row-reverse rounded-full py-2 px-6 text-white bg-primary items-center justify-center hover:bg-white hover:text-primary group">
                    <svg xmlns="http://www.w3.org/2000/svg" className=" group-hover:fill-primary" height="24px"
                         viewBox="0 -960 960 960" width="24px" fill="#ffffff">
                        <path
                            d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/>
                    </svg>
                    ثبت
                </button>
            </div>

            <div
                className="absolute inset-0 bg-black/50"
                onClick={() => props.setDetails(false)}
            ></div>
        </div>
    );
}