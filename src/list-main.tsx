import "./styles/list-main.css"
import { DataMap} from "./repository";
import ListRow from "./list-row";

type ListMainProp = {
    arr:DataMap;
}


function ListMain({arr}:ListMainProp){
    
    return (
        <div className="listmain">
            {
                [...arr.mapa.entries()].map((v)=>(
                    <ListRow key={v[0]} title={v[0]} data={v[1]}/>
                ))
            }
        </div>
    );
}

export default ListMain;