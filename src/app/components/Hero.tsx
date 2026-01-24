"use client";

import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaInstagram, FaLinkedin, FaTable, FaChartBar, FaDatabase, FaGraduationCap, FaRocket, FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn, scaleIn } from "@/utils/animations";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="py-20 md:py-28">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            className="flex justify-center items-center mb-6"
            {...scaleIn}
            transition={{ delay: 0.2 }}
          >
            <Image
              src="/profile.jpeg"
              alt="Profile"
              width={120}
              height={120}
              className="rounded-full w-32 h-32 md:w-36 md:h-36 object-cover ring-4 ring-blue-100 dark:ring-blue-900/50 shadow-lg"
            />
          </motion.div>

          {/* Academic/New Grad Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-4 py-2 rounded-full mb-6"
            {...fadeIn}
            transition={{ delay: 0.3 }}
          >
            <FaGraduationCap />
            <span className="text-sm font-medium">MCA Student | Aspiring Data Analyst</span>
          </motion.div>

          {/* Heading with typing animation */}
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-black dark:text-white leading-tight"
            {...fadeInUp}
            transition={{ delay: 0.4 }}
          >
            Turning Data into{" "}
            <motion.span
              className="inline-block text-blue-600 dark:text-blue-400"
              {...fadeIn}
              transition={{ delay: 0.8 }}
            >
              <TypeAnimation
                sequence={[
                  "",
                  800,
                  "Valuable Insights",
                  3000,
                  "Smart Decisions",
                  3000,
                  "Clear Stories",
                  3000,
                  "Visual Stories",
                  3000,
                ]}
                wrapper="span"
                speed={30}
                deletionSpeed={20}
                repeat={Infinity}
                cursor={true}
              />
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
            {...fadeInUp}
            transition={{ delay: 0.5 }}
          >
            Hi, I&apos;m <span className="font-semibold text-black dark:text-white">Chinmay Srivastava</span>
            <br />
            <span className="text-base md:text-lg">Aspiring Data Analyst | SQL Enthusiast | Python Learner | Excel Expert</span>
          </motion.p>

          {/* Fresher Strengths */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
            {...fadeInUp}
            transition={{ delay: 0.6 }}
          >
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="flex items-center justify-center mb-2">
                <FaBrain className="text-2xl text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-lg font-bold text-gray-800 dark:text-white mb-1">Analytical Mindset</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Strong problem-solving & critical thinking</div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="flex items-center justify-center mb-2">
                <FaRocket className="text-2xl text-green-600 dark:text-green-400" />
              </div>
              <div className="text-lg font-bold text-gray-800 dark:text-white mb-1">Quick Learner</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Eager to adapt & master new tools</div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="flex items-center justify-center mb-2">
                <FaDatabase className="text-2xl text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-lg font-bold text-gray-800 dark:text-white mb-1">Detail-Oriented</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Meticulous attention to data accuracy</div>
            </div>
          </motion.div>

          <motion.p
            className="text-lg text-gray-500 dark:text-gray-400 mb-8 italic max-w-2xl mx-auto"
            {...fadeInUp}
            transition={{ delay: 0.7 }}
          >
            &quot;Passionate about uncovering patterns in data and transforming them into actionable insights for better decision-making&quot;
          </motion.p>

          <motion.div
            className="flex justify-center space-x-4 mb-8"
            {...fadeInUp}
            transition={{ delay: 0.8 }}
          >
            <motion.a
              href="https://github.com/chinmay080503"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-black hover:text-gray-700 dark:text-white dark:hover:text-gray-300 transition-colors p-2 bg-gray-100 dark:bg-gray-800 rounded-full"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/chinmay-srivastava-3436421b4/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-black hover:text-blue-700 dark:text-white dark:hover:text-blue-300 transition-colors p-2 bg-gray-100 dark:bg-gray-800 rounded-full"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/aguylivingonearth/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-black hover:text-pink-600 dark:text-white dark:hover:text-pink-400 transition-colors p-2 bg-gray-100 dark:bg-gray-800 rounded-full"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaInstagram />
            </motion.a>
          </motion.div>

          <motion.div
            className="flex flex-col md:flex-row justify-center gap-4"
            {...fadeInUp}
            transition={{ delay: 0.9 }}
          >
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 rounded-lg font-semibold transition-all duration-200
               bg-white text-gray-800 hover:bg-gray-50
               dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700
               border border-gray-300 dark:border-gray-700
               shadow-lg hover:shadow-xl"
              >
                <FaDatabase className="mr-2" />
                Download Resume
              </a>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 rounded-lg font-semibold transition-all duration-200
               bg-white text-gray-800 hover:bg-gray-50
               dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700
               border border-gray-300 dark:border-gray-700
               shadow-lg hover:shadow-xl"
              >
                <FaChartBar className="mr-2" />
                View Projects
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 rounded-lg font-semibold transition-all duration-200
               bg-white text-gray-800 hover:bg-gray-50
               dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700
               border border-gray-300 dark:border-gray-700
               shadow-lg hover:shadow-xl"
              >
                <FaTable className="mr-2" />
                Contact Me
              </Link>
            </motion.div>
          </motion.div>

          {/* Tech Stack - Fresher Version */}
          <motion.div
            className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800"
            {...fadeInUp}
            transition={{ delay: 1 }}
          >
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">
              Currently Working With
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: 'Excel', level: 'Advanced' },
                { name: 'SQL', level: 'Intermediate' },
                { name: 'Python', level: 'Intermediate' },
                { name: 'Pandas', level: 'Learning' },
                { name: 'Power BI', level: 'Beginner' },
                { name: 'Tableau', level: 'Learning' },
                { name: 'Git', level: 'Intermediate' }
              ].map((tech, index) => (
                <span
                  key={tech.name}
                  className="px-4 py-2 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                >
                  {tech.name}
                  <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
                    {tech.level}
                  </span>
                </span>
              ))}
            </div>
            
            {/* Learning Progress */}
            <motion.div
              className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-lg border border-blue-100 dark:border-blue-800/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Continuously expanding my skillset</span>
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                Currently focused on mastering data visualization and advanced SQL techniques
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}