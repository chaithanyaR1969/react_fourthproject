import React from "react";
const User = (props) =>{
    return (
        <>
        <h1>Name:{props.abc}</h1>
        <h1>Age:{props.age}</h1>
        <h1>Address:{props.address.city},{props.address.state}</h1>
        <h1>greet:{props.greet()}</h1>
        </>
    )
}
export default User