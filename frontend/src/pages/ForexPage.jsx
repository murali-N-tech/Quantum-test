// frontend/src/pages/ForexPage.jsx

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Globe } from "lucide-react";
import api from "../services/api";
import { useTranslation } from "react-i18next";

const AnimatedListItem = ({ pair, index, gradient }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: index * 0.05 }}
    whileHover={{ scale: 1.01 }}
    className="p-4 rounded-xl shadow-lg cursor-pointer transition-all duration-300 transform backdrop-blur-md flex items-center justify-between"
    style={{
      background: gradient,
      border: "1px solid rgba(255, 255, 255, 0.3)",
    }}
  >
    <div className="flex items-center space-x-4">
      <div className="p-3 rounded-full flex items-center justify-center bg-gray-700/50">
        <Globe size={24} className="text-white" />
      </div>
      <div className="flex-grow">
        <h3 className="text-lg font-bold text-white">{pair.symbol}</h3>
        <p className="text-sm text-gray-400">{pair.name}</p>
      </div>
    </div>
    <div className="flex space-x-8 items-center text-sm font-semibold text-gray-400">
      <span>Market: {pair.market || "N/A"}</span>
      <span>Locale: {pair.locale || "N/A"}</span>
    </div>
  </motion.div>
);

const LoadingSkeleton = () => (
  <div className="flex flex-col space-y-4 animate-pulse">
    {[...Array(6)].map((_, index) => (
      <div
        key={index}
        className="p-4 rounded-xl shadow-lg bg-gray-200 dark:bg-gray-700 h-20"
      >
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-600"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const ForexPage = () => {
  const [pairs, setPairs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { t } = useTranslation();

  const gradientColors = [
    "linear-gradient(45deg, #102F56, #20558C)", // Dark Blue
    "linear-gradient(45deg, #6B3B10, #B55A17)", // Dark Orange
    "linear-gradient(45deg, #5C1C15, #8B2E24)", // Dark Red
    "linear-gradient(45deg, #113820, #1F6A3A)", // Dark Green
    "linear-gradient(45deg, #2E1246, #6A2F84)", // Dark Purple
  ];

  useEffect(() => {
    const fetchPairs = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/screener/forex/pairs");
        setPairs(response.data);
      } catch (err) {
        setError(
          "Failed to fetch Forex data. The API limit may have been reached."
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchPairs();
  }, []);

  const filteredPairs = pairs.filter(
    (pair) =>
      pair.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pair.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen text-[#1B1B1B] dark:text-gray-200 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[#1B1B1B] dark:text-white font-display">
            {t("forex.title")}
          </h1>
          <p className="text-lg text-center text-[#708090] dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            {t("forex.subtitle")}
          </p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="relative w-full max-w-lg">
            <input
              type="text"
              placeholder={t("forex.searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200
                         border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 
                         focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400"
              size={20}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {isLoading ? (
            <LoadingSkeleton />
          ) : error ? (
            <div className="p-16 text-center text-red-500">{error}</div>
          ) : filteredPairs.length > 0 ? (
            <div className="flex flex-col space-y-4">
              {filteredPairs.map((pair, index) => (
                <AnimatedListItem
                  key={pair.symbol}
                  pair={pair}
                  index={index}
                  gradient={gradientColors[index % gradientColors.length]}
                />
              ))}
            </div>
          ) : (
            <div className="p-16 text-center text-[#708090] dark:text-gray-400">
              No currency pairs found.
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ForexPage;