import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SOCIAL_LINKS } from "../../config/socials";

const TECH_STACK = [
	"React.js",
	"Node.js",
	"TypeScript",
	"MongoDB",
	"Tailwind CSS",
	"Express.js",
	"HTML",
	"CSS",
];

const Hero: React.FC = () => {
	return (
		<section
			id="home"
			className="min-h-screen flex items-center justify-center relative overflow-hidden bg-surface text-ink transition-colors duration-200"
		>
			{/* Subtle Engineering Grid & Accent Glow */}
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(79,70,229,0.10),transparent_55%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(56,189,248,0.10),transparent_55%)]" />

			{/* Content Container */}
			<div className="container mx-auto px-6 py-20 relative z-10">
				<div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-5xl mx-auto">
					{/* Left Column: Image and Socials */}
					<motion.div
						initial={{ x: -50, opacity: 0 }}
						animate={{ x: 0, opacity: 1 }}
						transition={{ duration: 0.8, ease: "easeOut" }}
						className="flex flex-col items-center gap-6"
					>
						<div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-brand to-accent p-1.5 shadow-xl">
							<div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
								<img
									src="/images/sheddy.webp"
									alt="Portrait of Shedrack Okunda"
									width={256}
									height={256}
									className="w-full h-full object-cover"
									loading="lazy"
								/>
							</div>
						</div>

						{/* Social Links */}
						<div className="flex space-x-6">
							{SOCIAL_LINKS.map(({ id, href, icon: Icon, label }) => (
								<a
									key={id}
									href={href}
									aria-label={label}
									target="_blank"
									rel="noopener noreferrer"
									className="text-ink-muted hover:text-brand transition-colors transform hover:scale-110"
								>
									<Icon className="w-7 h-7" />
								</a>
							))}
						</div>
					</motion.div>

					{/* Right Column: Text and CTAs */}
					<motion.div
						initial={{ x: 50, opacity: 0 }}
						animate={{ x: 0, opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className="text-center md:text-left"
					>
						<h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-4 text-ink">
							Shedrack{" "}
							<span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
								Okunda
							</span>
						</h1>

						<h2 className="text-xl md:text-2xl font-semibold text-brand mb-6">
							Full-Stack MERN Developer
						</h2>

						<p className="text-lg md:text-xl text-ink-muted mb-6 leading-relaxed max-w-xl">
							I build scalable and responsive applications that combine clean
							design, performance, and real-world usability.
						</p>

						{/* Tech Stack */}
						<div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
							{TECH_STACK.map((tech) => (
								<span
									key={tech}
									className="px-3 py-1 rounded-full bg-badge border border-badge-edge text-xs font-medium text-badge-ink"
								>
									{tech}
								</span>
							))}
						</div>

						{/* CTA Buttons */}
						<div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
							<Link
								to="/projects"
								className="px-8 py-3 bg-brand hover:bg-brand-hover text-white rounded-lg font-semibold transition-all shadow-sm hover:scale-105 text-center"
							>
								View Projects
							</Link>
							<Link
								to="/contact"
								className="px-8 py-3 bg-card border border-edge text-ink hover:bg-surface-alt rounded-lg font-semibold transition-colors text-center"
							>
								Contact Me
							</Link>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
