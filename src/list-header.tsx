import React, { useRef, useState } from "react";
import "./styles/list-header.css"
import { BtnState } from "./repository";
//import { useNavigate } from "@tanstack/react-router";
import Switch from "./switch";

const ListHeader = React.forwardRef<HTMLDivElement, {classname:string; btnData:BtnState[]; cb:(id:number)=>void}>((n, ref) => {
  console.log("create ListHeader");
  const controlRef = useRef<HTMLDivElement>(null);
  const[_, setUpdate] = useState(false);
  //const nav = useNavigate();

  const handler = function(id:number){
    //nav({ to: '/settings' });
    n.cb(id);
    n.btnData.forEach((v)=>{
        v.isChecked = false;
    });
    n.btnData[id].isChecked = true;
    setUpdate((prev)=>(prev=!prev));
  }
    
    return(
        <div ref={ref} className={n.classname}>
            <div ref={controlRef} className="listheadercontrol">
                <div className="btncontrol">
                    {n.btnData.map((v)=>(
                        
                            <button key={v.id} className={v.isChecked?"btn gr":"btn"} onClick={()=>handler(v.id)}>
                                
                                
                            <div className="tooltip-text"><p>jjjjj</p></div>
                                {v.title}
                                
                            </button>
                        
                    
                ))}
                </div>
                <div className="switchcontrol">
                    <p>Скрывать без торрентов</p>
                    <Switch/>
                </div>
            </div>
            
        </div>
    );
});

export default ListHeader;