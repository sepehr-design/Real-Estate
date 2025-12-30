"use client"
import Loading from "@/app/loading";
import Sidebar from "@/app/home/sidebar";
import {Suspense, useState} from "react";
import EntityLoader from "@/app/home/entityLoader";
import LoginError from "@/app/home/loginError";
import {useAuth} from "@/app/home/AuthContext";
import superArrow from "@/app/assets/line_start_arrow_notch_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import Image from "next/image";
import Search from "@/app/home/search";


export default function Home() {
    const [page, setPage] = useState(1);
    const minPage = 1;
    const [maxPage,setMaxPage] = useState(1) ;
    const [maxPrice,setMaxPrice] = useState(100) ;
    const [maxArea,setMaxArea] = useState(100) ;
    const [minArea,setMinArea] = useState(1) ;
    const [minPrice,setMinPrice] = useState(0) ;
    const [query, setQuery] = useState(false);
    const [queryData, setQueryData] = useState({});
    const [loadData, setLoadData] = useState(true);
    const handleMin = () =>{
        setLoadData(true);
        setPage(Math.max(page - 1, minPage))
    }
    const handleMax = () =>{
        setLoadData(true);
        setPage(Math.min(page + 1, maxPage))
    }
    const {isLoggedIn, setIsLoggedIn , loading} = useAuth();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen h-full w-full login-page overflow-x-hidden">
            {
                loading ? <Loading/> :
                    isLoggedIn ?
                        (
                            <div className="w-screen min-h-screen h-full overflow-x-hidden">
                                <Sidebar setIsLoggedIn={setIsLoggedIn} />
                                <div className="w-[calc(100%-60px)] h-full not-sm:mx-auto mt-[25px] sm:mr-[50px] flex flex-col gap-5 justify-center items-center">
                                    <div className="flex flex-row min-h-[40vh] bg-white w-full sm:w-9/10 rounded-2xl shadow-2xl overflow-hidden">
                                        <Search setQuery={setQuery} setQueryData={setQueryData} maxPrice={maxPrice} minPrice={minPrice} queryData={queryData} setLoadData={setLoadData} maxArea={maxArea} minArea={minArea}/>
                                    </div>
                                    <div className="flex flex-row items-center justify-center min-h-[60vh] w-9/10 rounded-2xl h-full mb-5">
                                        <Suspense fallback={<Loading/>}>
                                            <EntityLoader page={page} setMaxPage={setMaxPage} maxPage={maxPage} query={query} setMaxPrice={setMaxPrice} queryData={queryData} setMinPrice={setMinPrice} loadData={loadData} setLoadData={setLoadData} setMaxArea={setMaxArea} setMinArea={setMinArea}/>
                                        </Suspense>
                                    </div>
                                    <div className="flex flex-row gap-1 w-full items-center justify-center mb-5">
                                        <button style={page===maxPage?{visibility:"hidden"}:{visibility:"visible"}} onClick={()=>{
                                            setLoadData(true);
                                            setPage(maxPage)
                                        }} className="cursor-pointer p-2 rounded-full"><Image src={superArrow} alt={"superArrow"} className="transform-[rotate(180deg)]"/></button>
                                        <button style={page===maxPage?{visibility:"hidden"}:{visibility:"visible"}} onClick={handleMax} className="cursor-pointer p-2 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className="transform-[rotate(-90deg)]" fill="#ffffff"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></button>
                                        <div className="text-white">{page}</div>
                                        <button style={page===1?{visibility:"hidden"}:{visibility:"visible"}} onClick={handleMin} className="cursor-pointer p-2 rounded-full"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className="transform-[rotate(90deg)]" fill="#ffffff"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg></button>
                                        <button style={page===1?{visibility:"hidden"}:{visibility:"visible"}} onClick={()=>{
                                            setLoadData(true);
                                            setPage(1)
                                        }} className="cursor-pointer p-2 rounded-full"><Image src={superArrow} alt={"superArrow"} className="transform-[rotate(0deg)]"/></button>
                                    </div>
                                </div>


                            </div>

                        ) : <LoginError/>
            }
        </div>

    )
}