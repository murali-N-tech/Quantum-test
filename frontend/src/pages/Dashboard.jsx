// frontend/src/pages/Dashboard.jsx

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart2,
  CircleDollarSign,
  Globe,
  Newspaper,
  Atom,
} from "lucide-react";

const DashboardCard = ({
  to,
  icon,
  name,
  description,
  gradient,
  delay,
  textColor,
  exploreColor,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
      style={{
        background: gradient,
      }}
    >
      <Link to={to} className="block p-8 h-full group">
        <div className="flex flex-col items-start h-full">
          <div className="mb-4">
            {React.cloneElement(icon, { size: 64, color: "#FFFFFF" })}
          </div>
          <div className="flex flex-col flex-grow">
            <h2
              className="text-2xl md:text-3xl font-bold mb-2"
              style={{ color: textColor }}
            >
              {name}
            </h2>
            <p className="text-white opacity-80 mb-4">{description}</p>
          </div>
          <div className="mt-auto">
            <span
              className="font-semibold flex items-center transition-opacity duration-300 group-hover:opacity-100"
              style={{ color: exploreColor }}
            >
              Explore →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const Dashboard = () => {
  const sections = [
    {
      name: "Stocks",
      path: "/stocks",
      icon: <BarChart2 />,
      description: "Explore stocks data and tools.",
      gradient: "linear-gradient(45deg, #5C1C15, #8B2E24)",
      textColor: "#F87171",
      exploreColor: "#F87171",
    },
    {
      name: "Crypto",
      path: "/crypto",
      icon: <CircleDollarSign />,
      description: "Explore crypto data and tools.",
      gradient: "linear-gradient(45deg, #6B3B10, #B55A17)",
      textColor: "#FF9F40",
      exploreColor: "#FF9F40",
    },
    {
      name: "Forex",
      path: "/forex",
      icon: <Globe />,
      description: "Explore forex data and tools.",
      gradient: "linear-gradient(45deg, #113820, #1F6A3A)",
      textColor: "#22C55E",
      exploreColor: "#22C55E",
    },
    {
      name: "News",
      path: "/trading",
      icon: <Newspaper />,
      description: "Explore news data and tools.",
      gradient: "linear-gradient(45deg, #102F56, #20558C)",
      textColor: "#3B82F6",
      exploreColor: "#3B82F6",
    },
    {
      name: "Optimizer",
      path: "/portfolio",
      icon: <Atom />,
      description: "Explore portfolio optimizer data and tools.",
      gradient: "linear-gradient(45deg, #2E1246, #6A2F84)",
      textColor: "#A855F7",
      exploreColor: "#A855F7",
    },
  ];

  return (
    <div
      className="overflow-hidden min-h-screen text-[#1B1B1B] dark:text-gray-200 
                 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900 dark:to-slate-800"
    >
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[#1B1B1B] dark:text-white font-display">
            Market Dashboard
          </h1>
          <p className="text-lg text-center text-[#708090] dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Your central command for navigating the complexities of the
            financial markets. Select a category to begin your analysis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, index) => (
            <DashboardCard
              key={section.name}
              to={section.path}
              icon={section.icon}
              name={section.name}
              description={section.description}
              gradient={section.gradient}
              textColor={section.textColor}
              exploreColor={section.exploreColor}
              delay={0.1 + index * 0.1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;