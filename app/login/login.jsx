"use client"
import {useEffect, useRef, useState} from "react";
import {serverAddress} from "@/app/utility/handledfetch";
import Loader from "@/app/login/loader";
import Swal from "sweetalert2";
import {setCookie} from "@/app/utility/cookie.js";
import {useRouter} from "next/navigation";
import {useAuth} from "@/app/home/AuthContext";

export default function LoginForm() {
    const router = useRouter();
    const [checked, setChecked] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [loading, setLoading] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '']);
    const [otpSent, setOtpSent] = useState(false);
    const [timeLimit, setTimeLimit] = useState(0);
    const inputRefs = useRef([]);
    const {setIsLoggedIn} = useAuth();
    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        if (!otpSent){
            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "application/json");
            const raw = {
                "phone_number": phoneNumber,
                "code": ""
            }
            const requestOptions = {
                method: "POST",
                headers: myHeaders,
                body: JSON.stringify(raw),
                redirect: "follow",
            }
            await fetch(`${serverAddress}accounts/logister`, requestOptions)
                .then((result) => {
                    console.log(result)
                    if (result.status === 200){
                        setChecked(true);
                        setOtpSent(true);
                        setTimeLimit(120);
                        return result.json();
                    }
                    if (result.status === 400) return Swal.fire({
                        icon: "error",
                        title: "مشکلی پیش آمده !",
                    })
                    if (result.status === 406) {
                        return Swal.fire({
                            icon: "error",
                            title: "مشکلی پیش آمده 406!",
                        })
                    }
                    if (result.status === 411) return Swal.fire({
                        icon: "error",
                        title: "مشکلی پیش آمده 411!",
                    })
                }).then((result) => {
                    console.log(result)
                }).catch((error) => {console.log(error)})
                .finally(() => {
                    setLoading(false);
                })
        }
        else {
            return Swal.fire({
                icon: "error",
                title: `لطفا ${timeLimit} ثانیه صبر کنید . . . `,
            })
        }
    }
    const handleChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value !== '' && index < otp.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };
    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace') {
            if (otp[index] === '' && index > 0) {
                inputRefs.current[index - 1]?.focus();
            }
        }
        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
        if (e.key === 'ArrowRight' && index < otp.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };
    const clearOtp = () => {
        setOtp(Array(otp.length).fill(""));
        inputRefs.current.forEach(input => {
            if (input) input.value = "";
        });
        inputRefs.current[0]?.focus();
    };
    function login(e) {
        let success = false;
        e.preventDefault();
        setLoading(true);
        const newOtp = `${otp[0]}${otp[1]}${otp[2]}${otp[3]}`;
        if (newOtp.length !== 4) return Swal.fire({
            icon: "error",
            title: "لطفا پر کنید",
        })
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        const raw = {
            "phone_number": phoneNumber,
            "code": newOtp
        }
        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: JSON.stringify(raw),
            redirect: "follow",
        }
        fetch(`${serverAddress}accounts/check_otp`, requestOptions)
            .then((result) => {
                console.log(result)
                if (result.status === 200){
                    success=true;
                    return result.json();
                }
                if (result.status === 400) return Swal.fire({
                    icon: "error",
                    title: "مشکلی پیش آمده !",
                    text: result.message,
                })
                if (result.status === 404) return Swal.fire({
                    icon: "error",
                    title: "مشکلی پیش آمده 2!",
                    text: result.message,
                })

            })
            .then((res => {
                if (success){
                    console.log(res);
                    setCookie(res)
                    setIsLoggedIn(true)
                    return router.push("/home")
                }

            }))
            .catch((err) => {
                console.log(err)
            })
            .finally(() => {
                clearOtp();
                setLoading(false);
            })
    }
    useEffect(() => {
        if (!otpSent) return;

        const interval = setInterval(() => {
            setTimeLimit(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setOtpSent(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [otpSent]);

    return (
        checked ? (
            <form onSubmit={login} className="flex flex-col items-center justify-center">
                <h2 className="font-bold text-xl">کد ارسال شده را وارد کنید</h2>
                {
                    <div className="flex gap-2.5 justify-center mt-4 flex-row-reverse">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => {
                                    inputRefs.current[index] = el;
                                }}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="size-12.5 text-center text-2xl border-[#ddd] rounded-2xl border-2 border-solid outline-none transition-[border-color_0.3s_ease] focus:border-secondary focus:shadow-[0_0_5px_rgba(0,123,255,0.3)] not-placeholder-shown:border-primary"
                                autoFocus={index === 0}
                            />
                        ))}
                    </div>
                }
                <div className="flex flex-col items-center justify-center my-3 gap-2">
                    <h2>کد به شما ارسال شد ...</h2>
                    {
                        otpSent?(<button className="hover:shadow-none!">ارسال دوباره در {timeLimit}</button>):(<button onClick={handleSubmit} className="cursor-pointer text-primary hover:shadow-none! hover:underline">ارسال دوباره</button>)
                    }
                </div>
                <button type="submit" className="text-white bg-secondary rounded-4xl px-8 py-3 mb-3"
                        disabled={loading}>{
                    loading ? <Loader/> : "تایید"
                }</button>
                <div className="text-primary underline cursor-pointer" onClick={() => {
                    setChecked(false)
                    setLoading(false)
                }}>تغییر شماره
                    تلفن
                </div>
            </form>
        ) : (<form onSubmit={handleSubmit} className="flex flex-col items-center justify-evenly h-full">
            <h2 className="font-bold text-2xl text-secondary">به ----- خوش آمدید</h2>
            <h2 className="font-bold text-xl text-center">برای ورود شماره تلفن خود را وارد کنید</h2>
            <label>
                <input placeholder="+98XXXXXXXXXX" title="شماره تلفن خود را وارد کنید" type={"tel"} required
                       onChange={(e) => setPhoneNumber(e.target.value)}
                       className="h-12.5 text-center text-2xl border-[#ddd] rounded-2xl border-2 border-solid outline-none transition-[border-color_0.3s_ease] focus:border-secondary focus:shadow-[0_0_5px_rgba(0,123,255,0.3)] not-placeholder-shown:border-primary"
                />
            </label>
            <button className="text-white bg-secondary rounded-4xl px-8 py-3" disabled={loading}>{
                loading ? <Loader/> : "ارسال کد تایید"
            }</button>
        </form>)
    )
}