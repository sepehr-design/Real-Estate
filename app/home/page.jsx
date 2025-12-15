"use client"
import Loading from "@/app/loading";
import Sidebar from "@/app/home/sidebar";
import {Suspense, useState} from "react";
import EntityLoader from "@/app/home/entityLoader";
import LoginError from "@/app/home/loginError";
import {useAuth} from "@/app/home/AuthContext";


export default function Home() {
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
                                            <EntityLoader/>
                                        </Suspense>
                                    </div>
                                </div>


                            </div>

                        ) : <LoginError/>
            }
        </div>

    )
}