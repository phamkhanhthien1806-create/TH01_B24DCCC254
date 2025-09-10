import React, { useState } from "react";

function Box({ color }) {
    return (
        <div
            style={{
                width: "200px",
                height: "200px",
                backgroundColor: color,
            }}
        ></div>
    );
}

function ColorBox() {
    const [color, setColor] = useState("white");

    const colors = ["red", "green", "blue", "yellow"];

    return (
        <div>
            {colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} style={{ margin: "5px" }}>
                {c}
                </button>
            ))}
            <Box color={color} />
        </div>
    );
}

export default ColorBox;
