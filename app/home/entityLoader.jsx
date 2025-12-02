"use client";
import Melk from "@/app/home/melk";
import { useEffect, useState } from "react";
import handledFetch from "@/app/utility/handledfetch";
import { getCookie } from "@/app/utility/cookie";
import Loading from "@/app/loading";

export default function EntityLoader() {
    const [melks, setMelks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const myHeaders2 = new Headers();
        myHeaders2.append("Content-Type", "application/json");
        myHeaders2.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "GET",
            headers: myHeaders2,
            redirect: "follow",
        };

        handledFetch("property/management/", requestOptions,(res)=>{
            console.log(res);
            setMelks(res.properties);
        })

            .finally(() => setLoading(false));
    }, []);

    if (loading)  return <Loading />;
    return (
            <div className="flex flex-col justify-center items-center mx-auto">
                <div className="bg-secondary w-full h-full flex flex-row gap-5 flex-wrap items-center justify-start p-5">
                    {
                        melks.map((melk) => (
                            <Melk key={melk.id} melk={melk}/>
                        ))
                    }
                </div>
            </div>

    )
}