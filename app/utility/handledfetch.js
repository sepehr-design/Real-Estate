'use client'
import { toast } from "react-toastify";
import Swal from "sweetalert2";
let hasError = false;
// let serverAddress = 'http://127.0.0.1:8010/'
let serverAddress = 'http://192.168.1.102:8000/'

const TIMEOUT = 20000
export { serverAddress };
const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger"
    },
    buttonsStyling: true
});
const getCookie = () => {
    // return document.cookie.split(";")[0].split("=")[1]

    return document.cookie
        .split(";")
        .find((item) => item.split("=")[0].includes('accessToken'))
        ?.split("=")[1];
};
// import {getCookie} from './nextcookie'
function handleError400(error) {
    hasError = true
    console.log(error)
    for (let item in error) {
        toast.error(error[item][0])
    }

    if (error.message) {
        swalWithBootstrapButtons.fire({
            title: "مشکلی رخ داده است",
            text: error.message,
            icon: "error"
        });
    }
    else if (error.messages) {
        swalWithBootstrapButtons.fire({
            title: "چند مشکل بوجود آمده است",
            text: '',
            icon: "error"
        });
        for (let message of error.messages) {

            toast.error(message)
        }
    }
    else {
        swalWithBootstrapButtons.fire({
            title: "داده ی وارد شده صحیح نمی باشد",
            text: '',
            icon: "error"
        });
    }

    return error

}
function handleError204(error) {
    hasError = false
    Swal.fire("موفقیت آمیز بود")
    setTimeout(() => window.location = '/home', 1000)
    return error
}
function handleError401(error) {
    hasError = true
    Swal.fire('بروز رسانی توکن...')
    setTimeout(() => window.location = '/refresh', 1000)
    return error

}
function handleError404(error) {
    swalWithBootstrapButtons.fire({
        title: "404 ارور ",
        text: 'داده ی مورد نظر یافت نشد',
        icon: "error"
    });
    return error
}
function handleError403(error) {

    hasError = true

    if (error.data.message) {
        swalWithBootstrapButtons.fire({
            title: "مشکلی رخ داده است",
            text: error.message,
            icon: "error"
        });
    }
    else if (error.data.messages) {
        swalWithBootstrapButtons.fire({
            title: "چند مشکل بوجود آمده است",
            text: '',
            icon: "error"
        });
        for (let message of error.messages) {
            console.log(message)
            toast.error(message)
        }


    }


}
function handleError406(error) {
    hasError = true

    if (error.data.message !== undefined) {
        swalWithBootstrapButtons.fire({
            title: error.data.message,
            icon: "error"
        });
        toast.error(error.data.message)
    }
    else if (error.data.messages !== undefined) {
        swalWithBootstrapButtons.fire({
            title: "چند مشکل بوجود آمده است",
            text: '',
            icon: "error"
        });
        for (let message in error.messages) {
            console.log(message)
            toast.error(message)
        }


    }
    return error


}
function handleError418(error) {
    hasError = true

    if (error.message) {
        swalWithBootstrapButtons.fire({
            title: "مشکلی رخ داده است",
            text: error.message,
            icon: "error"
        });
    }
    else if (error.messages) {
        swalWithBootstrapButtons.fire({
            title: "چند مشکل بوجود آمده است",
            text: '',
            icon: "error"
        });
        for (let message of error.messages) {
            console.log(message)
            toast.error(message)
        }


    }
    return error
}
function handleError500() {
    hasError = true

    swalWithBootstrapButtons.fire({
        title: "Critical Error! ",
        text: 'Contact Support...',
        icon: "error"
    });
}
function handleErrorUnknown() {
    hasError = true

    swalWithBootstrapButtons.fire({
        title: "Unknown error occured...",
        text: 'Contact Support...',
        icon: "error"
    });

}



async function handledFetch(
    url,
    options = null,
    onSuccessFunc = () => {
        Swal.fire('Success!')
    },
    handleTimeout = () => {
        Swal.fire('Please try again...')
    },
    method = null,
    body = null,
    headers = null
) {
    const myHeaders = new Headers();
    myHeaders.append("sid", getCookie("accessToken"));
    let prepOptions = {
        'method': method ? method : "GET",
        'headers': headers ? headers : myHeaders,
        'redirect': "follow",
    };
    if (body) {
        myHeaders.append("Content-Type", "application/json");
        prepOptions.body = body
    }



    const controller = new AbortController()
    options ? options.signal = controller.signal : prepOptions.signal = controller.signal

    const timeoutId = setTimeout(() => { controller.abort(); handleTimeout() }, TIMEOUT)
    return fetch(serverAddress + url, options ? options : prepOptions)
        .then((response) => {
            clearTimeout(timeoutId)
            switch (response.status) {
                case 200:
                    return response.json().then((res) => onSuccessFunc(res))

                case 201:
                    return response.json().then((res) => onSuccessFunc(res))
                case 204:
                    return handleError204(response)
                case 400:
                    return response.json().then((response) => handleError400(response))
                case 401:
                    return handleError401(response)
                case 404:
                    return handleError404(response)
                case 403:
                    return response.json().then((response) => handleError403(response))
                case 406:
                    return response.json().then((response) => handleError406(response))
                case 418:
                    return response.json().then((response) => handleError418(response))
                case 500:
                    return handleError500()

                default:
                    handleErrorUnknown()
                    break;
            }



        })
        .then((responseData) => {

            return responseData;
        })
        .catch(error => console.warn(error));

}


/*

        setIsLoading(true)
        const myHeaders = new Headers();
        myHeaders.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "GET",
            headers: myHeaders,
            redirect: "follow",
        };

        handledFetch(`${currentApi}/api/customers/all/`, requestOptions ,successfunction)
            .then((result) => {
                    //Do something with result
                }

                SetAllServerUsers(data);
                setUsers(data);
            })
            .catch((error) => console.error(error)).finally(
                () => { setIsLoading(false) }
            );
*/

export default handledFetch