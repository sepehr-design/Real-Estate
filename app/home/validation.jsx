import {getCookie} from "@/app/utility/cookie";

export default function Validation({setIsLoggedIn}, {setLoading}) {
    const accessToken = getCookie("accessToken");
    const refreshToken = getCookie("refreshToken");

    if (!accessToken || !refreshToken || accessToken === "" || refreshToken === "") {
        setIsLoggedIn(true);//false
        setLoading(false);
    } else {
        setIsLoggedIn(true);
        setLoading(false);
    }
}