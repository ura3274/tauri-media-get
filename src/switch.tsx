import { useRef } from "react";
import "./styles/switch.css"

function Switch(){
    const railRef = useRef<HTMLDivElement>(null);
    const thumbRef = useRef<HTMLDivElement>(null);
    const isSwitched = useRef<Boolean>(false);

    const handler = function(){
            const rail = railRef.current!!;
            const thumb = thumbRef.current!!;
            if (!isSwitched.current){
                console.log("switch");
                thumb.style.left = "100%";
                thumb.style.transform = "translateX(-100%)";
                rail.classList.add("railgreen");
                rail.classList.add("inactive");
                setTimeout(() => {
                    rail.classList.remove("inactive")
                    //rail.classList.add("railgreen");
                }, 2000);
                isSwitched.current = true;
            }else{
                console.log("unswitch");
                thumb.style.left = "0%";
                thumb.style.transform = "translateX(0%)";
                rail.classList.remove("railgreen");
                rail.classList.add("inactive");
                setTimeout(() => {
                    rail.classList.remove("inactive")
                }, 2000);
                isSwitched.current = false;
            }
    }
    return(
        <div ref={railRef} className="railswitch" onClick={handler}>
            <div ref={thumbRef} className="thumbswitch">

            </div>
            
        </div>
    );
}

export default Switch;