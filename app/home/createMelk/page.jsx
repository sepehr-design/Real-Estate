"use client"
import Sidebar from "@/app/home/sidebar";
import Loading from "@/app/loading";
import LoginError from "@/app/home/loginError";
import {useAuth} from "@/app/home/AuthContext";
import {useEffect, useState} from "react";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";
import Image from "next/image";
import residential from "@/app/assets/cottage_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import office from "@/app/assets/desk_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import commercial from "@/app/assets/apartment_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import industrial from "@/app/assets/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import empty from "@/app/assets/remove_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"

export default function CreateMelk() {
    const {isLoggedIn, loading} = useAuth();
    const [secondPage, setSecondPage] = useState(false);
    const [information, setInformation] = useState({
        title: "",
        description: "",
        address: "",
        owner: "",
        area: "",
        year: "",
        total_price: "",
        floor: "",
        unit: "",
        rooms: "",
        type: "",
        has_elevator: null,
        has_parking: null,
        has_storage: null,

    });
    const [contact, setContact] = useState({
        title: "",
        phone_number: "",
    });
    const [pictures, setPictures] = useState([]);
    const [bgImage, setBgImage] = useState(null); // عکس پس‌زمینه کانتینر

    const handleFileChange = (e) => {
        const newFiles = Array.from(e.target.files);

        // اضافه کردن فایل‌های جدید به آرایه قبلی
        setPictures((prev) => [...prev, ...newFiles]);

        // اگر background هنوز ست نشده، اولین تصویر جدید را ست کن
        if (newFiles.length > 0 && !bgImage) {
            setBgImage(URL.createObjectURL(newFiles[0]));
        }
    };
    const removePicture = (index) => {
        setPictures((prev) => prev.filter((_, i) => i !== index));

        // اگر اولین تصویر حذف شد، bgImage را به تصویر بعدی تغییر بده
        if (index === 0) {
            setBgImage(pictures[1] ? URL.createObjectURL(pictures[1]) : null);
        }
    };
    const submit = (e) => {
        e.preventDefault();
        console.log(getCookie("accessToken"));
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", getCookie("accessToken"));
        let picId = null;

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body:
                JSON.stringify({
                'propety_info': information,
                "contact": contact,
            })
            ,
            redirect: "follow",
        };


        handledFetch("property/management/", requestOptions, (res) => {
            console.log(res);
            const picId = res.id;
            if (pictures.length > 0) {
                submitImage(picId);
            }
        })
    }
    const submitImage = (id) => {
        const formData = new FormData();
        pictures.forEach((file) => formData.append("images", file));
        const myHeaders = new Headers();
        myHeaders.append("Authorization", getCookie("accessToken"));
        const requestOptionsPic = {
            method: "POST",
            headers: myHeaders,
            body: formData,
            redirect: "follow",
        }
        handledFetch(`property/management/${id}/attachment/`, requestOptionsPic, (res) => {
            console.log(res);
        })
    }
    useEffect(() => {
        console.log(information.has_elevator)
    }, [information.has_elevator])


    return (
        <div className="flex flex-col items-center justify-center h-[180vh] sm:h-screen w-screen login-page">
            {
                loading ? <Loading/> :
                    isLoggedIn ? (
                        <div className="w-screen min-h-screen h-full">
                            <Sidebar/>
                            <div
                                className="w-[calc(100%-5px)] sm:w-[calc(100%-50px)] h-full not-sm:mt-5 sm:mr-[50px] flex flex-col gap-5 justify-center items-center">
                                <form
                                    onSubmit={submit}
                                    className="w-9/10 h-9/10 rounded-4xl bg-white shadow-2xl flex flex-col sm:flex-row justify-center items-start flex-wrap">
                                    <div style={secondPage ? {display: "none"} : {display: "flex"}}
                                         className="size-full flex-col justify-center items-center">
                                        <div className="flex flex-row w-full h-9/10">
                                            <section
                                                className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                                                <div className="w-full flex items-center justify-center gap-4 mt-4">
                                                    <label htmlFor="title">عنوان : </label>
                                                    <input id={"title"}
                                                           onChange={e => setInformation({
                                                               ...information,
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
                                                            onChange={e => setInformation({
                                                                ...information,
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
                                                            <Image src={information.type==="residential"?residential:information.type==="office"?office:information.type==="commercial"?commercial:information.type==="industrial"?industrial:empty} alt="icon"/>
                                                        </div>
                                                    </div>
                                                    <div className="w-1/2 flex items-center justify-center gap-2">
                                                        <label htmlFor="area">متراژ</label>
                                                        <input id={"area"}
                                                               onChange={e => setInformation({
                                                                   ...information,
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
                                                               onChange={e => setInformation({
                                                                   ...information,
                                                                   year: e.target.value
                                                               })}
                                                               className="w-3/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                               name="year" maxLength="4" min="1300" max="1500" step="1"
                                                               placeholder="سال ساخت" pattern="[0-9]{4}" required/>
                                                    </div>
                                                    <div className="w-1/2 flex items-center justify-evenly">
                                                        <label htmlFor="room">تعداد اتاق : </label>
                                                        <input id={"room"}
                                                               onChange={e => setInformation({
                                                                   ...information,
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
                                                           onChange={e => setInformation({
                                                               ...information,
                                                               floor: e.target.value
                                                           })}
                                                           className="w-2/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                           min={0} type={"number"} placeholder="طبقه" required/>
                                                    <label htmlFor="unit">واحد : </label>
                                                    <input id={"unit"}
                                                           onChange={e => setInformation({
                                                               ...information,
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
                                                        onChange={e => setInformation({
                                                            ...information,
                                                            has_elevator: Boolean(Number(e.target.value))
                                                        })}
                                                        style={information.has_elevator === true ? {background: "#08cf08"} : information.has_elevator === false ? {background: "#ff2727"} : {}}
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
                                                        onChange={e => setInformation({
                                                            ...information,
                                                            has_parking: Boolean(Number(e.target.value))
                                                        })}
                                                        style={information.has_parking === true ? {background: "#08cf08"} : information.has_parking === false ? {background: "#ff2727"} : {}}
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
                                                        onChange={e => setInformation({
                                                            ...information,
                                                            has_storage: Boolean(Number(e.target.value))
                                                        })}
                                                        style={information.has_storage === true ? {background: "#08cf08"} : information.has_storage === false ? {background: "#ff2727"} : {}}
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
                                                           onChange={e => setInformation({
                                                               ...information,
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
                                                    onClick={() => setSecondPage(true)}>
                                                صفحه بعد
                                            </button>
                                        </div>
                                    </div>
                                    <div style={secondPage ? {display: "flex"} : {display: "none"}}
                                         className="size-full flex-col justify-center items-center">
                                        <div className="flex flex-row w-full h-9/10">
                                            <section
                                                className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                                                <div className="w-full flex flex-col justify-evenly items-center gap-5">
                                                    <div
                                                        style={{
                                                            backgroundImage: bgImage ? `url(${bgImage})` : "none",
                                                            backgroundSize: "cover",
                                                            backgroundPosition: "center",
                                                        }}
                                                        className="w-4/5 flex flex-col justify-evenly items-center h-[225px] cursor-pointer shadow-2xl rounded-2xl relative">
                                                        <div
                                                            className="absolute w-10 h-10 flex items-center justify-center">
                                                            <svg xmlns="http://www.w3.org/2000/svg" height="48px"
                                                                 viewBox="0 -960 960 960" width="48px" fill="#000000">
                                                                <path
                                                                    d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/>
                                                            </svg>
                                                        </div>
                                                        <input id={"image"} className="size-full opacity-0"
                                                               onChange={handleFileChange}
                                                               multiple
                                                               type={"file"}/>
                                                    </div>
                                                    {pictures.length > 0 && (
                                                        <div className="flex flex-wrap gap-2 w-4/5">
                                                            {pictures.map((file, index) => (
                                                                <div key={index} className="relative w-20 h-20 rounded-lg overflow-hidden shadow-md">
                                                                    <Image
                                                                        src={URL.createObjectURL(file)}
                                                                        alt={`preview-${index}`}
                                                                        className="w-full h-full object-cover"
                                                                        width={80}
                                                                        height={80}
                                                                    />
                                                                    <button
                                                                        onClick={() => removePicture(index)}
                                                                        type={"button"}
                                                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                                                    >
                                                                        ×
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>


                                                <label htmlFor="address">آدرس</label>
                                                <textarea onChange={e => setInformation({
                                                    ...information,
                                                    address: e.target.value
                                                })} id={"address"} className="" placeholder="آدرس" required></textarea>
                                            </section>
                                            <section
                                                className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                                                <div
                                                    className="flex flex-col w-3/4 items-center gap-2 shadow-2xl rounded-2xl p-5 h-[225px]">
                                                    <h2 className="font-bold text-2xl my-2">اطلاعات ارتباطی ساختمان</h2>
                                                    <label htmlFor={"additionalTitle"}>نام و سمت فرد مورد نظر را وارد
                                                        کنید</label>
                                                    <input
                                                        onChange={e => setContact({...contact, title: e.target.value})}
                                                        id="additionalTitle"
                                                        className="rounded-full px-2 py-1 focus:border-secondary text-center"
                                                        required/>
                                                    <label htmlFor={"additionalPhone"}>شماره تلفن را وارد کنید</label>
                                                    <input onChange={e => setContact({
                                                        ...contact,
                                                        phone_number: e.target.value
                                                    })} id="additionalPhone" type="text" inputMode={"numeric"}
                                                           className="rounded-full px-2 py-1 focus:border-secondary text-center"
                                                           required/>
                                                </div>
                                                <label htmlFor="totalPrice">قیمت کل واحد</label>
                                                <input id={"totalPrice"}
                                                       onChange={e => setInformation({
                                                           ...information,
                                                           total_price: e.target.value
                                                       })}
                                                       className="w-3/5 rounded-full px-2 py-1 focus:border-secondary text-center"
                                                       min={0} type={"number"} placeholder="قیمت کل" required/>
                                                <label htmlFor="description">توضیحات اضافه</label>
                                                <textarea onChange={e => setInformation({
                                                    ...information,
                                                    description: e.target.value
                                                })} id={"description"} className="bg-[#f0f0f0] "
                                                          placeholder="توضیحات"></textarea>
                                            </section>
                                        </div>
                                        <div className="w-2/5 flex flex-row justify-evenly">
                                            <button type={"button"}
                                                    className="px-5 py-2 hover:bg-primary bg-secondary cursor-pointer text-white rounded-4xl self-center w-1/3"
                                                    onClick={() => setSecondPage(false)}>صفحه قبلی
                                            </button>
                                            <button type={"submit"}
                                                    className="px-5 py-2 hover:bg-primary cursor-pointer bg-secondary text-white rounded-4xl self-center w-1/3">ثبت
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    ) : <LoginError/>
            }

        </div>
    )
}