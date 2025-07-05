"use client";

// React
import { FC, JSX, useLayoutEffect, useRef, useMemo } from 'react';

// Types
import { LoaderProps as Props } from './loader.types';

const Loader: FC<Props> = ({ timing = 8000 }): JSX.Element => {
    const totalPhases = 8;
    const fastPhaseCount = 4;
    const fastSpeedMultiplier = 4;
    const slowPhaseCount = totalPhases - fastPhaseCount;

    /**
     * Phase durations are weighted so that fast phases are quicker.
     * For example:
     * - If you have 4 fast and 4 slow phases, and fast ones are 2x quicker,
     *   the total weights are: 4*(1/2) + 4*(1) = 2 + 4 = 6 units
     */
    const totalWeightedUnits =
        (fastPhaseCount / fastSpeedMultiplier) + slowPhaseCount;

    const timePerUnit = timing / totalWeightedUnits;

    // So, the actual duration of each fast or slow phase:
    const fastPhaseDuration = timePerUnit / fastSpeedMultiplier;
    const slowPhaseDuration = timePerUnit;

    // Progress bar will only animate during the fast phases
    const progressDuration = fastPhaseDuration * fastPhaseCount;

    // Refs to track animation state
    const requestRef = useRef<number | null>(null);
    const startTimeRef = useRef<number | null>(null);
    const currentPhaseRef = useRef(0);
    const progressRef = useRef(0);

    // DOM refs to control display if needed
    const boxRef = useRef<HTMLDivElement | null>(null);

    // Build the actual list of durations per phase
    const phaseDurations = useMemo(() => {
        return Array.from({ length: totalPhases }, (_, i) =>
            i < fastPhaseCount ? fastPhaseDuration : slowPhaseDuration
        );
    }, [fastPhaseCount, totalPhases, fastPhaseDuration, slowPhaseDuration]);

    // Calculate when each phase should start (cumulative sum)
    const phaseEndTimes = useMemo(() => {
        const result: number[] = [];
        phaseDurations.reduce((acc, dur) => {
            const newTime = acc + dur;
            result.push(newTime);
            return newTime;
        }, 0);
        return result;
    }, [phaseDurations]);

    /**
     * Determine which phase we’re currently in, based on elapsed time
     */
    const getCurrentPhase = (elapsed: number): number => {
        for (let i = 0; i < phaseEndTimes.length; i++) {
            if (elapsed < phaseEndTimes[i]) {
                return i + 1; // phase numbers start at 1
            }
        }
        return totalPhases;
    };

    /**
     * Main animation loop
     */
    const animate = (timestamp: number) => {
        if (startTimeRef.current === null) {
            startTimeRef.current = timestamp;
        }

        const elapsed = timestamp - startTimeRef.current;
        const currentPhase = getCurrentPhase(elapsed);

        // If we’ve entered a new phase, notify
        if (currentPhase !== currentPhaseRef.current) {
            currentPhaseRef.current = currentPhase;
            onPhaseChange(currentPhase);
        }

        // Update the progress display during the fast phase period
        if (elapsed <= progressDuration) {
            const percent = Math.min((elapsed / progressDuration) * 100, 100);
            progressRef.current = percent;
            updateProgressDisplay(percent);
        } else {
            progressRef.current = 100;
        }

        // Continue animation loop if time hasn't expired
        if (elapsed < timing) {
            requestRef.current = requestAnimationFrame(animate);
        }
    };

    /**
     * What to do when a new phase starts
     */
    const onPhaseChange = (phase: number) => {
        // This can be customized to your logic
        const counter = boxRef.current?.querySelector('[animation-id="0"]');

        const lineOne = boxRef.current?.querySelector('[animation-id="1"]');
        const lineTow = boxRef.current?.querySelector('[animation-id="2"]');
        const lineThree = boxRef.current?.querySelector('[animation-id="3"]');
        const lineFour = boxRef.current?.querySelector('[animation-id="4"]');

        const letterI = boxRef.current?.querySelector('[animation-id="5"]')
        const letterI2 = boxRef.current?.querySelector('[animation-id="6"]')

        const O = boxRef.current?.querySelector('[animation-id="7"]');

        const box = boxRef.current?.querySelector('[animation-id="8"]')

        const gradient = boxRef.current?.querySelector('[animation-id="9"]')

        switch (phase) {
            case 1:
                lineOne?.setAttribute("style", `height:100%; transition: all ${phaseDurations[0]}ms linear`);
                break;
            case 2:
                lineTow?.setAttribute("style", `width:100%; transition: all ${phaseDurations[1]}ms linear`);
                break;
            case 3:
                lineThree?.setAttribute("style", `height:100%; transition: all ${phaseDurations[2]}ms linear`);
                break;
            case 4:
                lineFour?.setAttribute("style", `width:100%; transition: all ${phaseDurations[3]}ms linear`);
                break;
            case 5:
                letterI?.setAttribute("style", `height:100%; transition: all ${phaseDurations[4]}ms ease-in`);
                letterI2?.setAttribute("style", `height:100%; transition: all ${phaseDurations[4]}ms ease-in`);
                break;
            case 6:
                counter?.setAttribute("style", "display:none;");
                lineOne?.setAttribute("style", "display:none;");
                lineTow?.setAttribute("style", "display:none;");
                lineThree?.setAttribute("style", "display:none;");
                lineFour?.setAttribute("style", "display:none;");

                box?.setAttribute("style", `width:100%; height:100%; transition: all ${phaseDurations[5]}ms cubic-bezier(0.83,0.0,0.07,1.67);`);

                letterI?.setAttribute("style", `width:35%; height:100%; transition: all ${phaseDurations[5]}ms cubic-bezier(0.83,-0.67,0.07,1.67);`);
                letterI2?.setAttribute("style", `width:35%; height:100%; right:20%; transition: all ${phaseDurations[5]}ms cubic-bezier(0.83,-0.67,0.07,1.67);`);
                O?.setAttribute("style", `width:50%; height:50%; right:0; opacity:1; scale:1; transition: all ${phaseDurations[5]}ms cubic-bezier(0.83,-0.67,0.07,1);`);
                letterI?.setAttribute("style", `border-top-left-radius: 180px 180px; border-bottom-right-radius: 180px 180px; width:35%; height:100%; transition: all ${phaseDurations[5]}ms cubic-bezier(0.83,-0.67,0.07,1.67);`);
                gradient?.setAttribute("style", `opacity:1; transition: all ${phaseDurations[5]}ms cubic-bezier(0.83,-0.67,0.07,1);`);
                break;
            case 7:
                break;
            case 8:
                boxRef.current?.setAttribute("style", `transform:translateY(-100%); opacity:0; transition: all ${phaseDurations[7]}ms cubic-bezier(0.83,0.0,0.07,1); ${phaseDurations[7]}ms`);
                break;
            default:
                return
        }
    };

    /**
     * Update the visual progress bar or counter
     */
    const updateProgressDisplay = (progress: number) => {
        const counter = boxRef.current?.querySelector('[animation-id="0"]');

        if (counter) {
            counter.innerHTML = `${Math.ceil(progress)}%`;
        }
    };

    /**
     * Start animation on mount
     */
    useLayoutEffect(() => {
        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [phaseEndTimes, progressDuration]);

    return (
        <div className="fixed top-0 left-0 z-100 w-full h-full bg-black flex justify-center items-center" ref={boxRef}>
            <div className="flex w-full h-full justify-center items-center p-4">
                <div className="relative aspect-[500/417] w-full max-w-[150px]">

                    <div className="absolute top-1/2 left-1/2 -translate-1/2 flex justify-center items-center w-full h-full" animation-id="8">

                        {/* Line 1 */}
                        <div className="absolute w-2.5 h-0 bg-white bottom-0 left-0" animation-id="1"></div>

                        {/* Line 2 */}
                        <div className="absolute w-0 h-2.5 bg-white top-0 left-0" animation-id="2"></div>

                        {/* Line 3 */}
                        <div className="absolute w-2.5 h-0 bg-white top-0 right-0" animation-id="3"></div>

                        {/* Line 4 */}
                        <div className="absolute w-0 h-2.5 bg-white bottom-0 right-0 rotate-180" animation-id="4"></div>

                        {/* Percentage */}
                        <div className="text-4xl font-medium z-90" animation-id="0">0%</div>

                        {/* I */}
                        <div className="absolute w-full h-0 bg-white left-0 bottom-0 overflow-hidden" animation-id="5">
                            <div className="w-full h-full bg-[linear-gradient(0deg,#F34823,#2979FF)] rounded-tl-[180px] rounded-br-[180px] opacity-0" animation-id="9"></div>
                        </div>

                        {/* I2 */}
                        <div className="absolute w-full h-0 bg-white right-0 bottom-0" animation-id="6"></div>

                        {/* O */}
                        <div className="absolute w-1/2 h-1/2 scale-0 bg-white bottom-0 right-0 rounded-full opacity-0 z-10" animation-id="7"></div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Loader;