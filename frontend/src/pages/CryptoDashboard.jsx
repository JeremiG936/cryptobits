import React, { useEffect } from "react";
import { fetchData } from "../functions/FetchData";

//fetchData()

const CryptoDashboard = () => {
    
    return (
        <div className="container-fluid pt-2">
            
            <div className="d-flex flex-column">
                <div className="row">
                    <span className="col-1">#</span>
                    <span className="col">Name</span>
                    <span className="col">Price</span>
                    <span className="col">Market Cap</span>
                    <span className="col">ATH</span>
                    <span className="col">Supply</span>
                </div>  
            </div>
        </div>
    )
}

export default CryptoDashboard;