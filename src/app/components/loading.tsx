import React from "react";
import Image from "next/image";

const Loading = ({loading}:{loading:boolean}) => (
    <div className={loading?"loading loading--visible" : "loading"}>
        <Image
            src="/images/Animated-Paint-Roller.svg"
            alt="Paint Roller Animated loading SVG"
            className="loading__image"
            width={150}
            height={150}
            priority
        />
    </div>
);

export default Loading;