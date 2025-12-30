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
        const params = new URLSearchParams();

        if (props.queryData.parking != null)
            params.append('parking', Number(props.queryData.parking));

        if (props.queryData.elevator != null)
            params.append('elevator', Number(props.queryData.elevator));

        if (props.queryData.storage != null)
            params.append('storage', Number(props.queryData.storage));

        if (props.queryData.priceRange?.length === 2)
            params.append('price', `${props.queryData.priceRange[0]}-${props.queryData.priceRange[1]}`);

        if (props.queryData.yearRange?.length === 2)
            params.append('year', `${props.queryData.yearRange[0]}-${props.queryData.yearRange[1]}`);

        if (props.queryData.areaRange?.length === 2)
            params.append('area', `${props.queryData.areaRange[0]}-${props.queryData.areaRange[1]}`);

        if (props.queryData.rooms != null)
            params.append('rooms', props.queryData.rooms);

        if (props.queryData.type != null)
            params.append('type', props.queryData.type);

        if (props.queryData.floor != null)
            params.append('floor', props.queryData.floor);

        if (props.queryData.area != null)
            params.append('q', props.queryData.title);

        return `&${params.toString()}`;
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
                        props.setMaxArea(res.max_area);
                        props.setMinArea(res.min_area);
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
            <div className="flex flex-col justify-center items-center mx-auto w-full bg-secondary">
                <div className="sm:w-full h-full grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 p-5">
                    {
                        melks.map((melk) => (
                            <Melk key={melk.id} melk={melk} id={melk.id} />
                        ))
                    }
                </div>
            </div>

    )
}