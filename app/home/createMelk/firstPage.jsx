import Image from "next/image";
import residential from "@/app/assets/cottage_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import office from "@/app/assets/desk_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import commercial from "@/app/assets/apartment_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import industrial from "@/app/assets/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import empty from "@/app/assets/remove_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"

export default function FirstPage(props) {
    // تبدیل اعداد فارسی به انگلیسی
    const faToEn = (str) =>
        str.replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]);

// تبدیل اعداد انگلیسی به فارسی
    const enToFa = (str) =>
        str.replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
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
                            <input
                                id="area"
                                type="text"
                                value={props.information.area ? enToFa(props.information.area) : ""}
                                onChange={e => {
                                    // فقط عدد فارسی یا انگلیسی
                                    const value = e.target.value.replace(/[^۰-۹0-9]/g, "");
                                    const enValue = faToEn(value);

                                    props.setInformation({
                                        ...props.information,
                                        area: enValue
                                    });
                                }}
                                className="w-2/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                placeholder="متراژ خانه"
                                inputMode="numeric"
                                required
                            />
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
                            <input
                                type="text"
                                id="year"
                                value={props.information.year ? enToFa(props.information.year) : ""}
                                onChange={e => {
                                    // فقط عدد فارسی یا انگلیسی را اجازه بده
                                    const value = e.target.value.replace(/[^۰-۹0-9]/g, "");

                                    const enValue = faToEn(value);

                                    // محدودیت 4 رقمی
                                    if (enValue.length <= 4) {
                                        props.setInformation({
                                            ...props.information,
                                            year: enValue
                                        });
                                    }
                                }}
                                className="w-3/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                name="year"
                                maxLength={4}
                                placeholder="سال ساخت"
                                inputMode="numeric"
                                required
                            />
                        </div>
                        <div className="w-1/2 flex items-center justify-evenly">
                            <label htmlFor="room">تعداد اتاق : </label>
                            <input
                                id="room"
                                type="text"
                                value={props.information.rooms ? enToFa(props.information.rooms) : ""}
                                onChange={e => {
                                    // فقط عدد فارسی یا انگلیسی
                                    const value = e.target.value.replace(/[^۰-۹0-9]/g, "");
                                    const enValue = faToEn(value);

                                    props.setInformation({
                                        ...props.information,
                                        rooms: enValue
                                    });
                                }}
                                className="w-3/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                placeholder="تعداد اتاق"
                                inputMode="numeric"
                                required
                            />
                        </div>
                    </div>


                    <div className="flex justify-evenly gap-2 items-center mt-4">
                        <label htmlFor="floor">طبقه :</label>
                        <input
                            id="floor"
                            type="text"
                            value={props.information.floor ? enToFa(props.information.floor) : ""}
                            onChange={e => {
                                const value = e.target.value.replace(/[^۰-۹0-9]/g, "");
                                const enValue = faToEn(value);

                                props.setInformation({
                                    ...props.information,
                                    floor: enValue
                                });
                            }}
                            className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                            placeholder="طبقه"
                            inputMode="numeric"
                            required
                        />

                        <label htmlFor="unit">واحد :</label>
                        <input
                            id="unit"
                            type="text"
                            value={props.information.unit ? enToFa(props.information.unit) : ""}
                            onChange={e => {
                                const value = e.target.value.replace(/[^۰-۹0-9]/g, "");
                                const enValue = faToEn(value);

                                props.setInformation({
                                    ...props.information,
                                    unit: enValue
                                });
                            }}
                            className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                            placeholder="واحد"
                            inputMode="numeric"
                            required
                        />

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
                        <input
                            id="ownerNumber"
                            type="text"
                            value={props.information.owner ? enToFa(props.information.owner) : ""}
                            onChange={e => {
                                // فقط عدد فارسی یا انگلیسی
                                const value = e.target.value.replace(/[^۰-۹0-9]/g, "");
                                const enValue = faToEn(value);

                                // اجازه خالی بودن برای تایپ
                                if (enValue === "") {
                                    props.setInformation({
                                        ...props.information,
                                        owner: ""
                                    });
                                    return;
                                }

                                // حداکثر 11 رقم (شماره موبایل)
                                if (enValue.length > 11) return;

                                // ولیدیشن نرم (هنگام تایپ)
                                if (!/^0\d*$/.test(enValue)) return;

                                props.setInformation({
                                    ...props.information,
                                    owner: enValue
                                });
                            }}
                            className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                            placeholder="شماره تماس مالک"
                            inputMode="numeric"
                            required
                        />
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