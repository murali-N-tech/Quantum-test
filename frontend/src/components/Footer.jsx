// frontend/src/components/Footer.jsx

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer
      className="border-t border-gray-300 dark:border-gray-700 
                 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-[#3f4c6b] dark:to-[#606c88]"
    >
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">
              QuantumFolio
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Leveraging quantum-inspired algorithms to provide cutting-edge
              portfolio optimization and financial insights.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  Support
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">
              Disclaimer
            </h3>
            <p className="text-sm text-light green-500">
              This tool is for informational purposes only and should not be
              considered financial advice. All investments carry risk.
            </p>
          </motion.div>
        </div>
        <div className="text-center text-gray-500 mt-8 pt-6 border-t border-gray-300 dark:border-gray-700">
          <p>
            &copy; {new Date().getFullYear()} QuantumFolio by StackZy. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;