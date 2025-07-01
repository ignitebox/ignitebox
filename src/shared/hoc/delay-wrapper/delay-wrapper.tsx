"use client";

// React
import { FC, JSX, useMemo } from "react";

// Components
import Loader from "@/shared/components/loader/loader";

// Types
import { DelayWrapperProps as Props } from "@/shared/hoc/delay-wrapper/delay-wrapper.type";

const DelayWrapper: FC<Props> = ({ children }): JSX.Element => {
    const randomDelay = useMemo(() => { return Math.floor(Math.random() * (4000 - 2000 + 1)) + 2000 }, []);

    return (
        <>
            {<Loader timing={randomDelay} />}
            {children}
        </>
    );
};

export default DelayWrapper;