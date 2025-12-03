import React, { useRef } from "react";
import Card from "./card";
import { MyData } from "./repository";
import "./styles/list-row.css"


function ListRow({title, data}: {title: string, data: MyData}){
const listrowRef = useRef<HTMLDivElement>(null);
const arrowLeftRef = useRef<HTMLDivElement>(null);
const arrowRightRef = useRef<HTMLDivElement>(null);
const firstCardRef = useRef<HTMLDivElement>(null);
const lastCardRef = useRef<HTMLDivElement>(null);
    
    function arrowRightHandler(){
        console.log(listrowRef.current!.scrollWidth);
        listrowRef.current!.scrollBy({left:150, behavior:"smooth"});
        console.log(listrowRef.current!.scrollLeft);
        if(listrowRef.current!.scrollLeft >= listrowRef.current!.scrollWidth){
            arrowRightRef.current!.style.opacity = "0.3";
        }
    }

    function arrowLeftHandler(){
        console.log(listrowRef.current!.scrollWidth);
        listrowRef.current!.scrollBy({left:-150, behavior:"smooth"});
        console.log(listrowRef.current!.scrollLeft);
        if(listrowRef.current!.scrollLeft <= 0){
            //arrowLeftRef.current!.style.opacity = "0.3";
        }
    }

    React.useEffect(()=>{

        const observe1 = new IntersectionObserver(
            ([entry])=>{
                if(entry.isIntersecting){
                    console.log("first is visible");
                    arrowLeftRef.current!.style.opacity = "0.2";
                }else{
                    arrowLeftRef.current!.style.opacity = "1";
                    console.log("first is not visible");
                }
            },
            {
                root: null, // viewport
                threshold: 0.1, // считать невидимым, если ушёл полностью
            }
        )
        observe1.observe(firstCardRef.current!);

        const observe2 = new IntersectionObserver(
            ([entry])=>{
                if(entry.isIntersecting){
                    console.log("last is visible");
                    arrowRightRef.current!.style.opacity = "0.2";
                }else{
                    console.log("last is not visible");
                    arrowRightRef.current!.style.opacity = "1";
                }
            },
            {
                root: null, // viewport
                threshold: 0.1, // считать невидимым, если ушёл полностью
            }
        )
        observe2.observe(lastCardRef.current!);
        return () => {
            observe1.disconnect();
            observe2.disconnect();
        };


    },[])

    return(

        <div className="listblock">
            <div ref={arrowLeftRef} className="arrow" onClick={arrowLeftHandler}>&#9001;</div>
                <div className="block">
                    <div className="titleblock">
                        <h3>{title}</h3>
                    </div>
                    <div ref={listrowRef} className="listrow">
                        {Array.from({length:11},(_,k)=>(
                            k==0?<Card key={k} ref={firstCardRef} data={data}/>:(k==10)?<Card key={k} ref={lastCardRef} data={data}/>:<Card key={k} data={data}/>
                        ))}
                    </div>
                </div>
            <div ref={arrowRightRef} className="arrow" onClick={arrowRightHandler}>&#9002;</div>
        </div>

    );
}

export default ListRow;