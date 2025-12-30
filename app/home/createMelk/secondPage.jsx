import Image from "next/image";

export default function SecondPage(props) {
    const faToEn = (str) =>
        str.replace(/[۰-۹]/g, d => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)]);

    const enToFa = (str) =>
        str.replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);

    return (
        <div style={props.secondPage ? {display: "flex"} : {display: "none"}}
             className="size-full flex-col justify-center items-center">
            <div className="flex flex-row w-full h-9/10">
                <section
                    className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                    <div className="w-full flex flex-col justify-evenly items-center gap-5">
                        <div
                            style={{
                                backgroundImage: props.bgImage ? `url(${props.bgImage})` : "none",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                            className="w-4/5 bg-white flex flex-col justify-evenly items-center h-[225px] cursor-pointer shadow-2xl rounded-2xl relative">
                            <div
                                className="absolute w-10 h-10 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" height="48px"
                                     viewBox="0 -960 960 960" width="48px" fill="#000000">
                                    <path
                                        d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/>
                                </svg>
                            </div>
                            <input id={"image"} className="size-full opacity-0"
                                   onChange={props.handleFileChange}
                                   multiple
                                   type={"file"}/>
                        </div>
                        <div className="flex flex-wrap p-2 gap-2 w-4/5 min-h-20 bg-white rounded-2xl shadow-2xl z-10 overflow-x-auto" style={props.pictures.length > 0?{visibility:"visible"}:{visibility:"hidden"}}>
                            {props.pictures.length > 0 && (
                                props.pictures.map((file, index) => (
                                    <div key={index}
                                         className="relative w-20 h-20 rounded-lg overflow-hidden shadow-md">
                                        <Image
                                            src={URL.createObjectURL(file)}
                                            alt={`preview-${index}`}
                                            className="w-full h-full object-cover"
                                            width={80}
                                            height={80}
                                        />
                                        <button
                                            onClick={() => props.removePicture(index)}
                                            type={"button"}
                                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>


                    <label htmlFor="address">آدرس</label>
                    <textarea onChange={e => props.setInformation({
                        ...props.information,
                        address: e.target.value
                    })}
                              className="bg-[#f0f0f0] p-2 w-3/5 rounded-2xl"
                              id={"address"} placeholder="آدرس" required></textarea>
                </section>
                <section
                    className="basis-5/12 sm:basis-1/2 w-full h-9/10 flex flex-col justify-evenly items-center gap-2">
                    <div
                        className="flex flex-col bg-white w-3/4 items-center gap-2 shadow-2xl rounded-2xl p-5 h-[225px]">
                        <h2 className="font-bold text-2xl my-2">اطلاعات ارتباطی ساختمان</h2>
                        <label htmlFor={"additionalTitle"}>نام و سمت فرد مورد نظر را وارد
                            کنید</label>
                        <input
                            onChange={e => props.setContact({...props.contact, title: e.target.value})}
                            id="additionalTitle"
                            className="rounded-full px-2 py-1 focus:border-secondary text-center"
                            required/>
                        <label htmlFor={"additionalPhone"}>شماره تلفن را وارد کنید</label>
                        <input
                            id="additionalPhone"
                            type="text"
                            value={props.contact.phone_number ? enToFa(props.contact.phone_number) : ""}
                            onChange={e => {
                                // فقط عدد فارسی یا انگلیسی
                                const value = e.target.value.replace(/[^۰-۹0-9]/g, "");
                                const enValue = faToEn(value);

                                // اجازه خالی بودن
                                if (enValue === "") {
                                    props.setContact({
                                        ...props.contact,
                                        phone_number: ""
                                    });
                                    return;
                                }

                                // حداکثر 11 رقم
                                if (enValue.length > 11) return;

                                // فقط با 0 شروع شود
                                if (!/^0\d*$/.test(enValue)) return;

                                props.setContact({
                                    ...props.contact,
                                    phone_number: enValue
                                });
                            }}
                            inputMode="numeric"
                            className="rounded-full px-2 py-1 focus:border-secondary text-center"
                            placeholder="شماره تماس"
                            required
                        />
                    </div>
                    <label htmlFor="totalPrice">قیمت کل واحد</label>
                    <input
                        id="totalPrice"
                        type="text"
                        value={
                            props.information.total_price
                                ? enToFa(
                                    Number(props.information.total_price).toLocaleString("en-US")
                                )
                                : ""
                        }
                        onChange={e => {
                            // فقط عدد فارسی یا انگلیسی
                            const raw = e.target.value.replace(/,/g, "");
                            const value = raw.replace(/[^۰-۹0-9]/g, "");
                            const enValue = faToEn(value);

                            if (enValue === "") {
                                props.setInformation({
                                    ...props.information,
                                    total_price: ""
                                });
                                return;
                            }

                            props.setInformation({
                                ...props.information,
                                total_price: enValue
                            });
                        }}
                        className="w-3/7 rounded-full px-2 py-1 focus:border-secondary text-center"
                        placeholder="قیمت کل"
                        inputMode="numeric"
                        required
                    />
                    <label htmlFor="description">توضیحات اضافه</label>
                    <textarea onChange={e => props.setInformation({
                        ...props.information,
                        description: e.target.value
                    })} id={"description"} className="bg-[#f0f0f0] p-2 w-3/5 rounded-2xl"
                              placeholder="توضیحات"></textarea>
                </section>
            </div>
            <div className="w-2/5 flex flex-row justify-evenly">
                <button type={"button"}
                        className="px-5 py-2 hover:bg-primary bg-secondary cursor-pointer text-white rounded-4xl self-center w-1/3"
                        onClick={() => props.setSecondPage(false)}>صفحه قبلی
                </button>
                <button type={"submit"}
                        className="px-5 py-2 hover:bg-primary cursor-pointer bg-secondary text-white rounded-4xl self-center w-1/3">ثبت
                </button>
            </div>
        </div>
    )
}