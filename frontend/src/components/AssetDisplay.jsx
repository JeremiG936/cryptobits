import React from "react";

const AssetDisplay = (props) => {
    return (
        <div className="d-flex align-items-center" style={{height: "3rem"}}>
            <span className="col-1 text-center" style={{width: "2rem"}}>{props.id}</span>
            <span className="col">
                <img src={props.image} className="me-3" style={{height: "2rem"}}></img>
                {props.name}
            </span>
            <span className="col">$ {props.price}</span>
            <span className="col-2">$ {props.marketCap}</span>
            <span className="col-2">$ {props.ath}</span>
            <span className="col-1">{props.totalSupply}</span>
        </div>
    )
}

export default AssetDisplay;