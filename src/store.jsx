import {createStore} from "redux";
import rootred from "./redux/reducers";



const store = createStore(
    rootred
)

export default store;