
import defaultImage from "@/app/assets/default-image.jpg"
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";
import {useState} from "react";
import Details from "@/app/home/details";
import {serverAddress} from "@/app/utility/handledfetch";
import Swal from "sweetalert2";

export default function Melk(props) {
    const [deleted, setDeleted] = useState(false);
    const images = () => {
        if (props.melk.attachments?.length > 0) {
            const attach = [];
            const length = () => {
                if (props.melk.attachments?.length < 5) {
                    return props.melk.attachments?.length
                } else {
                    return 5
                }
            }
            for (let i = 0; i < length(); i++) {
                const cleanServerAddress = serverAddress.replace(/\/$/, '');

                attach.push(cleanServerAddress + props.melk.attachments[i].attach);

            }

            if (Array.isArray(attach)) return attach;
            return [attach];
        } else return [defaultImage.src];
    }
    const minPage = 1;
    const [details, setDetails] = useState(false);
    const [selectedImg, setSelectedImg] = useState(0);
    const priceCon = (price = 0) =>
        Number(price || 0).toLocaleString("fa-IR");

    const pricePerMN =
        props.melk?.area > 0
            ? Math.round(props.melk.total_price / props.melk.area)
            : 0;

    const pricePerM = priceCon(pricePerMN);
    const fullPrice = priceCon(props.melk?.total_price);
    const deletePost = (e) => {
        e.preventDefault();
        Swal.fire({
            icon: "info",
            title: "آیا میخواهید این ملک را حذف کنید؟",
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

                handledFetch("property/management/" + props.id, requestOptions, (res) => {

                }).then(
                    (res) => {
                        Swal.fire({
                            title: "ملک با موفقیت حذف شد",
                            icon: "success",
                            confirmButtonColor: "#3085d6",
                            confirmButtonText: "تایید"
                        }).then((result) => {
                            if (result.isConfirmed) {
                                setDeleted(true);
                            }
                        });
                    }
                )
            }
        });

    }
    return (
        <div style={deleted?{display:"none"}:{display:"flex"}}
            className="min-w-[200px] max-w-[400px] py-2 flex flex-col  justify-start bg-white rounded-2xl shadow-2xl overflow-hidden">
            {

                details ? <Details id={props.id} setDetails={setDetails}/> : null

            }
            <div className=" h-[30px] w-full bg-white opacity-50 z-10 text-center">{props.melk.title}</div>

            <div className="flex flex-row ">
                <div className=" h-[20px] w-1/2 bg-white opacity-50 relative">
                    {

                        images().map((image, index) => {
                            return (
                                <div onClick={() => setSelectedImg(index)} style={{
                                    width: `${(((index + 1) / 6) * 100)+10}%`,
                                    zIndex: 10 - index
                                }}
                                     className={"h-full hover:scale-x-115 rounded-tl-[60px] absolute top-0 shadow-xl cursor-pointer " + (selectedImg === index ? "bg-primary " : "bg-gray-300 border-l border-white hover:bg-secondary")}
                                     key={index}></div>
                            )
                        })

                    }
                </div>
                <div className=" h-[20px] w-1/2 bg-white opacity-50">
                    <div>{props.melk.location}</div>
                    <div>{props.melk.time}</div>
                </div>
            </div>
            <div style={{backgroundImage: `url(${images()[selectedImg]})`}}
                 className={"relative overflow-hidden flex flex-row justify-between h-[150px] w-full bg-cover bg-center bg-no-repeat rounded-tl-3xl z-20"}>


                <div
                    className="absolute right-0 h-[150px] w-[30px] flex items-center justify-center hover:bg-white/50 cursor-pointer transition-all"
                    onClick={() => setSelectedImg(prev => Math.max(prev - 1, 0))}
                >
                    ▶
                </div>

                <div
                    className="absolute left-0 h-[150px] w-[30px] flex items-center justify-center hover:bg-white/50 cursor-pointer transition-all"
                    onClick={() => setSelectedImg(prev => Math.min(prev + 1, images().length - 1))}
                >
                    ◀
                </div>

            </div>


            <div className="flex w-full h-[50px] flex-row items-center justify-evenly bg-gray-200 shadow-[inset_0_0_4px_rgba(0,0,0,0.6)]">
                <div className="basis-1/3 text-center border-l">{props.melk.area} متر</div>
                <div className="basis-1/3 text-center border-l">{props.melk.rooms} اتاق</div>
                <div className="flex items-center flex-col basis-1/3">
                    <span className="text-[8px]">متری</span>
                    <span>{pricePerM}</span>
                    <span className="text-[8px]">تومان</span>
                </div>
            </div>
            <div>
                {/*<div>{props.melk.address}</div>*/}
                <div>
                    <div>{props.melk.year} سال ساخت</div>
                    <div>{props.melk.type}</div>
                </div>
                <div>{fullPrice} تومان</div>
                <div>{props.melk.owner}</div>
            </div>

            <div className="flex items-center justify-evenly flex-row">
                <button className="cursor-pointer rounded-full size-12 hover:bg-primary hover:shadow-none! flex items-center justify-center transition-all group" onClick={() => setDetails(true)}><svg xmlns="http://www.w3.org/2000/svg" className="group-hover:fill-white transition-all" height="36px" viewBox="0 -960 960 960" width="36px" fill="#00bcd4"><path d="M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg></button>
                <button className="cursor-pointer rounded-full size-12 hover:bg-red-400 hover:shadow-none! flex items-center justify-center transition-all group"><svg xmlns="http://www.w3.org/2000/svg" className="fill-red-400 group-hover:fill-white transition-all" height="36px" viewBox="0 -960 960 960" width="36px"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg></button>
                <button className="cursor-pointer rounded-full size-12 hover:bg-red-600 hover:shadow-none! flex items-center justify-center transition-all group" onClick={deletePost}><svg xmlns="http://www.w3.org/2000/svg" className="fill-red-600 group-hover:fill-white transition-all" height="36px" viewBox="0 -960 960 960" width="36px"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>
            </div>

        </div>
    )
}