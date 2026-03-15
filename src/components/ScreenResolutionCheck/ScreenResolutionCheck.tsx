import React, { useState, useEffect } from "react";
import { checkScreenResolution } from "@/utils/screenUtils";
import "@/index.css";

interface ScreenResolutionCheckProps {
	children: React.ReactNode;
}

const ScreenResolutionCheck = ({ children }: ScreenResolutionCheckProps) => {
	const [meetsRequirements, setMeetsRequirements] = useState(true);

	useEffect(() => {
		const checkResolution = () => {
			setMeetsRequirements(checkScreenResolution());
		};

		checkResolution();
		window.addEventListener("resize", checkResolution);

		return () => window.removeEventListener("resize", checkResolution);
	}, []);

	if (meetsRequirements) {
		return <>{children}</>;
	}

	return (
		<p className="resolution-warning">
			Screen resolution must be at least 1024x768
		</p>
	);
};

export default ScreenResolutionCheck;
