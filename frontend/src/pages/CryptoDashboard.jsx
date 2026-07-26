import React, { useEffect, useState } from "react";
import { fetchData } from "../functions/FetchData";
import { formattedNumber, roundedPrice } from "../functions/Miscellaneous";
import AssetDisplay from "../components/AssetDisplay";

const CryptoDashboard = () => {
    const [data, setData] = useState(null);
    useEffect(() => {
        const load = async () => {
            const response = await fetchData();
            setData(response.result)
        };
        load();
    } , []);

    return (
        <div className="container-fluid p-0">
            <div className="mt-3 mb-3 d-flex justify-content-center">
                <input type="text" className="col-6" id="crypto-searchbar"></input>
            </div>
            <div className="d-flex flex-column">
                <div className="d-flex">
                    <span className="col-1 text-center" style={{width: "2rem"}}>#</span>
                    <span className="col text-center" >Name</span>
                    <span className="col text-center">Price</span>
                    <span className="col-2 text-center">Market Cap</span>
                    <span className="col-2 text-center">ATH</span>
                    <span className="col-1 text-center">Supply</span>
                </div>
                {data?.map(element => 
                    <AssetDisplay
                        key={element.rank}
                        id={element.rank}
                        image={element.icon}
                        name={element.name}
                        price={roundedPrice(element.price)}
                        marketCap={formattedNumber(element.marketCap)}
                        ath={element.allTimeHigh}
                        totalSupply={formattedNumber(element.totalSupply)}
                    />
                )}  
            </div>
        </div>
    )
}

export default CryptoDashboard;