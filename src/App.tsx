import { useRef, useState} from "react";
//import reactLogo from "./assets/react.svg";
//import { invoke } from "@tauri-apps/api/core";
import React from "react";
import "./styles/App.css";
import "./styles/main.css";
import ListHeader from "./list-header";
import ListMain from "./list-main";
import { ViewModel } from "./view-model";

function App() {
  const [btnId, setBtnId] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const listHeaderRef = useRef<HTMLDivElement>(null);
  const lh = useRef<HTMLDivElement>(null);

  const vm = new ViewModel();
  const arr = vm.getMyData();

  //async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
   // setGreetMsg(await invoke("greet", { name }));
  //}

function headerBtnCb(id:number){
  setBtnId(id);
}  
React.useEffect(()=>{
  const header = listHeaderRef.current!;
const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
        console.log("intersecting");
        lh.current!.style.height = "undefined" ;
        header.classList.remove("listheader");
        if(!header.classList.contains("listheade")){
          header.classList.add("listheade");
        }
    } else {
        const heightn = header.offsetHeight;
        lh.current!.style.height = `${heightn}px`;
        header.classList.remove("listheade");
        header.classList.add("listheader");
        console.log("not intersecting");      
    }
  },
  {
    root: null, // viewport
    threshold: 0.1, // считать невидимым, если ушёл полностью
  }
);

observer.observe(lh.current!);

return () => observer.disconnect();

},[]);
  return (
    <>
    <div className="banner">
        <h1>Banner</h1>
      </div>
    <div className="container">
      <div ref={listRef} className="list">
        <div ref={lh} className="lh" >
            <ListHeader ref={listHeaderRef} classname="listheade" btnData={vm.getBtnData()} cb={headerBtnCb}/>
        </div>
        <ListMain arr = {arr[btnId]} />
      </div>
    </div>
    </>
  );
}

export default React.memo(App);
