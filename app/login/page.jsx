import LoginForm from "@/app/login/login";

export default function Login() {
    return (
        <div className="login-page h-[100vh] w-[100vw] flex flex-col items-center justify-center">
            <div className="w-6/7 sm:w-3/7 xl:w-2/7 h-3/7 bg-white rounded-4xl shadow-2xl flex flex-col items-center justify-center">
                <LoginForm/>
            </div>

        </div>
    )
}