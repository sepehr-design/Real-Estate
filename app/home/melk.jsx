import Image from "next/image";
import defaultImage from "@/app/assets/default-image.jpg"
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";
import {useState} from "react";
import Details from "@/app/home/details";

export default function Melk(props) {
    const [maxLength,setMaxLength] = useState(1) ;
    const [deleted, setDeleted] = useState(false);
    const images = () => {
        if (props.melk.attachments?.length > 0) {
            const attach = [];
            const length = () => {
                if (props.melk.attachments?.length < 5) {
                    // setMaxLength(props.melk.attachments?.length)
                    return props.melk.attachments?.length
                } else {
                    // setMaxLength(5)
                    return 5
                }
            }
            console.log(props.melk.attachments?.length)
            for (let i = 0; i < length(); i++) {
                console.log(props.melk.attachments[i].attach)
                attach.push(props.melk.attachments[i].attach)
            }

            if (Array.isArray(attach)) return attach;
            return [attach];
        } else return [defaultImage.src];
    }
    const minPage = 1;
    const [details, setDetails] = useState(false);
    const [selectedImg, setSelectedImg] = useState(0);
    console.log("image : " + images())
    let pricePerMN = props.melk.total_price / props.melk.area;
    pricePerMN = Math.round(pricePerMN);
    const priceCon = (price) => {
        let flag = false;
        let stringPrice = price.toString();
        let finalPrice = "";
        for (let i = stringPrice.length - 1; i >= 0; i--) {
            if (flag) {
                finalPrice = stringPrice[i] + "," + finalPrice;
                flag = false;
            } else {
                finalPrice = stringPrice[i] + finalPrice;
            }
            if ((stringPrice.length - i) % 3 === 0) flag = true;
        }
        return finalPrice;
    }
    const pricePerM = priceCon(pricePerMN)
    const fullPrice = priceCon(props.melk.total_price)
    const deletePost = (e) => {
        e.preventDefault();
        setDeleted(true);
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "DELETE",
            headers: myHeaders,
            redirect: "follow",
        };

        handledFetch("property/management/" + props.id, requestOptions, (res) => {
            console.log(res);


        })
    }
    const handlePlus = ()=>{
        setSelectedImg(Math.min(selectedImg +1,maxLength));
    }
    const handleMin = ()=>{
        setSelectedImg(Math.max(selectedImg - 1,minPage));
    }
    return (
        <div style={deleted?{display:"none"}:{display:"flex"}}
            className="min-w-[200px] h-[350px] flex flex-col  justify-between bg-white rounded-2xl shadow-2xl overflow-hidden w-[24%]">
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
                                     className={"h-full hover:scale-x-115 rounded-tl-[60px] absolute top-0 shadow-xl cursor-pointer " + (selectedImg === index ? "bg-primary " : "bg-gray-300 border-l border-white ")}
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
                 className={"relative overflow-hidden flex flex-row justify-between h-[150px] w-full bg-cover bg-center bg-no-repeat rounded-br-3xl rounded-tl-3xl z-20"}>


                <div className="absolute right-0 h-[40px] w-[40px]"></div>
                <div className="absolute left-0 h-[40px] w-[40px]"></div>

            </div>


            <div className="flex w-full h-[50px] flex-row items-center justify-evenly">
                <div className="basis-1/3 text-center">{props.melk.area} متر</div>
                <div className="basis-1/3 text-center">{props.melk.rooms} اتاق</div>
                <div className="flex items-center flex-col basis-1/3">
                    <span className="text-[8px]">متری</span>
                    <span>{pricePerM}</span>
                    <span className="text-[8px]">تومان</span>
                </div>
            </div>
            <div>
                <div>{props.melk.address}</div>
                <div>
                    <div>{props.melk.year} سال ساخت</div>
                    <div>{props.melk.type}</div>
                </div>
                <div>{fullPrice} تومان</div>
                <div>{props.melk.owner}</div>
            </div>

            <div>
                <button onClick={() => setDetails(true)}>more info</button>
                <button>add to fav</button>
                <button onClick={deletePost}>delete melk</button>
            </div>

        </div>
    )
}