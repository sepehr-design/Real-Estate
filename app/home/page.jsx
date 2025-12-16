"use client"
import Loading from "@/app/loading";
import Sidebar from "@/app/home/sidebar";
import {Suspense, useState} from "react";
import EntityLoader from "@/app/home/entityLoader";
import LoginError from "@/app/home/loginError";
import {useAuth} from "@/app/home/AuthContext";
import superArrow from "@/app/assets/line_start_arrow_notch_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import Image from "next/image";


export default function Home() {
    const [page, setPage] = useState(1);
    const minPage = 1;
    const [maxPage,setMaxPage] = useState(1) ;
    const handleMin = () =>{
        setPage(Math.max(page - 1, minPage))
    }
    const handleMax = () =>{
        setPage(Math.min(page + 1, maxPage))
    }
    const {isLoggedIn, setIsLoggedIn , loading} = useAuth();
    const [details, setDetails] = useState(false);
    return (
        <div className="flex flex-col items-center justify-center min-h-[100vh] h-full w-full login-page overflow-x-hidden">
            {
                loading ? <Loading/> :
                    isLoggedIn ?
                        (
                            <div className="w-[100vw] min-h-[100vh] h-full overflow-x-hidden">
                                <Sidebar setIsLoggedIn={setIsLoggedIn} />
                                <div className="w-[calc(100%-60px)] h-full not-sm:mx-auto mt-[25px] sm:mr-[50px] flex flex-col gap-5 justify-center items-center">
                                    <div className="flex flex-col h-[30vh] bg-white w-full sm:w-9/10 rounded-2xl shadow-2xl"></div>
                                    <div className="flex flex-row items-center justify-center min-h-[60vh] w-9/10 rounded-2xl h-full mb-5">
                                        <Suspense fallback={<Loading/>}>
                                            <EntityLoader page={page} setMaxPage={setMaxPage} maxPage={maxPage} />
                                        </Suspense>
                                    </div>
                                    <div className="flex flex-row gap-1 w-full items-center justify-center">
                                        <button onClick={()=>setPage(maxPage)} className="p-2 rounded-full"><Image src={superArrow} alt={"superArrow"} className="transform-[rotate(180deg)]"/></button>
                                        <button onClick={handleMax} className="p-2 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className="transform-[rotate(-90deg)]" fill="#ffffff"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></button>
                                        <div className="text-white">{page}</div>
                                        <button onClick={handleMin} className="p-2 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className="transform-[rotate(90deg)]" fill="#ffffff"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></button>
                                        <button onClick={()=>setPage(1)} className="p-2 rounded-full"><Image src={superArrow} alt={"superArrow"} className="transform-[rotate(0deg)]"/></button>
                                    </div>
                                </div>


                            </div>

                        ) : <LoginError/>
            }
        </div>

    )
}