"use client";
import Melk from "@/app/home/melk";
import { useEffect, useState } from "react";
import handledFetch from "@/app/utility/handledfetch";
import { getCookie } from "@/app/utility/cookie";
import Loading from "@/app/loading";

export default function EntityLoader(props) {
    const [melks, setMelks] = useState([]);
    const [loading, setLoading] = useState(false);

    function makeQuery() {
        let str = '';
        if (props.queryData.parking!==undefined)str += `&parking=${Number(props.queryData.parking)}`;
        if (props.queryData.elevator!==undefined)str += `&elevator=${Number(props.queryData.elevator)}`;
        if (props.queryData.storage!==undefined)str += `&storage=${Number(props.queryData.storage)}`;
        if (props.queryData.priceRange!==undefined)str += `&price=${props.queryData.priceRange[0]}-${props.queryData.priceRange[1]}`;
        return str;
    }

    const loadData = async () => {
        setLoading(true);

        const myHeaders2 = new Headers();
        myHeaders2.append("Content-Type", "application/json");
        myHeaders2.append("Authorization", getCookie("accessToken"));

        const requestOptions = {
            method: "GET",
            headers: myHeaders2,
            redirect: "follow",
        };

        try {
            if (props.query === true) {
                console.log(makeQuery());
                await handledFetch(
                    `search/supersearch/?page=${props.page}${makeQuery()}`,
                    requestOptions,
                    (res) => {
                        console.log(res);
                        props.setMaxPage(res.last_page);
                        setMelks(res.properties);
                    }
                );
            } else {
                await handledFetch(
                    `property/management/?page=${props.page}`,
                    requestOptions,
                    (res) => {
                        props.setMaxPage(res.last_page);
                        props.setMaxPrice(res.max_price);
                        props.setMinPrice(res.min_price);
                        setMelks(res.properties);
                    }
                );
            }
        } finally {
            setLoading(false);
            props.setLoadData(false);
        }
    };
    useEffect(() => {
        if (props.loadData === true) {
            loadData();
        }
    }, [props.loadData, props.page]);

    if (loading)  return <Loading />;
    return (
            <div className="flex flex-col justify-center items-center mx-auto w-full">
                <div className="bg-secondary w-full h-full flex flex-row gap-3 flex-wrap items-center justify-start p-5">
                    {
                        melks.map((melk) => (
                            <Melk key={melk.id} melk={melk} id={melk.id} />
                        ))
                    }
                </div>
            </div>

    )
}