import exit from "@/app/assets/exit_to_app_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import add from "@/app/assets/add_box_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import heart from "@/app/assets/favorite_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import home from "@/app/assets/home_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
import Image from "next/image";
import {removeCookie} from "@/app/utility/cookie";
import Link from "next/link";
import {useAuth} from "@/app/home/AuthContext";

export default function Sidebar(){
    const {setIsLoggedIn } = useAuth();
    return(
        <>
            <nav className="hidden sm:flex flex-col justify-between items-center px-1.5 py-2 fixed right-0 top-0 h-[100vh] bg-secondary shadow-2xl w-[50px] overflow-hidden  z-50">
                <div>logo</div>
                <div>
                    <Link href="/home"><button className="flex flex-row-reverse justify-between py-2 text-white w-full"><div className="w-[50px] flex justify-center items-center"><Image src={home} alt={"home"}/></div></button></Link>
                    <Link href="/home/createMelk"><button className="flex flex-row-reverse justify-between py-2 text-whitew-full"><div className="w-[50px] flex justify-center items-center"><Image width={28} src={add} alt={"add"}/></div></button></Link>
                    <button className="flex flex-row-reverse justify-between py-2 text-white w-full"><div className="w-[50px] flex justify-center items-center"><Image width={28} src={heart} alt={"favorite"}/></div></button>
                </div>
                <button className="flex flex-row-reverse w-[50px] justify-center items-center py-2  text-white " onClick={()=>{removeCookie();setIsLoggedIn(false)}}><Image width={28} src={exit} alt={"exit"}/></button>
            </nav>
            <nav className="flex sm:hidden flex-row-reverse justify-between items-center px-2 fixed top-0 bg-secondary shadow-2xl w-full overflow-hidden z-50">
                <div>logo</div>
                <div></div>
                <ul>
                    <Link href="/home"><li></li></Link>
                    <Link href="/home/createMelk"><li></li></Link>
                    <Link href="/home"><li></li></Link>


                    <Link href="/home"><li><button className="flex flex-row-reverse w-[50px] justify-center items-center py-2  text-white " onClick={()=>{removeCookie();setIsLoggedIn(false)}}>خروج<Image width={28} src={exit} alt={"exit"}/></button></li></Link>

                </ul>
            </nav>
        </>

    )
}