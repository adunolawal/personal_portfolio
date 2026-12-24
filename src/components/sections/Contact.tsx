import { motion } from "framer-motion";
import { ExternalLink, Mail } from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";
import { Planet } from "../Planet";

export function Contact() {
	return (
		<section
			id="contact"
			className="sec"
			style={{
				backgroundColor: "#0D0507",
				position: "relative",
				overflow: "hidden",
			}}
		>
			<div
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					width: "60%",
					height: "60%",
					background:
						"radial-gradient(ellipse, rgba(128,0,32,0.08) 0%, transparent 70%)",
					pointerEvents: "none",
				}}
			/>

			<div className="wrap" style={{ position: "relative" }}>
				<div
					style={{ maxWidth: "36rem", margin: "0 auto", textAlign: "center" }}
				>
					<ScrollReveal>
						<span
							className="sec-label"
							style={{ display: "block", textAlign: "center" }}
						>
							Let's talk
						</span>

						<h2
							style={{
								color: "#FAF6F0",
								fontWeight: 800,
								lineHeight: 1.25,
								fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
								marginBottom: "1.25rem",
								marginTop: "0.5rem",
							}}
						>
							Open to interesting conversations,{" "}
							<span style={{ color: "#800020" }}>good problems</span>, and teams
							building things that matter.
						</h2>

						<p
							style={{
								color: "#8B6355",
								fontSize: "0.95rem",
								lineHeight: 1.7,
								marginBottom: "2.5rem",
							}}
						>
							Whether you're building something ambitious in African fintech,
							exploring a collaboration, or just want to say hi — my inbox is
							open.
						</p>
					</ScrollReveal>

					<ScrollReveal delay={0.15}>
						<div
							style={{
								display: "flex",
								gap: "1rem",
								justifyContent: "center",
								flexWrap: "wrap",
							}}
						>
							<motion.a
								href="https://www.linkedin.com/in/adunolalawalsuliat/"
								target="_blank"
								rel="noopener noreferrer"
								whileHover={{ scale: 1.03, backgroundColor: "#A0304A" }}
								whileTap={{ scale: 0.97 }}
								style={{
									backgroundColor: "#800020",
									color: "#FAF6F0",
									padding: "0.85rem 2rem",
									borderRadius: "0.5rem",
									fontWeight: 600,
									fontSize: "0.95rem",
									display: "inline-flex",
									alignItems: "center",
									gap: "0.6rem",
									textDecoration: "none",
								}}
							>
								<ExternalLink size={17} />
								Connect on LinkedIn
							</motion.a>

							<motion.a
								href="mailto:adunolalawal@gmail.com"
								whileHover={{
									scale: 1.03,
									borderColor: "rgba(250,246,240,0.7)",
								}}
								whileTap={{ scale: 0.97 }}
								style={{
									border: "1.5px solid rgba(250,246,240,0.3)",
									color: "#FAF6F0",
									padding: "0.85rem 2rem",
									borderRadius: "0.5rem",
									fontWeight: 600,
									fontSize: "0.95rem",
									display: "inline-flex",
									alignItems: "center",
									gap: "0.6rem",
									textDecoration: "none",
								}}
							>
								<Mail size={17} />
								Send an email
							</motion.a>
						</div>
					</ScrollReveal>

					<ScrollReveal delay={0.25}>
						<div
							style={{
								marginTop: "5rem",
								paddingTop: "2rem",
								borderTop: "1px solid rgba(250,246,240,0.07)",
							}}
						>
							<p style={{ color: "rgba(250,246,240,0.3)", fontSize: "0.8rem" }}>
								© 2026 Adunola Suliat Lawal.
							</p>
						</div>
					</ScrollReveal>
				</div>
			</div>
		</section>
	);
}
