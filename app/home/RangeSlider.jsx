"use client"
import React, { useState, useEffect } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

const RangeSlider = (props) => {

    const numCon = (num = 0) =>
        Number(num || 0).toLocaleString("fa-IR");

    const [range, setRange] = useState([0, 0]);
    const [ready, setReady] = useState(false);

    // وقتی دیتا از سرور رسید
    useEffect(() => {
        if (props.min != null && props.max != null) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setRange([props.min, props.max]);
        }
    }, [props.min, props.max]);

    const handleChange = (values) => {
        setRange(values);
        props.setQueryData((prev) => ({...prev, priceRange: values}));
    };

    // جلوگیری از رندر اسلایدر قبل از آماده شدن دیتا

    return (
        <div style={{ width: 250, margin: '50px auto' }}>
            <h3>
                رنج انتخابی: {numCon(range[0])} تا {numCon(range[1])}
            </h3>

            <Slider
                range
                min={props.min}
                max={props.max}
                value={range}
                step={100000}
                onChange={handleChange}
                allowCross={false}
            />
        </div>
    );
};

export default RangeSlider;
