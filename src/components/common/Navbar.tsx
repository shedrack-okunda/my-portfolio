import React from "react";
import { NAV_LINKS } from "../../config/navigation";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggleButton: React.FC = () => {
	const { isDark, toggleTheme } = useTheme();

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
			title={isDark ? "Switch to light mode" : "Switch to dark mode"}
			className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-alt hover:bg-badge text-ink border border-edge text-xs font-medium transition-colors cursor-pointer"
		>
			{isDark ? (
				<>
					<svg
						className="w-4 h-4 text-accent"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2" />
						<path d="M12 20v2" />
						<path d="m4.93 4.93 1.41 1.41" />
						<path d="m17.66 17.66 1.41 1.41" />
						<path d="M2 12h2" />
						<path d="M20 12h2" />
						<path d="m6.34 17.66-1.41 1.41" />
						<path d="m19.07 4.93-1.41 1.41" />
					</svg>
					<span>Light</span>
				</>
			) : (
				<>
					<svg
						className="w-4 h-4 text-brand"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
					<span>Dark</span>
				</>
			)}
		</button>
	);
};

const Navbar: React.FC = () => {
	const location = useLocation();

	return (
		<>
			{/* Top Navbar (Desktop & Mobile Brand Bar) */}
			<nav
				className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-lg border-b border-edge transition-colors duration-200"
				role="navigation"
				aria-label="Main Navigation"
			>
				<div className="container mx-auto px-4 py-3 flex items-center justify-between">
					{/* Brand Section */}
					<Link
						to="/"
						className="flex items-center gap-1.5 font-mono text-xl font-bold group"
					>
						<span className="text-brand group-hover:-translate-x-0.5 transition-transform">
							&lt;
						</span>
						<span className="text-ink">Shedrack</span>
						<span className="text-accent group-hover:translate-x-0.5 transition-transform">
							/&gt;
						</span>
					</Link>

					{/* Desktop Navigation + Theme Switcher */}
					<div className="hidden md:flex items-center space-x-8">
						{NAV_LINKS.map(({ path, label, icon: Icon }) => {
							const isActive = location.pathname === path;
							return (
								<Link
									key={label}
									to={path}
									className={`flex items-center gap-2 font-semibold transition-colors duration-200 ${
										isActive ? "text-brand" : "text-ink-muted hover:text-ink"
									}`}
								>
									<Icon className="w-4 h-4" />
									<span>{label}</span>
								</Link>
							);
						})}
						<ThemeToggleButton />
					</div>

					{/* Mobile Top-Right Theme Switcher */}
					<div className="md:hidden">
						<ThemeToggleButton />
					</div>
				</div>
			</nav>

			{/* Mobile Bottom Navigation Bar */}
			<nav
				className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-lg border-t border-edge px-2 py-2 transition-colors duration-200"
				role="navigation"
				aria-label="Mobile Navigation"
			>
				<div className="flex items-center justify-around">
					{NAV_LINKS.map(({ path, label, icon: Icon }) => {
						const isActive = location.pathname === path;
						return (
							<Link
								key={label}
								to={path}
								className={`flex flex-col items-center justify-center gap-1 py-1 px-2 text-xs font-medium transition-colors duration-200 ${
									isActive ? "text-brand" : "text-ink-muted hover:text-ink"
								}`}
								aria-current={isActive ? "page" : undefined}
							>
								<Icon
									className={`w-5 h-5 ${
										isActive ? "text-brand" : "text-ink-muted"
									}`}
								/>
								<span>{label}</span>
							</Link>
						);
					})}
				</div>
			</nav>
		</>
	);
};

export default Navbar;
