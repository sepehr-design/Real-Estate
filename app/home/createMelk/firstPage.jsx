import Image from "next/image";
import residential from "@/app/assets/cottage_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import office from "@/app/assets/desk_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import commercial from "@/app/assets/apartment_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import industrial from "@/app/assets/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import empty from "@/app/assets/remove_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"

export default function FirstPage(props) {
    return (
        <div style={props.secondPage ? {display: "none"} : {display: "flex"}}
             className="size-full flex-col justify-center items-center">
            <div className="flex flex-row w-full h-9/10">
                <section
                    className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                    <div className="w-full flex items-center justify-center gap-4 mt-4">
                        <label htmlFor="title">عنوان : </label>
                        <input id={"title"}
                               onChange={e => props.setInformation({
                                   ...props.information,
                                   title: e.target.value
                               })}
                               maxLength={50}
                               className="w-3/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                               type={"text"} placeholder="عنوان را وارد کنید" required/>
                    </div>

                    <div
                        className="flex flex-row w-full justify-evenly items-center gap-1 mt-4">
                        <div className="w-4/7 flex items-center justify-evenly">
                            <label htmlFor={"type"}>نوع کاربری</label>
                            <select
                                onChange={e => props.setInformation({
                                    ...props.information,
                                    type: e.target.value
                                })}
                                className="w-[125px] rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none "
                                id={"type"} defaultValue="" required>
                                <option disabled value="">نوع کاربری</option>
                                <option value={"residential"}>مسکونی</option>
                                <option value={"office"}>اداری</option>
                                <option value={"commercial"}>تجاری</option>
                                <option value={"industrial"}>صنعتی</option>
                            </select>
                            <div className="w-6 flex items-center justify-center">
                                <Image src={props.information.type==="residential"?residential:props.information.type==="office"?office:props.information.type==="commercial"?commercial:props.information.type==="industrial"?industrial:empty} alt="icon"/>
                            </div>
                        </div>
                        <div className="w-1/2 flex items-center justify-center gap-2">
                            <label htmlFor="area">متراژ</label>
                            <input id={"area"}
                                   onChange={e => props.setInformation({
                                       ...props.information,
                                       area: e.target.value
                                   })}
                                   className="w-2/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                   min={0} type={"number"} placeholder="متراژ خانه"
                                   required/>
                            <label htmlFor="area">متر</label>
                        </div>
                        {/*<select*/}
                        {/*    className="w-[125px] rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"*/}
                        {/*    defaultValue="">*/}
                        {/*    <option disabled value="">نوع آگهی</option>*/}
                        {/*    <option value={"sale"}>فروشی</option>*/}
                        {/*    <option value={"rent"}>اجاری</option>*/}
                        {/*</select>*/}
                    </div>


                    <div className="flex justify-evenly gap-2 items-center mt-4">
                        <div className="w-1/2 flex items-center justify-evenly">
                            <label htmlFor="year">سال ساخت : </label>
                            <input type="text" id="year"
                                   onChange={e => props.setInformation({
                                       ...props.information,
                                       year: e.target.value
                                   })}
                                   className="w-3/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                   name="year" maxLength="4" min="1300" max="1500" step="1"
                                   placeholder="سال ساخت" pattern="[0-9]{4}" required/>
                        </div>
                        <div className="w-1/2 flex items-center justify-evenly">
                            <label htmlFor="room">تعداد اتاق : </label>
                            <input id={"room"}
                                   onChange={e => props.setInformation({
                                       ...props.information,
                                       rooms: e.target.value
                                   })}
                                   className="w-3/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                   min={0} type={"number"} placeholder="تعداد اتاق"
                                   required/>
                        </div>
                    </div>


                    <div className="flex justify-evenly gap-2 items-center mt-4">
                        <label htmlFor="floor">طبقه : </label>
                        <input id={"floor"}
                               onChange={e => props.setInformation({
                                   ...props.information,
                                   floor: e.target.value
                               })}
                               className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                               min={0} type={"number"} placeholder="طبقه" required/>
                        <label htmlFor="unit">واحد : </label>
                        <input id={"unit"}
                               onChange={e => props.setInformation({
                                   ...props.information,
                                   unit: e.target.value
                               })}
                               className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                               min={0} type={"number"} placeholder="واحد" required/>

                    </div>
                    {/*<input id={"location"}*/}
                    {/*       */}
                    {/*       className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"*/}
                    {/*       type={"text"} placeholder="منطقه"/>*/}

                </section>
                <section
                    className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                    <div className="flex justify-evenly gap-4 w-full flex-col items-center">
                        <label htmlFor="elevator">آسانسور</label>
                        <select
                            onChange={e => props.setInformation({
                                ...props.information,
                                has_elevator: Boolean(Number(e.target.value))
                            })}
                            style={props.information.has_elevator === true ? {background: "#08cf08"} : props.information.has_elevator === false ? {background: "#ff2727"} : {}}
                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            defaultValue="" id={"elevator"} required>
                            <option className="bg-[#F0F0F0]" disabled value="">آسانسور
                            </option>
                            <option className="bg-[#F0F0F0]" value={"0"}>ندارد</option>
                            <option className="bg-[#F0F0F0]" value={"1"}>دارد</option>
                        </select>
                    </div>
                    <div className="flex justify-evenly gap-4 w-full flex-col items-center">
                        <label htmlFor={"parking"}>پارکینگ</label>
                        <select
                            onChange={e => props.setInformation({
                                ...props.information,
                                has_parking: Boolean(Number(e.target.value))
                            })}
                            style={props.information.has_parking === true ? {background: "#08cf08"} : props.information.has_parking === false ? {background: "#ff2727"} : {}}
                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            defaultValue="" id={"parking"} required>
                            <option className="bg-[#F0F0F0]" disabled value="">پارکینگ
                            </option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>
                    <div className="flex justify-evenly gap-4 w-full flex-col items-center">
                        <label htmlFor="storage">انبار</label>
                        <select
                            onChange={e => props.setInformation({
                                ...props.information,
                                has_storage: Boolean(Number(e.target.value))
                            })}
                            style={props.information.has_storage === true ? {background: "#08cf08"} : props.information.has_storage === false ? {background: "#ff2727"} : {}}
                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            defaultValue="" id={"storage"} required>
                            <option className="bg-[#F0F0F0]" disabled value="">انبار
                            </option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>
                    <div className="flex justify-evenly gap-4 w-full flex-col items-center">
                        <label htmlFor="ownerNumber">شماره تماس مالک ساختمان</label>
                        <input id={"ownerNumber"}
                               onChange={e => props.setInformation({
                                   ...props.information,
                                   owner: e.target.value
                               })}
                               className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                               type={"number"} placeholder="شماره تماس مالک" required/>
                    </div>


                </section>
            </div>
            <div className="w-2/5 flex flex-row justify-evenly">
                <button type={"button"}
                        className="cursor-pointer px-5 py-2 hover:bg-primary bg-secondary text-white rounded-4xl self-center"
                        onClick={() => props.setSecondPage(true)}>
                    صفحه بعد
                </button>
            </div>
        </div>
    )
}