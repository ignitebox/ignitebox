"use client";

// React
import { FC, JSX } from "react";

// ThreeJS
import { Canvas } from "@react-three/fiber";

// Components
import Cube from "./cube";

const CubeCanvas: FC = (): JSX.Element => {
    return (
        <Canvas>
            <directionalLight position={[2, 5, 2]} intensity={10} />
            <ambientLight />
            <Cube />
        </Canvas>
    );
};

export default CubeCanvas;