"use client"
import Sidebar from "@/app/home/sidebar";
import Loading from "@/app/loading";
import LoginError from "@/app/home/loginError";
import {useAuth} from "@/app/home/AuthContext";

export default function CreateMelk() {
    const {isLoggedIn , loading} = useAuth();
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
                                    className="w-9/10 h-9/10 rounded-4xl bg-white shadow-2xl flex flex-col sm:flex-row justify-center items-start flex-wrap">
                                    <section
                                        className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                                        <input id={"title"}
                                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                               type={"text"} placeholder="سرتیتر را وارد کنید"/>
                                        <div className="flex flex-row w-full justify-evenly items-center gap-2">
                                            <select
                                                className="w-[125px] rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                                id={"type"} defaultValue="">
                                                <option disabled value="">نوع کاربری</option>
                                                <option value={"residential"}>مسکونی</option>
                                                <option value={"commercial"}>اداری</option>
                                            </select>
                                            <select
                                                className="w-[125px] rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                                defaultValue="">
                                                <option disabled value="">نوع آگهی</option>
                                                <option value={"sale"}>فروشی</option>
                                                <option value={"rent"}>اجاری</option>
                                            </select>
                                        </div>


                                        <div className="flex justify-evenly gap-2">
                                            <input id={"area"}
                                                   className="w-1/3 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="متراژ"/>
                                            <input type="text"
                                                   className="w-1/3 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   name="year" maxLength="4" min="0" max="9999" step="1"
                                                   placeholder="سال ساخت" pattern="[0-9]{4}" required/>
                                        </div>

                                        <input id={"totalPrice"}
                                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                               min={0} type={"number"} placeholder="قیمت کل"/>
                                        <div className="flex justify-evenly gap-2">
                                            <input id={"floor"}
                                                   className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="طبقه"/>
                                            <input id={"unit"}
                                                   className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="واحد"/>
                                            <input id={"room"}
                                                   className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                   min={0} type={"number"} placeholder="تعداد اتاق"/>
                                        </div>
                                        <input id={"location"}
                                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                               type={"text"} placeholder="منطقه"/>
                                        <textarea id={"address"} className=""></textarea>
                                    </section>
                                    <section
                                        className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                                        <input id={"image"} className="" type={"file"}/>
                                        <select
                                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                            defaultValue="" id={"elevator"}>
                                            <option disabled value="">آسانسور</option>
                                            <option value="false">ندارد</option>
                                            <option value="true">دارد</option>
                                        </select>
                                        <select
                                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                            defaultValue="" id={"parking"}>
                                            <option disabled value="">پارکینگ</option>
                                            <option value="false">ندارد</option>
                                            <option value="true">دارد</option>
                                        </select>
                                        <select
                                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                                            defaultValue="" id={"storage"}>
                                            <option disabled value="">انبار</option>
                                            <option value="false">ندارد</option>
                                            <option value="true">دارد</option>
                                        </select>
                                        <input id={"ownerNumber"}
                                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                               type={"number"} placeholder="شماره تماس مالک"/>
                                        <textarea id={"description"} className=""></textarea>
                                    </section>
                                    <button className="px-5 py-2 bg-secondary text-white rounded-4xl self-center">ثبت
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