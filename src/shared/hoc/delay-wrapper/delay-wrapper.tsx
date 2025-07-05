"use client";

// React
import { FC, JSX, useMemo } from "react";

// Components
import Loader from "@/shared/components/loader";

// Types
import { DelayWrapperProps as Props } from "@/shared/hoc/delay-wrapper/delay-wrapper.type";

const DelayWrapper: FC<Props> = ({ children }): JSX.Element => {
    const randomDelay = useMemo(() => { return Math.floor(Math.random() * (6000 - 4000 + 1)) + 4000 }, []);

    return (
        <>
            {<Loader timing={randomDelay} />}
            {children}
        </>
    );
};

export default DelayWrapper;