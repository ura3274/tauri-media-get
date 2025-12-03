import React, { PointerEventHandler, useRef } from "react";
import { MyData } from "./repository";
import "./styles/card.css"

const Card = React.forwardRef<HTMLDivElement, {data:MyData}>(({data}, ref) => {
    const tooltipRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);
    const tooltipArrowRef = useRef<HTMLDivElement>(null);
    const id = useRef<number>(0);
   // React.useEffect(()=>{   
    //},[]);

    const tooltipEnterHandler = (ev: React.PointerEvent<HTMLDivElement>)=>{
        //console.log(ev.timeStamp);
        id.current = setTimeout(()=>{
            const block = document.querySelector(".block");
        const x = titleRef.current?.getBoundingClientRect().x;
        const y = titleRef.current?.getBoundingClientRect().y;
        const tooltipWidth = tooltipRef.current!.getBoundingClientRect().width;
        
        if(tooltipRef.current!.getBoundingClientRect().right < block?.getBoundingClientRect().right!){
            
            tooltipRef.current!.style.left = `${x}px`;
            tooltipRef.current!.style.top = `${y!+20}px`;
            tooltipArrowRef.current!.style.left = `${x!+10}px`;
            tooltipArrowRef.current!.style.top = `${y}px`;
        }else{
            tooltipRef.current!.style.left = `${x!-tooltipWidth+40}px`;
            tooltipRef.current!.style.top = `${y!+20}px`;
            tooltipArrowRef.current!.style.left = `${x!+10}px`;
            tooltipArrowRef.current!.style.top = `${y}px`;
        }
        tooltipRef.current!.classList.add("tooltip-card-vis");
        tooltipArrowRef.current!.classList.add("tooltip-card-arrow-vis");
        }, 2000);
        
    }
    const tooltipExitHandler = ()=>{
        clearTimeout(id.current);
        if(tooltipRef.current!.classList.contains("tooltip-card-vis")){
            tooltipRef.current!.classList.remove("tooltip-card-vis");
        tooltipRef.current!.style = "undefined";
        tooltipArrowRef.current!.classList.remove("tooltip-card-arrow-vis");
        tooltipArrowRef.current!.style = "undefined";
        }
        
    }

    return(
        <div ref={ref} className="card" onPointerEnter={tooltipEnterHandler} onPointerLeave={tooltipExitHandler}>
            <div ref={tooltipArrowRef} className="tooltip-card-arrow"></div>
            <div ref={tooltipRef} className="tooltip-card"><p>jjjjj</p></div>
            <div className="imgcard">
                <img src={data.image} style={{width:"100%", objectFit:"cover"}}/>
            </div>
            <div ref={titleRef} className="titlecard">
                <p>{data.id}</p>
            </div>
            
            
        </div>
    );
});

export default Card;