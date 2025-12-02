import Link from "next/link";

export default function FooterAction(){
    return (
        <div className="min-h-[40vh] flex justify-start items-center mt-5 flex-col bg-[#f6f6f6]">
            <hr className="border-solid border w-9/10 border-[#e9e9e9]"/>
            <div className="flex justify-evenly items-center sm:items-start flex-col sm:flex-row w-full">
                <div className="flex justify-center flex-col w-4/5 sm:w-1/5">
                    <h2 className="font-bold text-4xl my-10">مشخصات تماس</h2>
                    <h3 className="text-3xl font-bold my-5 text-[#667085]">ایران ،تهران ،------</h3>
                    <div className="flex-row flex justify-between pl-5"><h3 className="text-xl my-1 text-[#667085]">واحد فروش :</h3><h3 className="text-2xl my-1 text-[#667085]">*********</h3></div>
                    <div className="flex-row flex justify-between pl-5"><h3 className="text-xl my-1 text-[#667085]">واحد پشتیبانی :</h3><h3 className="text-2xl my-1 text-[#667085]">*********</h3></div>
                </div>
                <div className="flex justify-center flex-col w-4/5 sm:w-1/5">
                    <h2 className="font-bold text-4xl my-10">-----</h2>
                    <Link href={"/"}><h3 className="text-xl my-3 text-[#667085]">چشم انداز</h3></Link>
                    <Link href={"/"}><h3 className="text-xl my-3 text-[#667085]">تیم -----</h3></Link>
                    <Link href={"/"}><h3 className="text-xl my-3 text-[#667085]">اخبار</h3></Link>
                </div>
                <div className="flex justify-center flex-col w-4/5 sm:w-1/5">
                    <h2 className="font-bold text-4xl my-10">پشتیبانی</h2>
                    <Link href={"/"}><h3 className="text-xl my-3 text-[#667085]">سوالات متداول</h3></Link>
                    <Link href={"/"}><h3 className="text-xl my-3 text-[#667085]">پشتیبانی</h3></Link>
                    <Link href={"/"}><h3 className="text-xl my-3 text-[#667085]">تماس با ما</h3></Link>
                </div>
            </div>
            <hr className="border-solid border w-9/10 border-[#e9e9e9] my-10"/>
        </div>
    )
}