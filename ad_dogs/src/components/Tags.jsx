import React from "react";

const Tags =({texto, colorFondo})=>
{
    return
    (
        <spam className={`badge bg-${colorFondo} position-absolute top-0 start-0 m-2 `}>
            {texto}
        </spam>
    );

};
export default Tags