import React from 'react';

function Header (props) {
    console.log(props);
    return (
            <h1>{props.message}</h1>
//            <h1>Hello there indeed, {props.name}, {props.color}</h1>
    );
}

export default Header;