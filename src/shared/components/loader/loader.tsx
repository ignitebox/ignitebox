"use client";

// React
import { FC, JSX, useLayoutEffect, useRef, useState, useEffect } from 'react';

// Types
import { LoaderProps as Props } from './loader.types';

const Loader: FC<Props> = ({ timing = 8000 }): JSX.Element => {
    const loader = useRef<HTMLDivElement>(null);
    const [counter, setCounter] = useState(0);

    useLayoutEffect(() => {
        const fraction = timing / 8;
        const lineIds: Array<string> = ['line-1', 'line-2', 'line-3', 'line-4', 'box', 'I', 'I2', 'text', 'O',];
        let timeout: NodeJS.Timeout | null = null;

        lineIds.forEach((id, idx) => {
            const line = loader.current?.querySelector(`[animation-id="${id}"]`);
            if (line) {
                if (lineIds[idx] === 'line-1') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * idx}ms;`);
                    line.classList.add('h-full');
                    setTimeout(() => {
                        line.classList.add('hidden');
                    }, fraction * 5);
                } else if (lineIds[idx] === 'line-2') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * (idx)}ms;`);
                    line.classList.add('w-full');
                    setTimeout(() => {
                        line.classList.add('hidden');
                    }, fraction * 5);
                } else if (lineIds[idx] === 'line-3') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * idx}ms;`);
                    line.classList.add('h-full');
                    setTimeout(() => {
                        line.classList.add('hidden');
                    }, fraction * 5);
                } else if (lineIds[idx] === 'line-4') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * (idx)}ms;`);
                    line.classList.add('w-full');
                    setTimeout(() => {
                        line.classList.add('hidden');
                    }, fraction * 5);
                } else if (lineIds[idx] === 'text') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * (idx - 2.5)}ms;`);
                    line.classList.add('text-black');
                    timeout = setTimeout(() => {
                        line.setAttribute('style', `transition: all .1s ease-in-out;`);
                        line.classList.add('opacity-0');
                    }, fraction * 4);
                } else if (lineIds[idx] === 'box') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * idx}ms;`);
                    line.classList.add('h-full');
                } else if (lineIds[idx] === 'I') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * (idx)}ms; border-top-left-radius: 180px; border-bottom-right-radius: 180px;`);
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * (idx)}ms; border-top-left-radius: 180px; border-bottom-right-radius: 180px;`);
                    line.parentElement?.setAttribute('style', `width:33%; transition: all ${fraction}ms ease-in-out ${fraction * (idx)}ms;`);

                    setTimeout(() => {
                        const i = loader.current?.querySelector(`[animation-id="I"]`);

                        if (i) {
                            i.classList.add('before:opacity-100');
                            i.classList.add('transition-none');
                            i.classList.add('opacity-0');
                        }
                    }, fraction * (idx + 1));

                } else if (lineIds[idx] === 'I2') {
                    line.setAttribute('style', `width:60%; transition: all ${fraction}ms ease-in-out ${fraction * (idx - 1)}ms;`);
                    line.parentElement?.setAttribute('style', `width:57%; transition: all ${fraction}ms ease-in-out ${fraction * (idx - 1)}ms;`);
                } else if (lineIds[idx] === 'O') {
                    line.setAttribute('style', `transition: all ${fraction}ms ease-in-out ${fraction * (idx - 3)}ms;`);
                    line.classList.add('opacity-100');

                }
            }
        });


        setTimeout(() => {
            const box = loader.current?.querySelector(`[animation-id="box"]`);
            if (box) {
                box.parentElement?.parentElement?.classList.add('transition', 'duration-1000', 'ease-out', 'opacity-0', 'pointer-events-none');
            }
        }, timing);


        return () => {
            if (timeout) {
                clearTimeout(timeout);
            }
        }
    }, [timing]);

    // Counter animation
    useEffect(() => {
        const fraction = timing / 8;
        const duration = fraction * 4;
        const intervalTime = 300;
        const steps = Math.floor(duration / intervalTime);
        let current = 0;
        let step = 0;

        const interval = setInterval(() => {
            step++;
            current = Math.min(100, Math.round((step / steps) * 100));
            setCounter(current);
            if (current >= 100) {
                clearInterval(interval);
            }
        }, intervalTime);

        return () => clearInterval(interval);
    }, [timing]);

    return (
        <div className="fixed inset-0 z-100 w-dvw h-dvh flex items-center justify-center bg-black p-7">
            <div className="flex justify-center items-center relative w-full aspect-[500/417] max-w-[500px]" ref={loader}>
                <div className="absolute transition w-2.5 h-0 bg-white bottom-0 left-0" animation-id="line-1"></div>
                <div className="absolute transition w-0 h-2.5 bg-white top-0 left-0" animation-id="line-2"></div>
                <div className="absolute transition w-2.5 h-0 bg-white top-0 right-0" animation-id="line-3"></div>
                <div className="absolute transition w-0 h-2.5 bg-white bottom-0 right-0 rotate-180" animation-id="line-4"></div>
                <div className="text-8xl font-medium z-90" animation-id="text">{counter}%</div>
                <div className="absolute w-full h-0 left-0 bottom-0" animation-id="box">
                    <div className="absolute w-1/2 h-full top-0 left-0">
                        <div className="absolute w-full h-full bg-white top-0 left-0 overflow-hidden before:rounded-tl-[180px] before:rounded-br-[180px] before:absolute before:h-full before:w-full before:bg-[linear-gradient(0deg,#2979FF,#F34823)] before:transition-opacity before:duration-500 before:ease-in-out before:opacity-0" animation-id="I"></div>
                    </div>
                    <div className="absolute w-1/2 h-full top-0 right-0">
                        <div className="absolute w-full h-full bg-white top-0 left-0" animation-id="I2"></div>
                        <div className="absolute w-[86.5%] h-[60%] bg-white bottom-0 right-0 rounded-full opacity-0" animation-id="O"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Loader;