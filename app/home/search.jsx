import RangeSlider from "@/app/home/RangeSlider";

export default function Search(props) {
    return (
        <>
            <section className="basis-1/2">
                <input/>
                <RangeSlider min={props.minPrice} max={props.maxPrice} setQueryData={props.setQueryData} />
                <RangeSlider/>
            </section>
            <section className="basis-1/2 flex items-center justify-center">
                <div className="flex flex-row items-center justify-center rounded-2xl bg-gray-200 w-4/5 h-2/5 overflow-hidden">
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center" htmlFor={"elevatorS"}>آسانسور</label>
                        <select
                            onChange={e => props.setQueryData((prev)=>({
                                ...prev,
                                elevator: Boolean(Number(e.target.value))
                            }))}
                            className="basis-1/2 w-full px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            defaultValue="" id={"elevatorS"} required>
                            <option className="bg-[#F0F0F0]" value={null}>بدون فیلتر</option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center" htmlFor={"parkingS"}>پارکینگ</label>
                        <select
                            onChange={e => props.setQueryData((prev)=>({
                                ...prev,
                                parking: Boolean(Number(e.target.value))
                            }))}
                            className="w-full basis-1/2 px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            defaultValue="" id={"parkingS"} required>
                            <option className="bg-[#F0F0F0]" value={null}>بدون فیلتر</option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>
                    <div className="flex flex-col items-center basis-1/3 justify-evenly h-full">
                        <label className="basis-1/2 flex justify-center items-center" htmlFor={"storageS"}>انبار</label>
                        <select
                            onChange={e => props.setInformation({
                                ...props.information,
                                has_parking: Boolean(Number(e.target.value))
                            })}
                            className="w-full basis-1/2 px-2 py-1 focus:border-secondary text-center bg-[#F0F0F0] active:rounded-none focus:rounded-none"
                            defaultValue="" id={"storageS"} required>
                            <option className="bg-[#F0F0F0]" value={null}>بدون فیلتر</option>
                            <option className="bg-[#F0F0F0]" value="0">ندارد</option>
                            <option className="bg-[#F0F0F0]" value="1">دارد</option>
                        </select>
                    </div>

                </div>
                <button
                    className="p-5 bg-red-500"
                    onClick={() => {
                        if (props.queryData !== null) {
                            props.setQuery(true);
                            props.setLoadData(true);
                        }
                    }}
                >
                    filter
                </button>
            </section>
        </>
    )
}