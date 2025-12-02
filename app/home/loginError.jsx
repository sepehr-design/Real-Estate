import Link from "next/link";

export default function LoginError() {
    return (
        <div className="w-2/7 h-2/5 bg-white rounded-4xl shadow-2xl flex flex-col items-center justify-center gap-10 border-2 border-red-600 p-5">
            <div
                className="text-center text-red-600  border-3 border-red-600 py-3 px-6.5 rounded-full font-bold text-4xl">
                !
            </div>
            <h2 className="font-bold text-2xl">لطفا در سامانه وارد شوید</h2>
            <Link href={"/login"}>
                <button className="bg-secondary text-white py-4 px-6 rounded-4xl shadow-2xl">برای انتقال
                    به صفحه ورود کلیک کنید
                </button>
            </Link>
        </div>
    )
}