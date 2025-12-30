"use client"
import React, { useEffect, useState } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

const RangeSlider = ({ min, max, step, priceRange, setQueryData, queryData }) => {

    // وقتی queryData تغییر کند، state داخلی را هم آپدیت کن
    const [range, setRange] = useState([min, max]);

    useEffect(() => {
        if (queryData && queryData[priceRange]) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setRange(queryData[priceRange]);
        } else {
            setRange([min, max]);
        }
    }, [queryData, min, max, priceRange]);

    const handleChange = (values) => {
        setRange(values);
        setQueryData(prev => ({ ...prev, [priceRange]: values }));
    };
    // تبدیل عدد به فارسی، با یا بدون کاما
    const numberToFa = (num) => {
        let str = num.toString();
        // اگر priceRange هست، جداکننده هزارگان اضافه شود
        if (priceRange === "priceRange") {
            str = Number(num).toLocaleString("en-US"); // انگلیسی با کاما
        }
        // تبدیل اعداد انگلیسی به فارسی
        return str.replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
    };

    return (
        <div style={{ width: 300 }}>
            <div className="w-full flex justify-between">
                {
                    priceRange==="priceRange"? (
                        <>
                            <h4>{numberToFa(range[1])}</h4>
                            <h4>{numberToFa(range[0])}</h4>
                        </>
                    ):(
                        <>
                            <h4>{numberToFa(range[1])}</h4>
                            <h4>{numberToFa(range[0])}</h4>
                        </>
                    )

                }

            </div>
            <Slider
                range
                min={min}
                max={max}
                value={range}
                step={step}
                onChange={handleChange}
                allowCross={false}
            />
        </div>
    );
};

export default RangeSlider;