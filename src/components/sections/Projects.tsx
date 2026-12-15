import { ExternalLink, Github } from "lucide-react";
import React from "react";
import { PROJECTS } from "../../config/projects";
import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
	hidden: {},
	visible: {
		transition: {
			staggerChildren: 0.15,
		},
	},
};

const cardVariants: Variants = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { type: "spring", stiffness: 60, damping: 12 },
	},
};

const Projects: React.FC = () => {
	return (
		<section
			id="projects"
			className="py-20 bg-surface-alt transition-colors duration-200"
		>
			<div className="container mx-auto px-6">
				{/* Section Header */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					className="text-center mb-16"
				>
					<motion.h2
						id="projects-heading"
						initial={{ opacity: 0, y: -20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent"
					>
						Featured Projects
					</motion.h2>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ delay: 0.2, duration: 0.6 }}
						className="text-xl text-ink-muted max-w-3xl mx-auto"
					>
						A showcase of my recent work, demonstrating expertise in full-stack
						development and modern web technologies.
					</motion.p>
				</motion.div>

				{/* Projects Grid */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
					className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
				>
					{PROJECTS.map(
						({
							id,
							title,
							description,
							features,
							challenges,
							technologies,
							category,
							imageUrl,
							githubUrl,
							liveUrl,
						}) => (
							<motion.div
								key={id}
								variants={cardVariants}
								className="group focus-within:ring-2 focus-within:ring-brand rounded-2xl"
							>
								<div className="h-full flex flex-col bg-card rounded-2xl overflow-hidden border border-edge hover:border-brand/50 transition-all duration-300 shadow-2xs hover:shadow-lg">
									{/* Project Image */}
									<div className="relative h-48 overflow-hidden bg-surface-alt">
										<motion.img
											src={imageUrl}
											alt={title}
											className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
											whileHover={{ scale: 1.08 }}
											transition={{
												type: "spring",
												stiffness: 80,
											}}
											loading="lazy"
										/>
										<div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
										<div className="absolute top-4 right-4">
											<span className="px-3 py-1 bg-brand text-white rounded-full text-xs font-medium shadow-sm">
												{category}
											</span>
										</div>
									</div>

									{/* Content */}
									<div className="p-6 flex-1 flex flex-col">
										<h3 className="text-xl font-bold mb-3 text-ink group-hover:text-brand transition-colors duration-200">
											{title}
										</h3>
										<p className="text-ink-muted mb-4 leading-relaxed">
											{description}
										</p>

										{features && (
											<div className="mt-4 space-y-1">
												<p className="text-sm text-brand font-semibold">
													Key Features:
												</p>
												<ul className="text-sm text-ink-muted list-disc list-inside space-y-1">
													{features.map((feature, i) => (
														<li key={i}>{feature}</li>
													))}
												</ul>
											</div>
										)}

										{challenges && (
											<div className="mt-4">
												<p className="text-sm text-accent font-semibold">
													Challenges Solved:
												</p>
												<p className="text-sm text-ink-muted mt-1">
													{challenges}
												</p>
											</div>
										)}

										{/* Tech Stack */}
										<div className="flex flex-wrap gap-2 mt-5 mb-6">
											{technologies.map((tech, index) => (
												<span
													key={index}
													className="px-2.5 py-1 bg-badge border border-badge-edge text-badge-ink rounded-md text-xs font-medium"
												>
													{tech}
												</span>
											))}
										</div>

										{/* Links */}
										<div className="flex space-x-5 mt-auto pt-4 border-t border-edge">
											{githubUrl && (
												<a
													href={githubUrl}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={`View source code for ${title}`}
													className="flex items-center space-x-2 text-sm font-medium text-ink-muted hover:text-brand transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand rounded"
												>
													<Github className="w-4 h-4" />
													<span>Code</span>
												</a>
											)}
											{liveUrl && (
												<a
													href={liveUrl}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={`View live demo of ${title}`}
													className="flex items-center space-x-2 text-sm font-medium text-ink-muted hover:text-brand transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand rounded"
												>
													<ExternalLink className="w-4 h-4" />
													<span>Live Demo</span>
												</a>
											)}
										</div>
									</div>
								</div>
							</motion.div>
						),
					)}
				</motion.div>
			</div>
		</section>
	);
};

export default Projects;
