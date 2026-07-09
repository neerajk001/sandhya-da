import type { Project, Skill, Experience, Education, Certificate } from "./types";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  {
    platform: "LinkedIn",
    href: "https://linkedin.com/in/sandhya-pal",
    label: "Connect on LinkedIn",
  },
  {
    platform: "GitHub",
    href: "https://github.com/sandhya-pal",
    label: "View GitHub profile",
  },
  {
    platform: "Email",
    href: "mailto:sandhyapal@email.com",
    label: "Send an email",
  },
];

export const projects: Project[] = [
  {
    id: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    subtitle: "Predictive Analytics for Telecom",
    description:
      "Analyzed customer behavior patterns to predict churn risk and identify key retention drivers for a telecom company, resulting in actionable strategies to reduce attrition.",
    problem:
      "The telecom company was experiencing a 25% annual churn rate with no clear understanding of the underlying causes. Customer acquisition costs were significantly higher than retention costs, making churn reduction a critical business priority.",
    businessObjective:
      "Identify the key factors driving customer churn and build a predictive model to flag at-risk customers before they leave, enabling proactive retention interventions.",
    dataset:
      "Telco Customer Churn dataset from Kaggle containing 7,043 customer records with 21 features including demographics, account information, and subscribed services.",
    tools: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter Notebook"],
    cleaningProcess:
      "Handled missing values in TotalCharges by imputing with median values. Converted categorical variables to numerical using one-hot encoding. Identified and treated outliers in tenure and monthly charges. Normalized numerical features for model compatibility.",
    eda:
      "Explored relationships between churn and contract types, tenure, monthly charges, and service subscriptions. Created correlation matrices, distribution plots, and categorical comparisons. Discovered that month-to-month contract customers churn at 3x the rate of annual contract holders.",
    visualizations: [
      "Churn distribution by contract type",
      "Correlation heatmap of all features",
      "Monthly charges vs Tenure scatter with churn overlay",
      "Feature importance chart from Random Forest model",
      "ROC curve for model evaluation",
    ],
    keyInsights: [
      "Month-to-month contract customers are 3x more likely to churn than annual contract holders",
      "Customers without online security and tech support services churn at significantly higher rates",
      "New customers (tenure &lt; 12 months) show the highest churn probability",
      "Electronic check payment method associated with 45% higher churn rate",
      "Fiber optic internet users without additional services are at elevated risk",
    ],
    businessImpact:
      "The predictive model achieved 82% accuracy in identifying at-risk customers. Recommendations led to a projected 15% reduction in churn rate, saving an estimated $2.1M annually in retained revenue.",
    recommendations: [
      "Implement targeted retention offers for month-to-month contract customers",
      "Bundle online security and tech support with fiber optic internet plans",
      "Create a 30-60-90 day onboarding program for new customers",
      "Offer incentives for switching from electronic check to automatic payment methods",
      "Deploy the churn prediction model in production for real-time risk scoring",
    ],
    conclusion:
      "Customer churn is primarily driven by contract flexibility, service completeness, and tenure. The machine learning model provides a reliable early warning system that, combined with targeted retention strategies, can significantly reduce churn and improve customer lifetime value.",
    githubUrl: "https://github.com/sandhya-pal/customer-churn-analysis",
    thumbnail: "",
    color: "#2563eb",
  },
  {
    id: "sales-performance-dashboard",
    title: "Sales Performance Dashboard",
    subtitle: "Power BI Business Intelligence",
    description:
      "Designed and built an interactive Power BI dashboard tracking regional sales performance, product trends, and KPI monitoring for a retail chain across 50+ stores.",
    problem:
      "Regional managers lacked visibility into real-time sales performance across stores. Monthly reports were delayed by 2-3 weeks, preventing timely decision-making and resulting in missed revenue opportunities.",
    businessObjective:
      "Create a real-time, interactive dashboard consolidating sales data from all stores to enable data-driven decision-making for regional managers and the executive team.",
    dataset:
      "Synthesized retail sales data covering 2 years of transactions across 50+ stores, 15 product categories, and 5 regions, with ~500K transaction records.",
    tools: ["Power BI", "SQL", "DAX", "Excel", "Power Query"],
    cleaningProcess:
      "Consolidated data from multiple store CSV exports into a unified SQL database. Standardized product category names, handled missing transaction records through cross-referencing, and created calculated columns for fiscal periods and regional groupings.",
    eda:
      "Analyzed seasonal trends, identified top-performing product categories by region, computed year-over-year growth metrics, and mapped regional performance variations. Discovered Q4 accounts for 35% of annual revenue with significant regional variance.",
    visualizations: [
      "Interactive regional sales heat map",
      "Monthly revenue trend with YoY comparison",
      "Top 10 products by revenue and margin",
      "Store performance ranking with drill-through",
      "KPI scorecard with dynamic targets",
    ],
    keyInsights: [
      "Q4 sales are 35% higher than quarterly average driven by holiday demand",
      "Two regions consistently underperform by 12-18% against company targets",
      "Electronics category shows highest margin but lowest repeat purchase rate",
      "Stores with dedicated product specialists outperform generalist stores by 23%",
      "Inventory turnover ratio directly correlates with store profitability (r=0.78)",
    ],
    businessImpact:
      "The dashboard reduced reporting time from 3 weeks to real-time. Regional managers identified and addressed underperforming stores within days instead of months. Projected $3.4M annual revenue increase from improved inventory allocation decisions.",
    recommendations: [
      "Allocate 20% more inventory to high-performing regions during Q4",
      "Deploy product specialists to underperforming stores for 90-day trial",
      "Implement automated reorder triggers based on inventory turnover thresholds",
      "Standardize category naming conventions across all store systems",
      "Integrate customer feedback scores into the dashboard for holistic performance view",
    ],
    conclusion:
      "The sales performance dashboard transformed how the retail chain monitors and optimizes performance. Real-time visibility into KPIs, combined with drill-down capabilities, empowered managers to make faster, data-informed decisions that directly impact the bottom line.",
    githubUrl: "https://github.com/sandhya-pal/sales-dashboard",
    liveUrl: "https://example.com/sales-dashboard",
    thumbnail: "",
    color: "#059669",
  },
  {
    id: "hr-attrition-analysis",
    title: "HR Attrition Analysis",
    subtitle: "People Analytics & Workforce Insights",
    description:
      "Conducted deep-dive analysis into employee attrition patterns to uncover the root causes of turnover and provide data-backed retention strategies for an HR team.",
    problem:
      "The organization faced a 18% annual attrition rate, significantly above industry average. Exit interviews provided anecdotal insights but no systematic understanding of patterns across departments, tenure levels, and demographics.",
    businessObjective:
      "Identify systematic patterns in employee attrition to enable targeted retention interventions, reduce hiring costs, and improve workforce stability.",
    dataset:
      "IBM HR Analytics Employee Attrition dataset with 1,470 employee records, 35 features covering demographics, job role, compensation, satisfaction, and performance metrics.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "Jupyter Notebook"],
    cleaningProcess:
      "Removed duplicate employee IDs, standardized categorical values for department and job role, created derived features (commute distance categories, tenure brackets, age groups). Verified data integrity by cross-referencing satisfaction scores with performance ratings.",
    eda:
      "Conducted univariate analysis of attrition distribution, bivariate analysis of each feature against attrition, and multivariate analysis identifying interaction effects. Created stratified analyses by department, role, and tenure.",
    visualizations: [
      "Attrition heatmap by department and job role",
      "Monthly income vs years at company scatter with attrition",
      "Overtime impact on attrition bar chart",
      "Correlation matrix of all numerical features",
      "Decision tree visualization for attrition drivers",
    ],
    keyInsights: [
      "Employees working overtime are 2.5x more likely to leave",
      "Low job satisfaction combined with low salary adjustment drives 60% of attrition",
      "Sales representatives and laboratory technicians show highest turnover",
      "Commute distance over 20km correlates strongly with attrition (r=0.42)",
      "Employees with 1-3 years tenure are in the highest risk window",
    ],
    businessImpact:
      "Retention interventions targeting the identified risk factors projected to reduce attrition by 30%, saving approximately ₹1.2 Cr in annual recruitment and training costs.",
    recommendations: [
      "Cap overtime hours and implement mandatory time-off for high-overtime roles",
      "Review compensation for sales representatives and lab technicians against market",
      "Launch a 1-3 year tenure engagement program with mentorship and growth tracks",
      "Consider remote work options for employees with long commute distances",
      "Implement quarterly satisfaction pulse surveys with automated alerts for low scores",
    ],
    conclusion:
      "Employee attrition follows predictable patterns driven by workload, compensation satisfaction, and career stage. Systematic monitoring of these factors enables proactive retention, reducing both costs and organizational disruption.",
    githubUrl: "https://github.com/sandhya-pal/hr-attrition-analysis",
    thumbnail: "",
    color: "#7c3aed",
  },
];

export const skills: Skill[] = [
  { name: "SQL", category: "languages", icon: "database" },
  { name: "Python", category: "languages", icon: "code" },
  { name: "R", category: "languages", icon: "chart" },
  { name: "Power BI", category: "tools", icon: "bar-chart" },
  { name: "Tableau", category: "tools", icon: "pie-chart" },
  { name: "Excel", category: "tools", icon: "grid" },
  { name: "Pandas", category: "tools", icon: "table" },
  { name: "NumPy", category: "tools", icon: "cpu" },
  { name: "Matplotlib", category: "tools", icon: "trending-up" },
  { name: "Seaborn", category: "tools", icon: "activity" },
  { name: "Jupyter", category: "tools", icon: "book-open" },
  { name: "Statistics", category: "concepts", icon: "sigma" },
  { name: "Data Cleaning", category: "concepts", icon: "sparkles" },
  { name: "Data Visualization", category: "concepts", icon: "eye" },
  { name: "EDA", category: "concepts", icon: "search" },
  { name: "Machine Learning", category: "concepts", icon: "brain" },
];

export const experiences: Experience[] = [
  {
    role: "Data Analyst Intern",
    company: "Unified Mentor",
    period: "Jan 2025 — Mar 2025",
    location: "Remote",
    description:
      "Worked on real-world data analysis projects as part of a structured internship program, gaining hands-on experience with business datasets and analytical tools.",
    achievements: [
      "Analyzed customer churn patterns using Python and delivered actionable insights to the mentoring team",
      "Built interactive dashboards in Power BI for sales and HR analytics use cases",
      "Performed data cleaning and exploratory analysis on datasets with 10,000+ records",
      "Presented findings through structured reports with visualizations and business recommendations",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Cognifyz Technologies",
    period: "Aug 2024 — Oct 2024",
    location: "Remote",
    description:
      "Completed an intensive internship focused on building analytical skills across multiple domains including finance, marketing, and operations data.",
    achievements: [
      "Conducted exploratory data analysis on financial datasets to identify spending trends",
      "Created automated Excel reports with pivot tables and macros for recurring analysis tasks",
      "Developed Python scripts for data extraction and transformation from CSV and JSON sources",
      "Collaborated on a team project analyzing restaurant rating data to identify customer preference patterns",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science in Information Technology",
    institution: "Mumbai University",
    year: "2021 — 2024",
    details: [
      "Relevant Coursework: Database Management Systems, Data Structures & Algorithms, Statistics & Probability, Machine Learning Fundamentals, Software Engineering",
      "Focused academic projects on data analysis, database design, and statistical modeling",
      "Active participant in technical workshops and data science community events",
    ],
  },
];

export const certificates: Certificate[] = [
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google / Coursera",
    date: "2024",
    credentialUrl: "https://coursera.org/verify/professional-cert/sandhya-data-analytics",
  },
  {
    title: "SQL for Data Science",
    issuer: "Coursera",
    date: "2024",
    credentialUrl: "https://coursera.org/verify/sql-data-science",
  },
  {
    title: "Power BI Essentials",
    issuer: "Microsoft Learn",
    date: "2024",
    credentialUrl: "https://learn.microsoft.com/en-us/training/powerbi",
  },
  {
    title: "Python for Data Analysis",
    issuer: "Kaggle",
    date: "2024",
    credentialUrl: "https://kaggle.com/learn/python",
  },
  {
    title: "Data Visualization with Tableau",
    issuer: "Coursera",
    date: "2024",
    credentialUrl: "https://coursera.org/verify/tableau-visualization",
  },
  {
    title: "Excel Skills for Business",
    issuer: "Coursera",
    date: "2024",
    credentialUrl: "https://coursera.org/verify/excel-business",
  },
];
