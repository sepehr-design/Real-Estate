import RangeSlider from "@/app/home/RangeSlider";
import filterOn from "@/app/assets/filter_alt_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import filterOff from "@/app/assets/cancel_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
import Image from "next/image";

export default function Search(props) {
    const date = new Date();
    return (
        <>
            <section className="basis-3/7 flex flex-col pr-5 gap-3 justify-evenly">
                <div className="basis-1/4 flex flex-row items-center justify-between">
                    <h4>متراژ</h4>
                    <RangeSlider min={props.minArea} max={props.maxArea} setQueryData={props.setQueryData}
                                 priceRange={"areaRange"} step={1} queryData={props.queryData}/>
                </div>
                <div className="basis-1/4 flex flex-row items-center justify-between">
                    <h4>رنج قیمت</h4>
                    <RangeSlider min={props.minPrice} max={props.maxPrice} setQueryData={props.setQueryData}
                                 priceRange={"priceRange"} step={100000} queryData={props.queryData}/>
                </div>
                <div className="basis-1/4 flex flex-row items-center justify-between">
                    <h4>سال ساخت</h4>
                    <RangeSlider min={1300} max={date.getFullYear() - 620} setQueryData={props.setQueryData}
                                 priceRange={"yearRange"} step={1} queryData={props.queryData}/>
                </div>


            </section>
            <section className="basis-4/7 flex flex-col items-center justify-center">
                <div
                    className="flex flex-row items-center justify-center rounded-t-2xl bg-gray-200 w-4/5 h-2/5 overflow-hidden">
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center"
                               htmlFor={"roomS"}>تعداد اتاق</label>
                        <input onChange={e => props.setQueryData(prev => ({
                            ...prev,
                            rooms:
                                e.target.value === ""
                                    ? null
                                    : e.target.value
                        }))}
                               value={props.queryData?.rooms || ""}
                               type={"number"} id="roomS" placeholder="بدون محدودیت"
                               className="basis-1/2 w-full px-2 py-1 text-sm focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"/>
                    </div>
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center"
                               htmlFor={"typeS"}>کاربری</label>
                        <select
                            value={props.queryData?.type || ""}
                            onChange={e =>
                                props.setQueryData(prev => ({
                                    ...prev,
                                    type: e.target.value === "" ? null : e.target.value
                                }))
                            }
                            className="basis-1/2 w-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            id={"typeS"} required>
                            <option value="">بدون فیلتر</option>
                            <option value={"residential"}>مسکونی</option>
                            <option value={"office"}>اداری</option>
                            <option value={"commercial"}>تجاری</option>
                            <option value={"industrial"}>صنعتی</option>
                        </select>
                    </div>
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center"
                               htmlFor={"floorS"}>طبقه</label>
                        <input onChange={e => props.setQueryData(prev => ({
                            ...prev,
                            floor:
                                e.target.value === ""
                                    ? null
                                    : e.target.value
                        }))}
                               value={props.queryData?.floor || ""}
                               type={"number"} id="floorS" placeholder="بدون محدودیت"
                               className="basis-1/2 w-full px-2 py-1 text-sm focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"/>
                    </div>
                </div>
                <div
                    className="flex flex-row items-center justify-center rounded-b-2xl bg-gray-200 w-4/5 h-2/5 overflow-hidden">
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center"
                               htmlFor={"elevatorS"}>آسانسور</label>
                        <select
                            onChange={e =>
                                props.setQueryData(prev => ({
                                    ...prev,
                                    elevator:
                                        e.target.value === ""
                                            ? null
                                            : Boolean(Number(e.target.value))
                                }))
                            }
                            value={
                                props.queryData?.elevator === null
                                    ? ""
                                    : props.queryData.elevator
                                        ? "1"
                                        : "0"
                            }
                            className="basis-1/2 w-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            id={"elevatorS"} required>
                            <option className="bg-[#F0F0F0]" value="">بدون فیلتر</option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center"
                               htmlFor={"parkingS"}>پارکینگ</label>
                        <select
                            onChange={e =>
                                props.setQueryData(prev => ({
                                    ...prev,
                                    parking:
                                        e.target.value === ""
                                            ? null
                                            : Boolean(Number(e.target.value))
                                }))
                            }
                            value={
                                props.queryData?.parking === null
                                    ? ""
                                    : props.queryData.parking
                                        ? "1"
                                        : "0"
                            }
                            className="w-full basis-1/2 px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            id={"parkingS"} required>
                            <option className="bg-[#F0F0F0]" value="">بدون فیلتر</option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center" htmlFor={"storageS"}>انبار</label>
                        <select
                            value={
                                props.queryData?.storage === null
                                    ? ""
                                    : props.queryData.storage
                                        ? "1"
                                        : "0"
                            }
                            onChange={e =>
                                props.setQueryData(prev => ({
                                    ...prev,
                                    storage:
                                        e.target.value === ""
                                            ? null
                                            : Boolean(Number(e.target.value))
                                }))
                            }
                            className="w-full basis-1/2 px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            id={"storageS"} required>
                            <option className="bg-[#F0F0F0]" value="">بدون فیلتر</option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>

                </div>
            </section>
            <div className="flex flex-col items-center justify-center">
                <button
                    className="p-2 bg-blue-500 basis-1/2 w-full"
                    onClick={() => {
                        if (props.queryData !== null) {
                            props.setQuery(true);
                            props.setLoadData(true);
                        }
                    }}
                >
                    <Image src={filterOn} alt={"filterOn"} />
                </button>
                <button
                    className="p-2 bg-red-500 basis-1/2 w-full"
                    onClick={() => {
                        if (props.queryData !== null) {
                            props.setQuery(false);
                            props.setLoadData(true);
                            props.setQueryData({
                                title: null,
                                rooms: null,
                                type: null,
                                floor: null,
                                elevator: null,
                                parking: null,
                                storage: null,
                                priceRange: [props.minPrice, props.maxPrice],
                                yearRange: [1300, new Date().getFullYear() - 620],
                            });
                        }
                    }}
                >
                    <Image src={filterOff} alt="filterOff" />
                </button>
            </div>

        </>
    )
}