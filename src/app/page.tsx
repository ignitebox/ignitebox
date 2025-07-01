// React
import { FC, JSX } from "react";

// Next
import Image from "next/image";

// Components
import Cube from "@/shared/components/cube";

// Images
import Logo from "@/shared/assets/images/svg/logo.svg";

const Home: FC = (): JSX.Element => {
	return (
		<div className="relative w-full h-[100dvh] flex flex-col justify-between overflow-hidden px-4 sm:px-8">
			<div className="flex flex-col items-center justify-center text-center w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
				<Image
					src={Logo}
					alt="Logo"
					priority
					width={350}
					className="w-40 sm:w-52 md:w-72 lg:w-[350px] h-auto mb-6"
				/>
				<h1 className="font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[128px] leading-tight">
					Coming Soon
				</h1>
				<p className="text-lg sm:text-xl md:text-2xl lg:text-[40px] mt-4">
					Think Outside the Box, Ignite Innovation.
				</p>
			</div>
			<div className="w-[200vw] h-[200dvh] flex justify-center items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
				<Cube />
			</div>
		</div>
	);
}

export default Home;