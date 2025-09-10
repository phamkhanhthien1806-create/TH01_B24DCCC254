import React, { useState, useEffect } from "react";

function TimeDisplay({ time }) {
    return <h2>{time.toLocaleTimeString()}</h2>;
}

function Clock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer); // dọn dẹp interval khi component unmount
    }, []);

    return (
        <div>
            <TimeDisplay time={time} />
        </div>
    );
}

export default Clock;
