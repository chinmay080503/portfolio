'use client'

import { FaChartLine, FaDatabase, FaChartBar, FaPython, FaTable, FaTools, FaGraduationCap, FaRocket } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { 
  fadeInUp, 
  fadeInDown, 
  fadeIn, 
  staggerContainer, 
  cardHover, 
  cardHoverSmall 
} from '@/utils/animations'

export default function About() {
  return (
    <div className="container max-w-7xl mx-auto py-12">
      <motion.h1 
        className="text-4xl font-bold mb-8 text-center"
        {...fadeInDown}
      >
        About Me
      </motion.h1>
      
      {/* Bio Section */}
      <motion.section 
        className="mb-16"
        {...fadeInUp}
      >
        <p className="text-lg text-secondary max-w-3xl mx-auto text-center">
          A passionate and analytical fresher excited about transforming raw data into meaningful insights. 
          With a solid foundation in data analysis tools and a keen eye for detail, I'm eager to apply my skills 
          to real-world problems and contribute to data-driven decision making.
        </p>
      </motion.section>

      {/* Strengths Section */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {[
          { value: 'Fast Learner', label: 'Quickly adapt to new technologies and methodologies', icon: <FaRocket className="text-3xl text-blue-600" /> },
          { value: 'Analytical Mindset', label: 'Strong problem-solving and critical thinking abilities', icon: <FaChartLine className="text-3xl text-green-600" /> },
          { value: 'Detail-Focused', label: 'Meticulous attention to accuracy and data quality', icon: <FaDatabase className="text-3xl text-purple-600" /> }
        ].map((strength, index) => (
          <motion.div
            key={strength.label}
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md text-center border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHoverSmall}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex justify-center mb-2">{strength.icon}</div>
            <div className="text-2xl font-bold text-primary mb-2">{strength.value}</div>
            <div className="text-secondary text-sm">{strength.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Skills Section */}
      <motion.section 
        className="mb-16"
        {...fadeIn}
        transition={{ delay: 0.2 }}
      >
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center"
          {...fadeInUp}
        >
          Technical Skills
        </motion.h2>
        <motion.div 
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHover}
          >
            <div className="flex items-center mb-4">
              <FaDatabase className="h-8 w-8 text-green-600 mr-3" />
              <h3 className="text-xl font-semibold">Database & SQL</h3>
            </div>
            <ul className="text-secondary space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                SQL Queries & Joins
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Data Extraction & Filtering
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Aggregations & Grouping
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Subqueries & CTEs
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                MySQL & PostgreSQL Basics
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHover}
          >
            <div className="flex items-center mb-4">
              <FaPython className="h-8 w-8 text-yellow-600 mr-3" />
              <h3 className="text-xl font-semibold">Python for Data</h3>
            </div>
            <ul className="text-secondary space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Pandas for Data Manipulation
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                NumPy for Numerical Analysis
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Data Cleaning & Preparation
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Matplotlib/Seaborn Visualization
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Jupyter Notebooks
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHover}
          >
            <div className="flex items-center mb-4">
              <FaChartBar className="h-8 w-8 text-purple-600 mr-3" />
              <h3 className="text-xl font-semibold">Data Visualization</h3>
            </div>
            <ul className="text-secondary space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Excel (Advanced Formulas)
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Pivot Tables & Charts
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                Power BI Fundamentals
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                Tableau Basics
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Data Storytelling Principles
              </li>
            </ul>
          </motion.div>

          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHover}
          >
            <div className="flex items-center mb-4">
              <FaChartLine className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-xl font-semibold">Analysis Fundamentals</h3>
            </div>
            <ul className="text-secondary space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Statistical Analysis Basics
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Data Quality Assessment
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Trend & Pattern Recognition
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Descriptive Analytics
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                A/B Testing Concepts
              </li>
            </ul>
          </motion.div>

          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHover}
          >
            <div className="flex items-center mb-4">
              <FaTable className="h-8 w-8 text-red-600 mr-3" />
              <h3 className="text-xl font-semibold">Business Acumen</h3>
            </div>
            <ul className="text-secondary space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                KPI Identification & Tracking
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Business Metrics Analysis
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Data-Driven Reporting
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                Market Research Basics
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Problem-Solving Approach
              </li>
            </ul>
          </motion.div>

          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHover}
          >
            <div className="flex items-center mb-4">
              <FaTools className="h-8 w-8 text-gray-600 mr-3" />
              <h3 className="text-xl font-semibold">Tools & Workflow</h3>
            </div>
            <ul className="text-secondary space-y-2">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Git & GitHub Version Control
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Agile Methodology
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Data Documentation
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Team Collaboration Tools
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Technical Documentation
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        {...fadeIn}
        transition={{ delay: 0.4 }}
      >
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center"
          {...fadeInUp}
        >
          Education & Learning Journey
        </motion.h2>
        <motion.div 
          className="max-w-3xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md mb-6 border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHoverSmall}
          >
            <div className="flex items-start mb-4">
              <FaGraduationCap className="h-8 w-8 text-blue-600 mr-4 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-1">Master of Computer Application</h3>
                <p className="text-primary mb-2">University of Allahabad • 2024 - 2026 (Expected)</p>
                <p className="text-secondary">
                  Currently pursuing advanced studies with focus on Data Mining, Statistical Analysis, 
                  and Database Systems to build a strong theoretical foundation for data analytics.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 ml-12">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full text-sm">
                Data Mining
              </span>
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 rounded-full text-sm">
                Advanced Statistics
              </span>
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full text-sm">
                Database Systems
              </span>
              <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300 rounded-full text-sm">
                Machine Learning Basics
              </span>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md mb-6 border border-gray-100 dark:border-gray-800"
            variants={fadeInUp}
            {...cardHoverSmall}
          >
            <div className="flex items-start mb-4">
              <FaGraduationCap className="h-8 w-8 text-green-600 mr-4 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-1">Bachelor of Computer Application</h3>
                <p className="text-primary mb-2">University of Allahabad • 2021 - 2024</p>
                <p className="text-secondary">
                  Graduated with distinction (82%), building a solid foundation in programming, 
                  database management, and analytical thinking through rigorous coursework and projects.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 ml-12">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full text-sm">
                Database Management
              </span>
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 rounded-full text-sm">
                Data Structures
              </span>
              <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300 rounded-full text-sm">
                Probability & Statistics
              </span>
              <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full text-sm">
                Algorithms
              </span>
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full text-sm">
                Software Engineering
              </span>
            </div>
          </motion.div>

          
        </motion.div>
      </motion.section>
    </div>
  )
}