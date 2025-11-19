import React from 'react';

const Header = ({ titulo }) => {
    const headerStyle = {
        backgroundColor: '#ff69b4', // color rosa
        color: 'black',
        textAlign: 'center',
        padding: '1rem 0'
    };

    return(
        <header style={headerStyle}>
            <h1>{titulo}</h1>
        </header>
    );
};

export default Header;