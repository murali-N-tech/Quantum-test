// frontend/src/pages/HomePage.jsx

import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Cpu, ShieldCheck } from "lucide-react";
import { Zap, Layers } from "lucide-react";

// FeatureCard component for the solution section
const FeatureCard = ({ icon, title, children }) => (
  <motion.div
    className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-[#E0E0E0] dark:border-gray-700 transition-all duration-300"
    whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(112, 128, 144, 0.2)" }}
  >
    <div className="flex justify-center items-center mb-4">
      <div className="p-3 bg-[#708090]/10 rounded-full">{icon}</div>
    </div>
    <h3 className="text-xl font-bold text-[#1B1B1B] dark:text-gray-100 mb-2">
      {title}
    </h3>
    <p className="text-[#708090] dark:text-gray-400">{children}</p>
  </motion.div>
);

// SpotlightCard component for interactive highlight effect
const SpotlightCard = ({ children, className, spotlightColor }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const divRef = useRef(null);

  const handleMouseMove = (e) => {
    if (divRef.current) {
      const rect = divRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <div
      ref={divRef}
      className={`relative overflow-hidden group transition-all duration-300 ${className}`}
      onMouseMove={handleMouseMove}
      style={{
        "--x": `${mousePosition.x}px`,
        "--y": `${mousePosition.y}px`,
        background: "transparent",
      }}
    >
      <div
        className="absolute w-full h-full inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px at var(--x) var(--y), ${spotlightColor}, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div
      className="overflow-hidden min-h-screen text-[#1B1B1B] dark:text-gray-200 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900 dark:to-slate-800"
    >
      {/* About the Website Section (Top) */}
      <section className="py-8 md:py-12 px-4 md:px-8 container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-2 text-[#1B1B1B] dark:text-white font-display">
            What is QuantumFolio About?
          </h2>
          <p className="text-lg sm:text-xl text-[#1B1B1B] dark:text-gray-300 font-light">
            Our project focuses on applying **Quantum Approximate Optimization
            Algorithm (QAOA)** to portfolio management with the goal of
            maximizing returns while minimizing risk. Traditional financial
            portfolio optimization is a complex problem due to the large number
            of assets and the trade-off between expected returns and volatility
            (risk). This innovative approach aims to solve this complexity and
            provide a competitive edge in the market.
          </p>
        </motion.div>
      </section>

      {/* Main Hero Section with Image */}
      <section className="relative px-4 md:px-8 py-8 md:py-12 container mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column: Title and Button */}
          <div className="flex flex-col space-y-6 md:space-y-8">
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-[#1B1B1B] dark:text-white font-display">
                QuantumFolio
              </h1>
              <p className="text-lg sm:text-xl text-[#1B1B1B] dark:text-gray-300 font-light">
                Leverage the power of quantum computing to maximize your returns
                and minimize your risk.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/portfolio"
                className="inline-flex items-center bg-[#4CBB17] text-white font-bold py-4 px-8 md:py-5 md:px-16 rounded-full text-xl md:text-2xl hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                Optimize My Portfolio
                <ArrowRight className="ml-2 md:ml-3" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Image with Spotlight Effect */}
          <div className="flex justify-center md:justify-end">
            <SpotlightCard
              className="w-full max-w-xs md:max-w-sm"
              spotlightColor="rgba(80, 200, 120, 0.15)"
            >
              <motion.img
                src="https://res.cloudinary.com/dmmprl5sc/image/upload/v1756309059/port_folio_b5fgvh.svg"
                alt="A conceptual representation of a financial portfolio"
                className="w-full h-auto object-contain"
                style={{ width: "500px", height: "500px" }}
                variants={itemVariants}
              />
            </SpotlightCard>
          </div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 md:py-20 px-4 md:px-8 bg-white/50 dark:bg-gray-800/20">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#1B1B1B] dark:text-white">
              How It Works
            </h2>
            <p className="text-base sm:text-lg mb-12 max-w-2xl mx-auto text-[#708090] dark:text-gray-400">
              Our platform simplifies complex quantum-inspired optimization into
              a simple, three-step process.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="flex flex-col items-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-[#E0E0E0] dark:border-gray-700"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="p-4 rounded-full bg-[#4CBB17]/10 mb-4">
                <Layers size={32} className="text-[#4CBB17]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1B1B1B] dark:text-gray-100 mb-2">
                1. Select Assets
              </h3>
              <p className="text-[#708090] dark:text-gray-400 text-center">
                Choose the stocks, crypto, and forex pairs you're interested in
                from our comprehensive data.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col items-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-[#E0E0E0] dark:border-gray-700"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="p-4 rounded-full bg-[#4CBB17]/10 mb-4">
                <Zap size={32} className="text-[#4CBB17]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1B1B1B] dark:text-gray-100 mb-2">
                2. Run Optimization
              </h3>
              <p className="text-[#708090] dark:text-gray-400 text-center">
                Our quantum-inspired engine runs a powerful simulation to find
                the optimal portfolio allocation.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col items-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-[#E0E0E0] dark:border-gray-700"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="p-4 rounded-full bg-[#4CBB17]/10 mb-4">
                <ShieldCheck size={32} className="text-[#4CBB17]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1B1B1B] dark:text-gray-100 mb-2">
                3. Analyze Results
              </h3>
              <p className="text-[#708090] dark:text-gray-400 text-center">
                View your optimal asset weights and key performance metrics like
                Sharpe Ratio and VaR.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Solution & Features Section (Bottom) */}
      <section className="py-12 md:py-20 px-4 md:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-[#1B1B1B] dark:text-white">
              Our Solution: The Quantum Advantage
            </h2>
            <p className="text-base sm:text-lg text-center text-[#1B1B1B] dark:text-gray-300 mb-12 max-w-2xl mx-auto">
              Our platform combines cutting-edge technology with comprehensive
              market data to give you an unparalleled advantage.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Cpu size={28} className="text-[#4CBB17]" />}
              title="Quantum-Inspired AI"
            >
              Harness the power of our advanced algorithms to find optimal
              portfolio allocations that traditional methods might miss.
            </FeatureCard>
            <FeatureCard
              icon={<BarChart2 size={28} className="text-[#4CBB17]" />}
              title="Comprehensive Data"
            >
              Access real-time data for stocks, cryptocurrencies, and forex
              markets, all in one unified platform.
            </FeatureCard>
            <FeatureCard
              icon={<ShieldCheck size={28} className="text-[#4CBB17]" />}
              title="Risk Analysis"
            >
              Our optimizer doesn't just focus on returns; it provides key
              metrics like Value at Risk (VaR) to help you understand your
              portfolio's risk profile.
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-12 md:py-20 px-4 md:px-8 text-center">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-[#1B1B1B] dark:text-white">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg text-[#708090] dark:text-gray-400 mb-8">
            Begin your journey into quantum-powered finance today. Create an
            account and optimize your first portfolio in minutes.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center bg-[#1B1B1B] dark:bg-slate-200 text-white dark:text-black font-bold py-3 px-6 md:py-4 md:px-12 rounded-full text-lg md:text-xl hover:bg-opacity-80 dark:hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Create Your Account
            <ArrowRight className="ml-2 md:ml-3" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;