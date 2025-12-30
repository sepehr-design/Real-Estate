"use client"
import Sidebar from "@/app/home/sidebar";
import Loading from "@/app/loading";
import LoginError from "@/app/home/loginError";
import {useAuth} from "@/app/home/AuthContext";
import {useEffect, useState} from "react";
import {getCookie} from "@/app/utility/cookie";
import handledFetch from "@/app/utility/handledfetch";
import FirstPage from "@/app/home/createMelk/firstPage";
import SecondPage from "@/app/home/createMelk/secondPage";
import {useRouter} from "next/navigation";
import Swal from "sweetalert2";

export default function CreateMelk() {
    const router = useRouter();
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
            }else {
                Swal.fire({
                    title: "ملک اضافه شد",
                    icon: "success",
                    confirmButtonColor: "#3085d6",
                    confirmButtonText: "بازگشت به صفحه اصلی"
                }).then((result) => {
                    if (result.isConfirmed) {
                        return router.push("/home");
                    }
                });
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
            Swal.fire({
                title: "ملک و عکس اضافه شدند",
                icon: "success",
                confirmButtonColor: "#3085d6",
                confirmButtonText: "بازگشت به صفحه اصلی"
            }).then((result) => {
                if (result.isConfirmed) {
                    return router.push("/home");
                }
            });
        })
    }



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
                                    className="w-9/10 h-9/10 rounded-4xl bg-[#f5f5f5] shadow-2xl flex flex-col sm:flex-row justify-center items-start flex-wrap">
                                    <FirstPage secondPage={secondPage} setSecondPage={setSecondPage} setInformation={setInformation} information={information} />
                                    <SecondPage secondPage={secondPage} setSecondPage={setSecondPage} setInformation={setInformation} information={information} setContact={setContact} contact={contact} bgImage={bgImage} setBgImage={setBgImage} pictures={pictures} handleFileChange={handleFileChange} removePicture={removePicture}/>
                                </form>
                            </div>
                        </div>
                    ) : <LoginError/>
            }

        </div>
    )
}