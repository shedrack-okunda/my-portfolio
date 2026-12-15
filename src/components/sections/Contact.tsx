import type React from "react";
import { motion, type Variants } from "framer-motion";
import { PERSONAL_INFO } from "../../config/personal";

const containerVariants: Variants = {
	hidden: {},
	visible: {
		transition: { staggerChildren: 0.15 },
	},
};

const itemVariants: Variants = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { type: "spring", stiffness: 70, damping: 15 },
	},
};

const Contact: React.FC = () => {
	return (
		<section
			id="contact"
			className="py-20 bg-surface transition-colors duration-200"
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
						id="contact-heading"
						initial={{ opacity: 0, y: -20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent"
					>
						Let's Connect
					</motion.h2>

					<motion.div
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						className="my-5 text-center"
					>
						<span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 rounded-full text-sm font-medium">
							<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
							Available for Developer Opportunities
						</span>
					</motion.div>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ delay: 0.2, duration: 0.6 }}
						className="text-xl text-ink-muted max-w-3xl mx-auto"
					>
						Ready to bring your ideas to life? Let’s discuss how we can work
						together.
					</motion.p>
				</motion.div>

				<div className="max-w-4xl mx-auto">
					{/* Contact Info */}
					<motion.div
						variants={containerVariants}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
						className="grid sm:grid-cols-2 gap-6"
					>
						{PERSONAL_INFO.map(({ icon: Icon, title, detail, link }, i) => (
							<motion.a
								key={i}
								href={link}
								target="_blank"
								rel="noopener noreferrer"
								variants={itemVariants}
								className="flex items-center space-x-4 group bg-card border border-edge hover:border-brand/50 p-4 rounded-xl shadow-2xs transition-all"
							>
								<div className="w-12 h-12 bg-badge border border-badge-edge rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
									<Icon className="w-6 h-6 text-brand" />
								</div>
								<div>
									<h3 className="font-semibold text-ink group-hover:text-brand transition-colors duration-200">
										{title}
									</h3>
									<p className="text-sm text-ink-muted">{detail}</p>
								</div>
							</motion.a>
						))}
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default Contact;
