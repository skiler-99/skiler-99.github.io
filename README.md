# Sahil Kumar Tiwari · Data Analyst

[**View my portfolio**](https://skiler-99.github.io/) · [Résumé (PDF)](assets/Sahil-Resume-2.pdf) · [LinkedIn](https://www.linkedin.com/in/sahil-tiwari-71760135a/) · [Email](mailto:sahilkt345@gmail.com)

I’m a BCA student at LNCT University in Bhopal, specialising in AI and data analytics. I use Python and SQL to investigate customer behaviour, then build dashboards in Power BI and Streamlit so others can explore the results.

In the [projects section](https://skiler-99.github.io/#projects), filter by tool or open a project to see the question, approach and findings. You can also [explore my skills](https://skiler-99.github.io/#skills) to see where I’ve used each tool.

## How do customer ratings differ when orders arrive late?

For my [Olist E-Commerce Analytics project](https://github.com/skiler-99/Ecommerce-Data-Analytics), I matched delivery dates with customer reviews from a Brazilian marketplace. Of 99,441 orders, 95,824 had both a review and the dates needed to assess delivery performance.

**Late deliveries made up 6.66% of those orders but accounted for 32.46% of one- and two-star reviews.** Customers gave late orders an average of 2.27 stars out of 5, compared with 4.29 for on-time orders.

[![Olist Power BI report showing monthly on-time delivery rates, review scores and customer sentiment for late and on-time orders](assets/olist-logistics.png)](assets/olist-logistics.png)

[Explore the analysis and code](https://github.com/skiler-99/Ecommerce-Data-Analytics) · [View the Streamlit sales dashboard](assets/olist-overview.png)

## Portfolio Studio

[View the project](https://skiler-99.github.io/#project/portfolio-studio) · [GitHub](https://github.com/skiler-99/Portfolio-Studio) · [Latest downloads](https://github.com/skiler-99/Portfolio-Studio/releases/latest) · [User manual](https://github.com/skiler-99/Portfolio-Studio/blob/main/docs/USER-MANUAL.md)

I built a visual portfolio editor with JavaScript, Node.js, C# and WebView2. The Windows EXE opens in its own window. The browser ZIP runs on Windows, macOS and Linux. Both editions let you preview your portfolio, publish to GitHub Pages or export a static website.

[![Portfolio Studio desktop app and browser editor](assets/portfolio-studio-cover.png)](https://github.com/skiler-99/Portfolio-Studio/releases/latest)

Open **Portfolio Studio** under Featured Projects to see the current stable version, release notes, file sizes and separate EXE and ZIP downloads. The buttons follow future stable releases automatically. If Windows displays **Windows protected your PC**, [check the download](https://github.com/skiler-99/Portfolio-Studio/blob/main/docs/USER-MANUAL.md#windows-protected-your-pc) before opening it.

## Other projects

| Project | Focus | Tools |
| --- | --- | --- |
| Steam Store Analysis · In progress | I’m building a repeatable process to clean Steam Store data from Kaggle, handle missing values and compare groups of games. | Python, Pandas, SQL |
| [Python Arcade Classics](https://github.com/skiler-99/Legacy-Projects) | I built arcade games to experiment with collision detection, score tracking and changes in difficulty. | Python, Pygame |

## Run the website locally

The portfolio uses HTML, CSS and JavaScript. Clone the repository and open [`index.html`](index.html) in a browser with JavaScript enabled. There are no dependencies to install or build commands to run.

```sh
git clone https://github.com/skiler-99/skiler-99.github.io.git
cd skiler-99.github.io
```

## How the site is maintained

- [`portfolio.js`](portfolio.js) holds my profile, projects, skills, experience, education, certifications and display settings.
- [`site.js`](site.js) renders the portfolio, project filters and detail views. [`styles.css`](styles.css) handles the responsive layout.
- [`releases.js`](releases.js) selects the latest stable GitHub downloads and caches verified release metadata.
- [`assets/`](assets/) contains my résumé, profile photo, dashboard screenshots, illustrations and font files.

I use a separate local editor to preview changes on desktop and mobile. After I review the changed files, the editor pushes them to `main`, and GitHub Pages publishes the site.
