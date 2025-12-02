import Image from "next/image";

export default function Melk(props) {
    console.log(props);
    let pricePerMN = props.melk.total_price/props.melk.area;
    pricePerMN = Math.round(pricePerMN);
    const priceCon = (price) => {
        let flag = false;
        let stringPrice = price.toString();
        let finalPrice ="";
        for (let i = stringPrice.length - 1; i >= 0; i--){
            if (flag){
                finalPrice =   stringPrice[i] + "," + finalPrice ;
                flag = false;
            }else {
                finalPrice = stringPrice[i] + finalPrice;
            }
            if((stringPrice.length-i)%3===0) flag = true;
        }
        return finalPrice;
    }
    const pricePerM = priceCon(pricePerMN)
    const fullPrice = priceCon(props.melk.total_price)
    return (
        <div className="w-[300px] h-[350px] flex flex-col items-center justify-between bg-white rounded-4xl shadow-2xl">
            {/*<Image src={props.image} alt={"عکس ساختمان"} />*/}
            {/*<div>{props.title}</div>*/}
            <div>
                <div>{props.melk.location}</div>
                <div>{props.melk.type}</div>
            </div>
            <div>{props.melk.address}</div>
            <div>{props.melk.time}</div>
            <div>
                <div>{props.melk.area} متر </div>
                <div>{props.melk.rooms} اتاق </div>
                <div> متری {pricePerM} هزار تومان </div>
            </div>
            <div>
                <div>{props.melk.owner}</div>
                <div>{props.melk.year} سال ساخت</div>
                <div>{fullPrice} هزار تومان </div>
            </div>
            <div>
                <button>more info</button>
                <button>add to fav</button>
            </div>

        </div>
    )
}