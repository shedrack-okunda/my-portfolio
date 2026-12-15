import React from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	return (
		<div className="min-h-screen flex flex-col bg-surface text-ink pb-16 md:pb-0">
			<Navbar />

			<div className="flex flex-1 pt-14">
				<main
					className="flex-1 bg-surface text-ink"
					role="main"
					id="main-content"
				>
					{children}
				</main>
			</div>

			<Footer />
		</div>
	);
};

export default Layout;
