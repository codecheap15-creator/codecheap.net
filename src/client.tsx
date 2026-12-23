import {hydrateRoot} from "react-dom/client"
import Shop from "./shop"
import Admin from "./admin/page"
const data=JSON.parse(document.getElementById("props").textContent)
hydrateRoot(document.getElementById("root"),data.admin?<Admin/>:<Shop {...data}/>)
