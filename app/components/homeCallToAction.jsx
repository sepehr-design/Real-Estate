import toAction from "./toAction.webp";
import Image from "next/image"
import Link from "next/link";
export default function HomeCallToAction(){
    return (
        <div className="h-[90vh] landing-page flex flex-col sm:flex-row items-center justify-center mt-15">
            <section className="basis-1/2 size-full flex flex-col justify-center items-start">
                <h1 className="text-3xl text-[#020024] font-bold mx-auto text-shadow-[1px_1px_3px_rgba(0,0,0,0.7)]">سریع ترین و مدرن ترین سامانه <span className="text-white">فایلینگ املاک</span></h1>
                <h2 className="text-2xl text-[#0f0d34] font-bold mx-auto mt-5 text-shadow-[1px_1px_3px_rgba(0,0,0,0.7)]">مدیریت املاک خود را به ما بسپارید.</h2>
                <Link href="/login" className="self-center"><button className="bg-secondary py-5 px-15 self-center mt-10 text-amber-50 rounded-2xl shadow-2xl text-2xl font-bold cursor-pointer">هم اکنون شروع کنید</button></Link>
            </section>
            <section className="basis-1/2 size-full flex justify-center items-center">
                <div className="w-full h-7/10 self-center sm:transform-[perspective(50rem)_rotateY(15deg)_translateX(10%)]">
                    <Image src={toAction} alt="نمونه ای از سامانه"/>
                </div>
            </section>

        </div>
    )
}
