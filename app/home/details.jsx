"use client";

import {useEffect, useState} from "react";
import {getCookie} from "@/app/utility/cookie";
import handledFetch, {serverAddress} from "@/app/utility/handledfetch";
import BigPic from "@/app/home/bigPic";
import Swal from "sweetalert2";


export default function Details({id, setDetails}) {
    const [editMode, setEditMode] = useState(false);
    const [melks, setMelks] = useState(null); // داده اصلی
    const [form, setForm] = useState(null); // فرم ویرایش
    const [pictures, setPictures] = useState([]); // File ها + عکس‌های قبلی
    const [mainImage, setMainImage] = useState(null); // عکس شاخص
    const [fullscreenImage, setFullscreenImage] = useState(null);
    const cleanServerAddress = serverAddress.replace(/\/$/, '');
    const getImageSrc = (img) => {
        if (!img) return "";

        // فایل جدید
        if (img instanceof File) {
            console.log(URL.createObjectURL(img))
            return URL.createObjectURL(img);
        }

        // string ساده
        if (typeof img === "string") {
            console.log(img);
            return cleanServerAddress + img;
        }

        // آبجکت بک‌اند
        if (typeof img === "object" && img.attach) {
            console.log(img.attach);
            return cleanServerAddress + img.attach;
        }

        return "";
    };

    // فچ کردن اطلاعات ملک
    useEffect(() => {
        const fetchData = async () => {
            const headers = new Headers({
                "Content-Type": "application/json",
                Authorization: getCookie("accessToken"),
            });

            const requestOptions = {method: "GET", headers, redirect: "follow"};

            await handledFetch(`property/management/${id}`, requestOptions, (res) => {
                setMelks(res);
                setForm(res);
                if (res.attachments?.length) {
                    console.log(res.attachments);
                    setPictures(res.attachments);
                    setMainImage(res.attachments[1]);
                }

            });
        };

        fetchData();
    }, [id]);
    const handleAddImages = (e) => {
        if (!editMode) return;

        const files = Array.from(e.target.files);
        if (!files.length) return;

        setPictures((prev) => [...prev, ...files]);

        if (!mainImage) {
            setMainImage(URL.createObjectURL(files[0]));
        }
    };
    const removeImage = (index) => {
        setPictures((prev) => {
            const updated = prev.filter((_, i) => i !== index);
            // اگر عکس شاخص حذف شد
            if (index === 0) {
                if (updated.length) {
                    setMainImage(
                        typeof updated[0] === "string"
                            ? updated[0]
                            : URL.createObjectURL(updated[0])
                    );
                } else {
                    setMainImage(null);
                }
            }
            return updated;
        });
    };

    // تغییرات فرم
    const handleChange = (field, value) => {
        setForm((prev) => ({...prev, [field]: value}));
    };

    // toggle برای boolean ها
    const toggleBoolean = (field) => {
        setForm((prev) => ({...prev, [field]: !prev[field]}));
    };

    // ارسال تغییرات
    const submitEditMode = (e) => {
        e.preventDefault();
        if (!form || !melks) return;

        const edited = Object.keys(form).reduce((acc, key) => {
            if (JSON.stringify(form[key]) !== JSON.stringify(melks[key])) {
                acc[key] = form[key];
            }
            return acc;
        }, {});

        const headers = new Headers({
            "Content-Type": "application/json",
            Authorization: getCookie("accessToken"),
        });

        const requestOptions = {
            method: "PUT",
            headers,
            body: JSON.stringify(edited),
            redirect: "follow",
        };

        handledFetch(`property/management/${id}/`, requestOptions, (res) => {
            console.log(res);
            setEditMode(false);
            Swal.fire("تغییرات با موفقیت انجام شد", "", "success");
        });
    };

    const cancelEditMode = (e) => {
        e.preventDefault();
        setForm(melks);
        setEditMode(false);
    };


    const effectiveArea = (form?.area || melks?.area) || 0;
    const effectiveTotalPrice = (form?.total_price || melks?.total_price) || 0;
    const pricePerM = effectiveArea && effectiveTotalPrice
        ? Math.round(effectiveTotalPrice / effectiveArea).toLocaleString("fa-IR")
        : 0;
    const fullPrice = melks?.total_price?.toLocaleString("fa-IR") || 0;

    const booleanFields = [
        {key: "has_elevator", label: "آسانسور"},
        {key: "has_parking", label: "پارکینگ"},
        {key: "has_storage", label: "انبار"},
    ];

    return (
        <div className="fixed inset-0 z-100 flex justify-center items-center w-screen h-screen">
            <div className="bg-white rounded-4xl w-4/5 h-4/5 flex flex-row relative z-20">
                <section className="w-3/5 h-full flex flex-col justify-evenly items-center">
                    {/* تیتر */}
                    <div className="py-2 px-5 bg-gray-300 rounded-3xl w-4/5 shadow-2xl flex flex-row gap-3">
                        <h2>تیتر :</h2>
                        <input
                            value={form?.title || ""}
                            disabled={!editMode}
                            onChange={(e) => handleChange("title", e.target.value)}
                            className="w-8/10 text-center rounded-full"
                            style={{background: editMode ? "white" : "transparent"}}
                        />
                    </div>

                    {/* boolean fields */}
                    <div className="flex gap-5">
                        {booleanFields.map(({key, label}) => (
                            <div
                                key={key}
                                onClick={() => editMode && toggleBoolean(key)}
                                className={`flex flex-row gap-2 py-2 px-5 text-white rounded-4xl shadow-2xl cursor-pointer ${
                                    form?.[key] ? "bg-green-500" : "bg-red-500"
                                }`}
                            >
                                <h4>{label} :</h4>
                                <div>{form?.[key] ? "دارد" : "ندارد"}</div>
                            </div>
                        ))}
                    </div>

                    {/* نوع و متراژ */}
                    <div className="flex gap-5 w-full items-center justify-center">
                        <div
                            className="w-2/5 py-2 px-4 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4 className="py-2">نوع :</h4>
                            {editMode ? (
                                <select
                                    value={form.type}
                                    onChange={(e) => handleChange("type", e.target.value)}
                                    className="w-[100px] rounded-full px-2 py-1 text-center bg-[#F0F0F0]"
                                >
                                    <option value="residential">مسکونی</option>
                                    <option value="office">اداری</option>
                                    <option value="commercial">تجاری</option>
                                    <option value="industrial">صنعتی</option>
                                </select>
                            ) : (
                                <div>
                                    {form?.type === "residential"
                                        ? "مسکونی"
                                        : form?.type === "office"
                                            ? "اداری"
                                            : form?.type === "commercial"
                                                ? "تجاری"
                                                : "صنعتی"}
                                </div>
                            )}
                        </div>
                        <div
                            className="w-1/3 py-2 px-4 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-1 justify-center items-center">
                            <h4>متراژ : </h4>
                            <input
                                type="number"
                                value={form?.area ?? 0}
                                disabled={!editMode}
                                onChange={(e) => handleChange("area", e.target.value)}
                                className="w-10 text-center py-2 rounded-full"
                                style={{background: editMode ? "white" : "transparent"}}
                            />
                            <h4> متر</h4>
                        </div>
                    </div>

                    {/* سال ساخت و شماره مالک */}
                    <div className="flex gap-5 w-full items-center justify-center">
                        <div
                            className="w-2/5 py-2 px-4 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-1 justify-center items-center">
                            <h4>سال ساخت : </h4>
                            <input
                                type="number"
                                value={form?.year ?? 1400}
                                min="1300"
                                max="1500"
                                disabled={!editMode}
                                onChange={(e) => handleChange("year", e.target.value)}
                                className="w-16 text-center py-2 rounded-full"
                                style={{background: editMode ? "white" : "transparent"}}
                            />
                        </div>
                        <div
                            className="w-1/3 py-2 px-4 bg-gray-300 rounded-3xl shadow-2xl flex flex-col gap-1 justify-center items-center">
                            <h4>شماره مالک </h4>
                            <input
                                type="text"
                                value={form?.owner ?? 0}
                                disabled={!editMode}
                                onChange={(e) => handleChange("owner", e.target.value)}
                                className="w-30 text-center py-2 rounded-full"
                                style={{background: editMode ? "white" : "transparent"}}
                            />
                        </div>
                    </div>

                    {/* طبقه، واحد و اتاق */}
                    <div className="flex gap-5 w-full items-center justify-center">
                        <div
                            className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>طبقه : </h4>
                            <input
                                value={form?.floor ?? 0}
                                disabled={!editMode}
                                onChange={(e) => handleChange("floor", e.target.value)}
                                className="w-10 text-center p-2 rounded-full"
                                style={{background: editMode ? "white" : "transparent"}}
                            />
                        </div>
                        <div
                            className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>واحد : </h4>
                            <input
                                value={form?.unit ?? 0}
                                disabled={!editMode}
                                onChange={(e) => handleChange("unit", e.target.value)}
                                className="w-10 text-center p-2 rounded-full"
                                style={{background: editMode ? "white" : "transparent"}}
                            />
                        </div>
                        <div
                            className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>اتاق : </h4>
                            <input
                                value={form?.rooms ?? 0}
                                disabled={!editMode}
                                onChange={(e) => handleChange("rooms", e.target.value)}
                                className="w-10 text-center p-2 rounded-full"
                                style={{background: editMode ? "white" : "transparent"}}
                            />
                        </div>
                    </div>

                    {/* قیمت */}
                    <div className="flex gap-5 w-full items-center justify-center">
                        <div className="flex flex-col items-center py-2 px-5 bg-gray-300 rounded-3xl shadow-xl">
                            <h4>قیمت هر متر</h4>
                            <div>{pricePerM} تومان</div>
                        </div>
                        <div
                            className="py-2 px-5 bg-gray-300 rounded-3xl shadow-2xl flex flex-row gap-3 justify-center items-center">
                            <h4>قیمت کل</h4>
                            {editMode ? (
                                <input
                                    type="number"
                                    value={form?.total_price}
                                    disabled={!editMode}
                                    onChange={(e) => handleChange("total_price", e.target.value)}
                                    className="w-30 text-center p-2 rounded-full"
                                    style={{background: editMode ? "white" : "transparent"}}
                                />
                            ) : (
                                <div>{fullPrice} تومان</div>
                            )}
                        </div>
                    </div>
                </section>

                {/* بخش عکس و آدرس و توضیحات */}
                <section className="w-2/5 h-full flex flex-col justify-evenly items-center ml-5  mt-5">
                    <div className="w-full flex flex-col items-center gap-4">

                        {/* عکس شاخص */}
                        <div
                            className="w-4/5 h-[220px] rounded-2xl shadow-2xl bg-gray-200 relative flex items-center justify-center"
                            style={{
                                backgroundImage: pictures[0]
                                    ? `url(${getImageSrc(pictures[0])})`
                                    : "none",
                                backgroundSize: "contain",
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "center",
                            }}
                            onClick={() => setFullscreenImage(pictures[0])}
                        >
                            {!pictures.length && <span>تصویر شاخص</span>}


                        </div>

                        {/* گالری تصاویر */}
                        <div className="flex gap-2 w-4/5 flex-nowrap overflow-x-auto py-2">
                            {editMode && (
                                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 shadow-md">
                                    <input
                                        type="file"
                                        multiple
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        onChange={(e) => {
                                            const files = Array.from(e.target.files);
                                            setPictures((prev) => [...prev, ...files]);
                                        }}
                                    />
                                    <span className="absolute size-full flex justify-center items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                                 viewBox="0 -960 960 960" width="24px" fill="#000000"><path
                                                d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>
                                        </span>
                                </div>

                            )}
                            {Array.isArray(pictures) &&
                                pictures.map((img, index) => {
                                    const src = getImageSrc(img);
                                    if (!src) return null;

                                    return (
                                        <div
                                            key={img.id ?? index}
                                            className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 shadow-md"
                                        >
                                            <img
                                                src={src}
                                                className="w-full h-full object-cover"
                                                alt="attachment"
                                                onClick={() => setFullscreenImage(pictures[index])}
                                            />

                                            {/* دکمه حذف */}
                                            {editMode && (
                                            <button
                                                onClick={() =>
                                                    setPictures((prev) =>
                                                        prev.filter((_, i) => i !== index)
                                                    )
                                                }
                                                className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full px-2"
                                            >
                                                ×
                                            </button>)}
                                        </div>
                                    );
                                })}
                        </div>
                    </div>
                    <div className="flex gap-5 w-full">
                        <h3>آدرس :</h3>
                        <p>{form?.address}</p>
                    </div>
                    <div className="flex gap-5 w-full">
                        <h3>توضیحات :</h3>
                        <p>{form?.description}</p>
                    </div>
                </section>

                {/* دکمه‌ها */}
                <button
                    onClick={editMode ? submitEditMode : () => setEditMode(true)}
                    className="cursor-pointer absolute top-2 left-10 flex flex-row-reverse rounded-full py-2 px-6 text-white bg-primary items-center justify-center hover:bg-white hover:text-primary group"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="group-hover:fill-primary" height="24px"
                         viewBox="0 -960 960 960" width="24px" fill="#ffffff">
                        <path
                            d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/>
                    </svg>
                    {
                        editMode ? <h4>ثبت</h4> :<h4>ویرایش </h4>
                    }

                </button>
                <button
                    className="cursor-pointer absolute top-2 right-4 rounded-full size-10 flex justify-center items-center hover:shadow-none! group"
                    onClick={() => setDetails(false)}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="group-hover:fill-red-500" height="24px"
                         viewBox="0 -960 960 960" width="24px" fill="#000000">
                        <path
                            d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
                    </svg>
                </button>
                {editMode && (
                    <button
                        onClick={cancelEditMode}
                        className="cursor-pointer absolute top-2 left-40 w-30 flex flex-row-reverse rounded-full py-2 px-6 text-white bg-red-500 items-center justify-center hover:bg-white hover:text-red-500 group"
                    >
                        انصراف
                    </button>
                )}
            </div>
            <BigPic open={!!fullscreenImage}
                    image={fullscreenImage}
                    onClose={() => setFullscreenImage(null)}
                    getImageSrc={getImageSrc}/>
            <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setDetails(false)}
            ></div>
        </div>
    );
}
