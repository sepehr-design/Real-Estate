import Link from "next/link";

export default function Navbar(){
    return (
        <nav className="bg-white h-15 shadow-xl fixed top-0 w-full flex items-center justify-between z-50">
            <div className="basis-1/6 mr-5">
                محل لوگو + اسم سایت
            </div>
            <ul className="w-1/2 gap-10 flex items-center justify-evenly flex-row">
                <Link href={"/"}><li className="px-10 py-4 rounded-4xl font-bold text-[#020024] hover:underline transition-all">خانه</li></Link>
                <Link href={"/"}><li className="px-10 py-4 rounded-4xl font-bold text-[#020024] hover:underline  transition-all">سوالات متداول</li></Link>
                <Link href={"/"}><li className="px-10 py-4 rounded-4xl font-bold text-[#020024] hover:underline  transition-all">تماس با ما</li></Link>
                <Link href={"/"}><li className="px-10 py-4 rounded-4xl font-bold text-[#020024] hover:underline  transition-all">درباره ما</li></Link>
            </ul>
            <div className="basis-1/6">
                <Link href={"/login"}><button className="font-bold text-amber-50 bg-secondary p-4 rounded-4xl">ورود به سامانه فایلینگ املاک</button></Link>
            </div>

        </nav>
    )
}