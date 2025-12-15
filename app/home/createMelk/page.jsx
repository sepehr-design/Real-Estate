"use client"
import Sidebar from "@/app/home/sidebar";
import Loading from "@/app/loading";
import LoginError from "@/app/home/loginError";
import {useAuth} from "@/app/home/AuthContext";
import {useState} from "react";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";


export default function CreateMelk() {
    const {isLoggedIn , loading} = useAuth();
    const [information, setInformation] = useState({
        title: "",
        description: "",
        address: "",
        owner: "",
        area:"",
        year:"",
        total_price: "",
        floor:"",
        unit:"",
        rooms:"",
        type:"",
        has_elevator:false,
        has_parking:false,
        has_storage:false,

    });
    const [pictuer, setPictuer] = useState({});

    const submit = (e) => {
        e.preventDefault();
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", getCookie("accessToken"));
        let picId = null;
        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: JSON.stringify({
                property_info:information
            }),
            redirect: "follow",
        };
        const requestOptionsPic = {
            method: "POST",
            headers: myHeaders,
            body: JSON.stringify({

            }),
            redirect: "follow",
        }

        handledFetch("property/management/", requestOptions,(res)=>{
            console.log(res);
            picId = res.id;
            if (picId!==null){
                handledFetch("property/management/"+picId,requestOptionsPic,(res)=>{})
            }
        })
    }


    return (
        <div className="flex flex-col items-center justify-center h-[180vh] sm:h-[100vh] w-[100vw] login-page">
            {
                loading ? <Loading/> :
                    isLoggedIn ? (
                        <div className="w-[100vw] min-h-[100vh] h-full">
                            <Sidebar/>
                            <div
                                className="w-[calc(100%-5px)] sm:w-[calc(100%-50px)] h-full not-sm:mt-[20px] sm:mr-[50px] flex flex-col gap-5 justify-center items-center">
                                <form
                                    onSubmit={submit}
                                    className="w-9/10 h-9/10 rounded-4xl bg-white shadow-2xl flex flex-col sm:flex-row justify-center items-start flex-wrap">
                                    <section
                                        className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                                        <input id={"title"}
                                               onChange={e => setInformation({...information, title: e.target.value})}
                                               maxLength={50}
                                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                               type={"text"} placeholder="سرتیتر را وارد کنید"/>
                                        <div className="flex flex-row w-full justify-evenly items-center gap-2">
                                            <select
                                                onChange={e => setInformation({...information, type: e.target.value})}
                                                className="w-[125px] rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                                id={"type"} defaultValue="">
                                                <option disabled value="">نوع کاربری</option>
                                                <option value={"residential"}>مسکونی</option>
                                                <option value={"office"}>اداری</option>
                                                <option value={"commercial"}>تجاری</option>
                                                <option value={"industrial"}>صنعتی</option>
                                            </select>
                                            {/*<select*/}
                                            {/*    className="w-[125px] rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"*/}
                                            {/*    defaultValue="">*/}
                                            {/*    <option disabled value="">نوع آگهی</option>*/}
                                            {/*    <option value={"sale"}>فروشی</option>*/}
                                            {/*    <option value={"rent"}>اجاری</option>*/}
                                            {/*</select>*/}
                                        </div>


                                        <div className="flex justify-evenly gap-2">
                                            <input id={"area"}
                                                   onChange={e => setInformation({...information, area: e.target.value})}
                                                   className="w-1/3 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="متراژ"/>
                                            <input type="text" id="year"
                                                   onChange={e => setInformation({...information, year: e.target.value})}
                                                   className="w-1/3 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   name="year" maxLength="4" min="0" max="9999" step="1"
                                                   placeholder="سال ساخت" pattern="[0-9]{4}" required/>
                                        </div>

                                        <input id={"totalPrice"}
                                               onChange={e => setInformation({...information, total_price: e.target.value})}
                                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                               min={0} type={"number"} placeholder="قیمت کل"/>
                                        <div className="flex justify-evenly gap-2">
                                            <input id={"floor"}
                                                   onChange={e => setInformation({...information, floor: e.target.value})}
                                                   className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="طبقه"/>
                                            <input id={"unit"}
                                                   onChange={e => setInformation({...information, unit: e.target.value})}
                                                   className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="واحد"/>
                                            <input id={"room"}
                                                   onChange={e => setInformation({...information, rooms: e.target.value})}
                                                   className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="تعداد اتاق"/>
                                        </div>
                                        {/*<input id={"location"}*/}
                                        {/*       */}
                                        {/*       className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"*/}
                                        {/*       type={"text"} placeholder="منطقه"/>*/}
                                        <textarea onChange={e => setInformation({...information,address: e.target.value})} id={"address"} className="" placeholder="آدرس"></textarea>
                                    </section>
                                    <section
                                        className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                                        <input id={"image"} className="" type={"file"}/>
                                        <select
                                            onChange={e => setInformation({...information, has_elevator: e.target.value})}
                                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                            defaultValue="" id={"elevator"}>
                                            <option disabled value="">آسانسور</option>
                                            <option value={false}>ندارد</option>
                                            <option value={true}>دارد</option>
                                        </select>
                                        <select
                                            onChange={e => setInformation({...information, has_parking: e.target.value})}
                                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                            defaultValue="" id={"parking"}>
                                            <option disabled value="">پارکینگ</option>
                                            <option value={false}>ندارد</option>
                                            <option value={true}>دارد</option>
                                        </select>
                                        <select
                                            onChange={e => setInformation({...information, has_storage: e.target.value})}
                                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                            defaultValue="" id={"storage"}>
                                            <option disabled value="">انبار</option>
                                            <option value={false}>ندارد</option>
                                            <option value={true}>دارد</option>
                                        </select>
                                        <input id={"ownerNumber"}
                                               onChange={e => setInformation({...information, owner: e.target.value})}
                                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                               type={"number"} placeholder="شماره تماس مالک"/>
                                        <textarea onChange={e => setInformation({...information,description: e.target.value})} id={"description"} className="" placeholder="توضیحات"></textarea>
                                    </section>
                                    <button type="submit" className="px-5 py-2 bg-secondary text-white rounded-4xl self-center">ثبت
                                        آگهی
                                    </button>
                                </form>
                            </div>
                        </div>
                    ) : <LoginError/>
            }

        </div>
    )
}