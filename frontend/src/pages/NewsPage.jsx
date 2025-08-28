// frontend/src/pages/NewsPage.jsx

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, ArrowUpRight } from "lucide-react";
import api from "../services/api";
import { useTranslation } from "react-i18next";

const purpleGradient = "linear-gradient(to bottom, #4b0082, #6a2f84)";

const FeaturedArticle = ({ article }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block h-72 overflow-hidden rounded-xl shadow-2xl group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        background: purpleGradient,
        border: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background:
            "radial-gradient(circle at center, rgba(200, 162, 200, 0.2), transparent 75%)",
        }}
      />
      <div className="relative z-10 flex flex-col justify-between h-full p-6">
        <div>
          <span className="bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            Featured
          </span>
          <h2 className="text-2xl font-bold text-white mt-4 transition-colors group-hover:text-purple-300">
            {article.headline}
          </h2>
          <p className="text-sm text-gray-300 mt-2 opacity-80">
            {article.source} •{" "}
            {new Date(article.datetime * 1000).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center text-sm font-semibold text-white mt-auto">
          Read Full Article
          <ArrowUpRight
            size={16}
            className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
          />
        </div>
      </div>
    </motion.a>
  );
};

const NewsCard = ({ article, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block p-6 rounded-xl shadow-lg h-full group"
        style={{
          background: purpleGradient,
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div className="flex justify-between items-start">
          <div className="flex-grow">
            <p className="text-sm font-semibold text-purple-400 mb-1">
              {article.source}
            </p>
            <h2 className="text-lg font-bold text-white mb-2 transition-colors group-hover:text-purple-300">
              {article.headline}
            </h2>
          </div>
          <ExternalLink
            className="text-gray-400 group-hover:text-purple-400 transition-colors flex-shrink-0 ml-4"
            size={20}
          />
        </div>
        <p className="text-sm text-gray-400 mt-2">{article.summary}</p>
        <p className="text-xs text-gray-500 mt-4">
          {new Date(article.datetime * 1000).toLocaleString()}
        </p>
      </a>
    </motion.div>
  );
};

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredNews, setFilteredNews] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/screener/trading/news");
        setNews(response.data);
      } catch (err) {
        setError(
          "Failed to fetch market news. The API limit may have been reached."
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchNews();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      setFilteredNews(
        news.filter(
          (article) =>
            article.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.summary.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    } else {
      setFilteredNews(news);
    }
  }, [searchTerm, news]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[#1B1B1B] dark:text-white font-display">
            {t("news.title")}
          </h1>
          <p className="text-lg text-center text-[#708090] dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            {t("news.subtitle")}
          </p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <div className="relative w-full max-w-lg">
            <input
              type="text"
              placeholder={t("news.searchPlaceholder")}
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

        {isLoading ? (
          <p className="text-center p-16 text-[#708090] dark:text-gray-400">
            Loading latest market news...
          </p>
        ) : error ? (
          <p className="text-center p-16 text-red-500">{error}</p>
        ) : (
          <AnimatePresence mode="wait">
            {filteredNews.length > 0 ? (
              <motion.div
                key={searchTerm}
                className="space-y-8"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.05 },
                  },
                }}
                initial="hidden"
                animate="visible"
              >
                <FeaturedArticle article={filteredNews[0]} />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredNews.slice(1).map((article, index) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      delay={index * 0.05}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="text-center p-16 text-[#708090] dark:text-gray-400">
                No articles found matching your search.
              </div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default NewsPage;