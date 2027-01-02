// Updated by the portfolio editor. Keep the data in JSON format.
window.portfolio = {
  "appearance": {
    "theme": "light",
    "headingFont": "jakarta",
    "bodyFont": "jakarta",
    "light": {
      "accent": "#2261f6",
      "background": "#ffffff",
      "text": "#101c34"
    },
    "dark": {
      "accent": "#62d9e9",
      "background": "#0c1424",
      "text": "#f1f5ff"
    },
    "template": "classic",
    "palettes": {
      "console": {
        "light": {
          "accent": "#0d7663",
          "background": "#f5fcf9",
          "text": "#102f29"
        },
        "dark": {
          "accent": "#6adcf5",
          "background": "#0b1b1c",
          "text": "#def9ef"
        }
      }
    }
  },
  "sections": [
    {
      "id": "home",
      "visible": true
    },
    {
      "id": "skills",
      "visible": true
    },
    {
      "id": "projects",
      "visible": true
    },
    {
      "id": "experience",
      "visible": true
    },
    {
      "id": "education",
      "visible": true
    },
    {
      "id": "certifications",
      "visible": true
    },
    {
      "id": "contact",
      "visible": true
    }
  ],
  "name": "Sahil Kumar Tiwari",
  "role": "Data Analyst",
  "intro": "I’m a Data Analyst and BCA student specializing in AI and data analytics at LNCT University. I use Python, SQL and Power BI to study customer behaviour.",
  "status": "Open to opportunities",
  "location": "Bhopal, India",
  "portrait": "assets/sahil-profile-transparent.png",
  "widgets": "auto",
  "resume": "assets/resume-533d1fc4-bbcb-46a7-91a8-4941a667f648.pdf",
  "email": "sahilkt345@gmail.com",
  "phone": "",
  "linkedin": "https://www.linkedin.com/in/sahil-tiwari-71760135a/",
  "github": "https://github.com/skiler-99",
  "otherSocial": "https://www.youtube.com/@SkilerWorlds",
  "portraitCrop": {
    "zoom": 1,
    "x": 49,
    "y": 29
  },
  "skills": [
    {
      "name": "SQL",
      "details": "I use MySQL to join orders with reviews, compare sellers and check that order totals agree across reports."
    },
    {
      "name": "Python",
      "details": "I use Python and NumPy for data validation and statistics, scikit-learn for machine learning and Pygame for small games."
    },
    {
      "name": "Java",
      "details": "I use java for writing functionalities and data structures"
    },
    {
      "name": "Excel",
      "details": "I use pivot tables, charts and slicers to build interactive reports. I won first place in dashboard preparation and presentation at Data Vista 2026."
    },
    {
      "name": "Power BI",
      "details": "I built five report pages for the Olist marketplace using Power Query and 50 DAX measures."
    },
    {
      "name": "Pandas",
      "details": "I use Pandas to clean Steam Store data, handle missing values and prepare tables for analysis in Jupyter notebooks."
    },
    {
      "name": "Streamlit",
      "details": "I built a seven-page app for exploring Olist orders, filtering records and downloading the results as CSV files."
    },
    {
      "name": "Matplotlib",
      "details": "For plot and chats in python analysis workflow"
    }
  ],
  "projects": [
    {
      "title": "Olist E-Commerce Analytics",
      "tools": "SQL, Python, Power BI, Streamlit",
      "summary": "I analyzed 99,441 orders from Olist’s Brazilian marketplace to see how delivery delays related to customer ratings.",
      "method": "I used Python and MySQL to match reviews to delivery dates, then compared ratings for 95,824 orders with valid dates and reviews. I built five Power BI report pages and a seven-page Streamlit app to explore sales, sellers and delivery performance.",
      "result": "Late deliveries made up 6.66% of those orders but accounted for 32.46% of one- and two-star reviews. Customers rated late orders 2.27 out of 5 on average, compared with 4.29 for on-time orders.",
      "current": false,
      "cover": "Sales",
      "image": "assets/olist-logistics.png",
      "link": "https://github.com/skiler-99/Ecommerce-Data-Analytics",
      "screenshots": [
        "assets/olist-overview.png"
      ]
    },
    {
      "title": "InsightPilot AI – Business Intelligence & Decision Support Platform",
      "tools": "Python, SQL, Pandas, NumPy, DuckDB, Streamlit, Plotly, PyArrow, ReportLab, Pytest",
      "summary": "I developed an interactive business intelligence platform that helps users explore datasets, validate business metrics, identify trends, forecast revenue and generate analytical reports through a single interface.",
      "method": "I integrated Python and DuckDB to process CSV, Excel and Parquet datasets. I built interactive dashboards, automated data quality checks, natural language queries, revenue forecasting and what-if scenario analysis. I also implemented traceable SQL calculations and downloadable PDF and JSON reports.",
      "result": "Using a synthetic sales dataset, I identified duplicate transactions that changed reported revenue growth from 35.56% to 44.24% after deduplication. I validated the platform through 232 automated tests and 47 offline checks. Future improvements include live AI integrations and validation with real-world business datasets.",
      "current": true,
      "cover": "Sales",
      "image": "assets/image-f817105b-69fa-49df-be84-9f386dd0a8c3.png",
      "link": "https://github.com/skiler-99/InsightPilot-AI",
      "autoRelease": true,
      "screenshots": [
        "assets/image-a3ad7409-dea9-4cab-985d-6dc85ea56dbb.png"
      ]
    },
    {
      "title": "Portfolio Studio",
      "tools": "JavaScript, Node.js, C#, WebView2, HTML, CSS, Git",
      "summary": "Build a portfolio in a Windows app or your browser. Preview it on desktop and mobile, then publish to GitHub Pages or export a static site.",
      "method": "I built a visual editor for arranging sections, cropping photos and publishing to GitHub Pages. Each featured project can follow its latest GitHub release and offer separate Windows and ZIP downloads.",
      "result": "",
      "current": false,
      "cover": "Sales",
      "image": "assets/portfolio-studio-cover.png",
      "link": "https://github.com/skiler-99/Portfolio-Studio",
      "autoRelease": true,
      "releaseSnapshot": "{\"repo\":\"skiler-99/portfolio-studio\",\"tag\":\"v1.2.1\",\"file\":null,\"exe\":\"Portfolio-Studio-v1.2.1-Windows-x64.exe\",\"zipBytes\":0,\"exeBytes\":38296576}",
      "screenshots": [
        "assets/portfolio-studio-desktop.png",
        "assets/portfolio-studio-github.png"
      ]
    },
    {
      "title": "Python Arcade Classics",
      "tools": "Python, Pygame, java",
      "summary": "I built arcade games in Python to experiment with movement, collisions and scoring.",
      "method": "I used Pygame to process keyboard input, update positions and check collisions on each frame. I added score tracking and adjusted the difficulty as the player progressed.",
      "result": "",
      "current": false,
      "cover": "Delivery",
      "image": "assets/python-arcade.svg",
      "link": "https://github.com/skiler-99/Legacy-Projects"
    }
  ],
  "experience": [
    {
      "title": "Generative AI Intern",
      "organization": "Samatrix Consulting Pvt. Ltd.",
      "dates": "Aug – Sep 2026",
      "description": "I built a question-answering tool that searches PDF and Word documents for relevant passages and uses them to answer FAQs and user queries."
    }
  ],
  "education": [
    {
      "title": "Bachelor of Computer Applications",
      "organization": "LNCT University, Bhopal",
      "dates": "2024 – Present",
      "description": "I specialize in AI and data analytics. My coursework covers database management, statistics, machine learning and data analysis."
    },
    {
      "title": "Advanced Diploma",
      "organization": "Computer Applications",
      "dates": "Completed",
      "description": "Studied the foundations of information technology and software development."
    }
  ],
  "certifications": [
    {
      "link": "assets/link-1d0d1192-a307-4eb9-8e6f-1e6b0e715275.pdf",
      "title": "Data Visualisation: Empowering Business with Effective Insights",
      "issuer": "Forage",
      "date": "9 Apr 2026",
      "description": "Learnt how to find insights by visualizing the data effectively."
    },
    {
      "link": "assets/link-ca03089b-baf3-4dc4-a10c-a9d8c78b83e8.pdf",
      "title": "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      "issuer": "Oracle",
      "date": "January 2026",
      "description": "The OCI AI Foundations certification introduces beginners to AI, machine learning, deep learning, and generative AI using Oracle Cloud services."
    },
    {
      "link": "https://verify.netcredential.com/roy8FE2Sp5",
      "badge": "assets/image-2671a9cd-9a73-4cc1-8d17-fa13dc4df2f7.png",
      "title": "Generative AI Internship",
      "issuer": "Samatrix Consulting Pvt. Ltd.",
      "date": "5 Oct 2026",
      "description": "Internship certificate for my work on document search and question answering."
    },
    {
      "link": "https://www.credly.com/badges/b7e73b77-e2fc-4650-a383-e77079358625/public_url",
      "badge": "assets/image-23c21761-595d-4df5-b5ba-36951717276c.png",
      "title": "Find Insights with AI",
      "issuer": "Cisco",
      "date": "16 Jun 2026",
      "description": "Applied thematic analysis to customer reviews to identify recurring feedback."
    },
    {
      "link": "https://verify.netcredential.com/roy87vKyIC",
      "badge": "assets/image-05a4dee6-40f8-45ca-be6c-7ddbecced822.png",
      "title": "Data Analysis using Python",
      "issuer": "Samatrix Consulting Pvt. Ltd.",
      "date": "31 Dec 2025",
      "description": "Completed training in preparing and analyzing datasets with Python."
    },
    {
      "link": "https://verify.netcredential.com/roy8y9l4wQ",
      "badge": "assets/image-b9cf6fee-04ca-4cb8-9b18-78faa8d26d8e.png",
      "title": "Foundation to AI Data Analytics",
      "issuer": "Samatrix Consulting Pvt. Ltd.",
      "date": "31 Dec 2025",
      "description": "Completed foundational training in artificial intelligence and data analytics."
    },
    {
      "link": "https://www.credly.com/badges/9960a210-891d-4986-bc00-4f141f4116a6/public_url",
      "badge": "assets/image-4ab56b13-0f25-4b1f-86ed-5368057b39bf.png",
      "title": "Introduction to Modern AI",
      "issuer": "Cisco",
      "date": "16 Jun 2026",
      "description": "Studied the foundations of modern AI and its practical applications."
    }
  ]
};
