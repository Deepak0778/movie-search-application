
import { useState } from "react";
import Header from "./Components/Header";
import { Outlet } from "react-router-dom";

function Layout(){
    const[search,setSearch]=useState("")
    const [searched,setSearched] = useState(false)    
    return(
        
           <div className={`app-container ${searched ? "search-mode" : ""}`}>
                <Header setSearch={setSearch} setSearched={setSearched}/>
                <Outlet context={ {search} }/>

            </div>

        
    )
}
export default Layout