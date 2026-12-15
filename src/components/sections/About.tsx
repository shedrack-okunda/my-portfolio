import { Code } from "lucide-react";
import type React from "react";
import { PASSIONS } from "../../config/passions";
import { motion } from "framer-motion";

const CURRENTLY_LEARNING = [
	"React Native",
	"Next.js",
	"System Design",
	"PostgreSQL",
	"Docker",
	"Nest.js",
	"DevOps",
];

const About: React.FC = () => {
	return (
		<motion.section
			id="about"
			className="py-20 bg-surface-alt transition-colors duration-200"
			initial={{ opacity: 0 }}
			whileInView={{ opacity: 1 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6 }}
		>
			<div className="container mx-auto px-6">
				{/* Heading */}
				<div className="text-center mb-16">
					<motion.h2
						initial={{ opacity: 0, y: -30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent"
					>
						About Me
					</motion.h2>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ delay: 0.2, duration: 0.6 }}
						className="text-xl text-ink-muted max-w-3xl mx-auto"
					>
						Full-stack developer focused on building modern, responsive, and
						user-centered applications with clean design and scalable
						architecture.
					</motion.p>
				</div>

				<div className="grid md:grid-cols-2 gap-12 items-center">
					{/* Left Box */}
					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="w-full h-96 bg-card border border-edge rounded-2xl flex items-center justify-center shadow-sm relative overflow-hidden"
					>
						<div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/10 to-accent/10" />
						<div className="text-center relative z-10 px-6">
							<Code
								className="w-24 h-24 mx-auto mb-4 text-brand"
								aria-hidden="true"
							/>
							<p className="text-ink-muted font-medium">
								Building scalable web & mobile experiences
							</p>
						</div>
					</motion.div>

					{/* Right Content */}
					<div className="space-y-6">
						{[
							"I’m a full-stack developer focused on building responsive and scalable web applications using modern technologies like React, Node.js, TypeScript, and MongoDB. I enjoy turning ideas into functional products with clean user interfaces and efficient backend systems.",

							"I’m particularly interested in frontend engineering, API development, authentication systems, and performance optimization. I enjoy solving real-world problems through code and continuously improving my development workflow and software architecture skills.",

							"Currently, I’m expanding my skills in mobile development with React Native while continuing to deepen my knowledge of full-stack application development. I’m actively seeking internship and junior developer opportunities where I can contribute, collaborate, and grow as a software engineer.",
						].map((text, idx) => (
							<motion.p
								key={idx}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: 0.2 * idx, duration: 0.6 }}
								className={`text-lg text-ink-muted leading-relaxed ${
									idx === 2 ? "italic" : ""
								}`}
							>
								{text}
							</motion.p>
						))}

						<div className="mt-8">
							<h3 className="text-lg font-semibold mb-4 text-ink">
								Currently Learning
							</h3>

							<div className="flex flex-wrap gap-3">
								{CURRENTLY_LEARNING.map((item) => (
									<span
										key={item}
										className="px-4 py-2 bg-badge border border-badge-edge rounded-full text-sm font-medium text-badge-ink"
									>
										{item}
									</span>
								))}
							</div>
						</div>

						{/* Passions */}
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
							{PASSIONS.map(({ id, icon: Icon, title, description }, idx) => (
								<motion.div
									key={id}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{
										delay: 0.2 * idx,
										duration: 0.5,
									}}
									whileHover={{
										scale: 1.03,
										transition: {
											type: "spring",
											stiffness: 200,
										},
									}}
									className="flex items-center space-x-3 p-3.5 bg-card border border-edge rounded-xl shadow-2xs cursor-default"
									role="group"
									tabIndex={0}
									aria-label={title}
								>
									<div className="text-brand shrink-0">
										<Icon className="w-6 h-6" aria-hidden="true" />
									</div>
									<div>
										<h4 className="font-semibold text-sm text-ink">{title}</h4>
										<p className="text-xs text-ink-muted">{description}</p>
									</div>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</div>
		</motion.section>
	);
};

export default About;
