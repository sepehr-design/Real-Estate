import landingPic from "./assets/1616763185982.jpg"
import Image from "next/image";
import commandKey from "./assets/keyboard_command_key_24dp_000000_FILL0_wght400_GRAD0_opsz40.svg"
import commandKeyWhite from "./assets/keyboard_command_key_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz40.svg"
import patient from "./assets/patient_list_24dp_000000_FILL0_wght400_GRAD0_opsz40.svg"
import patientWhite from "./assets/patient_list_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz40.svg"
import groups from "./assets/groups_2_24dp_000000_FILL0_wght400_GRAD0_opsz40.svg"
import groupsWhite from "./assets/groups_2_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz40.svg"
import toAction from "./components/toAction.webp"
import cIcon from "./assets/nutrition_24dp_75FB4C_FILL0_wght400_GRAD0_opsz40.svg"
import HomeCallToAction from "@/app/components/homeCallToAction";
import FooterAction from "@/app/components/footerAction";
import Navbar from "@/app/components/navbar";

export default function Home() {
    return (
        <>
            <Navbar/>
            <HomeCallToAction/>
            <main className="mt-15 flex flex-col items-center justify-center">
                <div className="flex flex-col items-center justify-center w-full">
                    <h2 className="text-4xl font-bold text-shadow-lg mb-5 text-center sm:text-start">روشی مدرن برای آگهی
                        های املاک</h2>
                    <p className="text-center text-2xl text-[#3a3737] w-4/5">به ----- خوش آمدید ! ما با استفاده از ابزار
                        مدرن و چشم نواز مدیریت فایلینگ شما را به یک پله بالا تر می بریم <br/> CRM طراحی شده توسط تیم ما
                        با استفاده از فیلتر های پیشرفته و دقیق راه های پیشرفت را برای شما باز میکند<br/>همه‌چیز برای
                        موفقیت شما در اینجا مهیاست. به ما اعتماد کنید و کارهای پیچیده را ساده‌تر کنید!</p>
                </div>
                <div className="flex flex-col items-center justify-center w-full my-10">
                    <div
                        className="flex flex-col-reverse sm:flex-row items-start justify-start w-4/5 bg-primary rounded-4xl">
                        <div
                            className="basis-1/2 p-5 flex flex-col items-center justify-start w-full h-[-webkit-fill-available]">
                            <h2 className="text-secondary text-3xl font-bold mt-10 text-shadow-lg">فایلینگ اجاره و فروش ملک مسکونی و
                                تجاری</h2>
                            <p className="mt-10">یکی از بهترین ابزارهای مشاورین املاک، داشتن یک سیستم فایلینگ قوی و
                                به‌روز است که می‌تواند به آن‌ها در مدیریت بهتر اطلاعات ملک‌ها، جستجوی سریع‌تر و ارائه
                                خدمات دقیق‌تر به مشتریان کمک کند. با استفاده از سامانه فایل، شما به ابزارهای پیشرفته‌ای
                                دسترسی خواهید داشت که همه‌چیز را از مدیریت فایل‌ها تا پیگیری مشتریان ساده‌تر و کارآمدتر
                                می‌کند. همین امروز با پیوستن به ما، کسب‌وکار خود را ارتقاء دهید.</p>
                        </div>
                        <div className="basis-1/2 p-10">
                            <Image src={landingPic} alt={"عکس لندینگ"} className="rounded-4xl"/>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center w-full">
                    <h2 className="text-4xl font-bold text-shadow-lg mb-5">چرا ------ را انتخاب کنم؟</h2>
                    <p className="text-center text-2xl text-[#3a3737] w-9/10 sm:w-3/5">اگر به دنبال یه فایلینگ قوی و
                        بروز هستی که تمام اطلاعات فایل رو به صورت کامل تکمیل میکنه! اگر دنبال فایل های شخصی هستی! اگر به
                        دنبال فایل های منطقه خودت هستی! و...</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center w-8/10 gap-10 my-10">
                    <div
                        className="p-5 basis-1/3 h-[400px] bg-amber-500 rounded-4xl relative overflow-hidden hover:transform-[translateY(-5%)] transition-all">
                        <div>
                            <Image src={commandKey} alt={"icon"} width={150} className="w-[100px] sm:w-[150px]"/>
                        </div>
                        <h3 className="font-bold text-2xl">کیفیت و مدرنیته</h3>
                        <p className="mt-5 text-[#3a3737]">با رابط بصری مدرن بهترین و با کیفیت ترین سایت فایلینگ را برای
                            ارائه فایل های با کیفیت به مشاورین املاک پیاده سازی کرده ایم.</p>
                        <div className="absolute bottom-[-55px] left-[-55px]">
                            <Image src={commandKeyWhite} alt={"icon"} width={150} className="w-[100px] sm:w-[150px]"/>
                        </div>
                    </div>
                    <div
                        className="p-5 basis-1/3 h-[400px] bg-emerald-500 rounded-4xl relative overflow-hidden hover:transform-[translateY(-5%)] transition-all">
                        <div>
                            <Image src={patient} alt={"icon"} width={150} className="w-[100px] sm:w-[150px]"/>
                        </div>
                        <h3 className="font-bold text-2xl">پشتیبانی حرفه ای</h3>
                        <p className="mt-5 text-[#3a3737]">یک از نیازهای اساسی و مهم مشاورین املاک پشتیبانی حرفه ای
                            سامانه در زمان بروز مشکل است.</p>
                        <div className="absolute bottom-[-55px] left-[-55px]">
                            <Image src={patientWhite} alt={"icon"} width={150} className="w-[100px] sm:w-[150px]"/>
                        </div>
                    </div>
                    <div
                        className="p-5 basis-1/3 h-[400px] bg-red-500 rounded-4xl relative overflow-hidden hover:transform-[translateY(-5%)] transition-all">
                        <div className="mr-5">
                            <Image src={groups} alt={"icon"} width={150} className="w-[100px] sm:w-[150px]"/>
                        </div>
                        <h3 className="font-bold text-2xl">ابزار های فایلینگ</h3>
                        <p className="mt-5 text-[#3a3737]">داشتن تمامی ابزار برای مشاور املاک در یک پلتفرم مرجع یکی از
                            الزامات کار در حوزه ملک است.</p>
                        <div className="absolute bottom-[-55px] left-[-55px]">
                            <Image src={groupsWhite} alt={"icon"} width={150} className="w-[100px] sm:w-[150px]"/>
                        </div>
                    </div>

                </div>
                <div className="flex flex-col sm:flex-row items-start justify-center w-full gap-2">
                    <div className="basis-1/2">
                        <Image src={toAction} alt={"نمونه کار"}/>
                    </div>
                    <div className="basis-1/2 p-4 sm:pl-15">
                        <h2 className="text-2xl text-shadow-sm mb-5 bg-amber-100 rounded-4xl px-5 py-2 text-amber-400 w-fit">چه
                            کاری انجام می‌دهیم؟</h2>
                        <h3 className="text-3xl font-bold my-5">فایل رسانی هوشمند یا سامانه فایلینگ املاک</h3>
                        <p className="text-2xl text-[#3a3737] ">----- جهت سهولت و صرفه جویی در زمان و هزینه برای مشاورین
                            املاک طراحی و اجرا شده است. مشاورین عزیز با استفاده از فیلتر پیشرفته می توانند فایل های
                            مطابق با درخواست خود را در سریعترین زمان مشاهده نمایند.</p>
                        <hr className="border-t-2 border-dashed my-6 text-secondary"/>
                        <div className="flex flex-row flex-wrap gap-2">
                            <div className="w-[48%] mb-5">
                                <div className="flex flex-row"><Image src={cIcon} alt={"icon"} width={40}/><h4
                                    className="text-2xl font-bold">فایل های کامل و بروز</h4></div>
                                <p className="font-light text-xl">آگهی های ملک در پلتفرم ----- به صورت کامل تکمیل
                                    می‌شوند.</p>
                            </div>
                            <div className="w-[48%] mb-5">
                                <div className="flex flex-row"><Image src={cIcon} alt={"icon"} width={40}/><h4
                                    className="text-2xl font-bold">فیلتر فوق هوشمند</h4></div>
                                <p className="font-light text-xl">یک ابزار قوی و حرفه ای که بتوان آگهی های ملک را فیلتر
                                    کند.</p>
                            </div>
                            <
                                div className="w-[48%] mb-5">
                                <div className="flex flex-row"><Image src={cIcon} alt={"icon"} width={40}/><h4
                                    className="text-2xl font-bold">هماهنگ با همه پلتفرم ها</h4></div>
                                <p className="font-light text-xl">فایلینگ ----- به صورت کاربر پسند طراحی شده
                                    است.</p>
                            </div>
                            <div className="w-[48%] mb-5">
                                <div className="flex flex-row"><Image src={cIcon} alt={"icon"} width={40}/><h4
                                    className="text-2xl font-bold">CRM اختصاصی املاک</h4></div>
                                <p className="font-light text-xl">فایلینگ املاک ----- دارای یک CRM اختصاصی برای
                                    املاک است.</p>
                            </div>
                        </div>
                    </div>

                </div>


            </main>
            <FooterAction/>
        </>
    );
}
