import { BtnData, myDataList } from "./repository";

export class ViewModel{

    getMyData() {
        return myDataList
    }

    getBtnData(){
        return BtnData;
    }
}