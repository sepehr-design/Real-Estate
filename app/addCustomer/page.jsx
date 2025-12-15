import {useAuth} from "@/app/home/AuthContext";
import Loading from "@/app/loading";
import LoginError from "@/app/home/loginError";
import Sidebar from "@/app/home/sidebar";

export default function AddCustomer() {
    const {isLoggedIn , loading} = useAuth();
    return(
        <div className="flex flex-col items-center justify-center h-[180vh] sm:h-[100vh] w-[100vw] login-page">
            {
                loading ? <Loading/> :
                    isLoggedIn ? (
                        <div className="w-[100vw] min-h-[100vh] h-full">
                            <Sidebar/>
                            <div className="w-[calc(100%-5px)] sm:w-[calc(100%-50px)] h-full not-sm:mt-[20px] sm:mr-[50px] flex flex-col gap-5 justify-center items-center">

                            </div>
                        </div>
                    ) : <LoginError/>
            }
        </div>
    )
}