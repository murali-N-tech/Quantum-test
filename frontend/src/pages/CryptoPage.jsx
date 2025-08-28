// frontend/src/pages/CryptoPage.jsx

import React, { useState, useEffect } from "react";
import api from "../services/api";
import { motion } from "framer-motion";
import { Search, TrendingUp, TrendingDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const CryptoPage = () => {
  const [cryptos, setCryptos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    const fetchTopCryptos = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/screener/crypto/top");
        setCryptos(response.data);
      } catch (err) {
        setError("Failed to fetch cryptocurrency data.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchTopCryptos();
  }, []);

  const filteredCryptos = cryptos.filter(
    (crypto) =>
      crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="min-h-screen text-[#1B1B1B] dark:text-gray-200 
                 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900 dark:to-slate-800"
    >
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center text-[#1B1B1B] dark:text-white font-display">
            {t("crypto.title")}
          </h1>
          <p className="text-lg text-center text-[#708090] dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            {t("crypto.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-lg">
              <input
                type="text"
                placeholder={t("crypto.searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white dark:bg-gray-700 text-[#1B1B1B] dark:text-gray-200 
                           border-2 border-[#E0E0E0] dark:border-gray-600 focus:outline-none focus:ring-2 
                           focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#708090] dark:text-gray-400"
                size={20}
              />
            </div>
          </div>

          {isLoading ? (
            <div className="text-center p-16 text-[#708090] dark:text-gray-400">
              Loading cryptocurrency data...
            </div>
          ) : error ? (
            <div className="text-center p-16 text-red-500">{error}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredCryptos.length > 0 ? (
                filteredCryptos.map((crypto, index) => (
                  <motion.div
                    key={crypto.id}
                    className="p-6 text-left rounded-xl shadow-lg transition-all duration-300 transform bg-white dark:bg-slate-800 
                               border border-[#E0E0E0] dark:border-gray-700"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{
                      y: -5,
                      boxShadow: "0 10px 30px rgba(112, 128, 144, 0.2)",
                    }}
                  >
                    <div className="flex items-center mb-4">
                      <img
                        src={crypto.image}
                        alt={crypto.name}
                        className="w-10 h-10 mr-4"
                      />
                      <div>
                        <h2 className="font-bold text-[#1B1B1B] dark:text-gray-100 text-lg">
                          {crypto.name}
                        </h2>
                        <p className="text-sm text-[#708090] dark:text-gray-400 uppercase">
                          {crypto.symbol}
                        </p>
                      </div>
                    </div>
                    <p className="text-2xl font-semibold text-[#1B1B1B] dark:text-gray-100 mb-1">
                      $
                      {crypto.price.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 6,
                      })}
                    </p>
                    <div
                      className={`flex items-center text-sm ${
                        crypto.changePercent24h >= 0
                          ? "text-[#4CBB17]"
                          : "text-[#D9381E]"
                      }`}
                    >
                      {crypto.changePercent24h >= 0 ? (
                        <TrendingUp size={16} className="mr-1" />
                      ) : (
                        <TrendingDown size={16} className="mr-1" />
                      )}
                      {crypto.changePercent24h.toFixed(2)}% (24h)
                    </div>
                  </motion.div>
                ))
              ) : (
                <p className="col-span-full text-center text-[#708090] dark:text-gray-400 py-16">
                  No cryptocurrencies found matching your search.
                </p>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default CryptoPage;