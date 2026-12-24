(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const n of e)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function o(e){const n={};return e.integrity&&(n.integrity=e.integrity),e.referrerPolicy&&(n.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?n.credentials="include":e.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(e){if(e.ep)return;e.ep=!0;const n=o(e);fetch(e.href,n)}})();const s=`# ABOUT

5+ years of experience in designing and developing applications for real estate, architecture, urban planning, engineering and construction. Proficient in software development, design patterns, problem solving and computational design. As a passionate advocate for technological innovation in AEC, I am seeking to leverage my skills to drive digital transformation and enhance the efficiency of processes and solutions.
`,d=`### SOFT SKILLS

- Effective Communicator
- Problem-Solver
- Detail-Oriented
- Independent Thinker
- Collaborative
`,c=`### TECHNICAL SKILLS

- Data Structures & Algorithms
- Design Patterns
- Object-Oriented Programming
- Test-Driven Development
- Domain-Driven Design
`,l=`**LANGUAGES & FRAMEWORKS**  
TypeScript • JavaScript • C# • Python • C++ • R • React • Vue.js

**DATA & CLOUD SERVICES**  
SQL • SQLite • PostgreSQL • Supabase • MongoDB • AWS (EC2, ELB, S3, Lambda) • Heroku • PostGIS • ArcGIS
`,u=`# NICHOLAS MARTINO

## EXPERIENCE

### SENIOR SOFTWARE DEVELOPER

[**Autodesk**](https://autodesk.com/)
_Mar 2026 – Current_

- Led the migration of the communication layer and split the workflow and agent modules for the Autodesk Assistant workflow system.
- Built core workflow-builder capabilities: internal MCP-backed node execution, geometry and typed input nodes, undo/redo and edit menu commands, linked file and folder inputs, runtime input elicitation from chat, and built-in sample workflows.
- Delivered workflow output and run features: geometry outputs surfaced as model artifacts with a unified 3D viewer, persisted run status in chat, run caching and cache invalidation, a sandboxed script runner for agent nodes, and an artifact gallery with tabs and naming.
- Led the workflow editor redesign (resizable nodes, top bar, chat UI, node properties and logs panels, create-workflow page, in-canvas rename, right-click menu) working from design specs.
- Improved editor performance: fixed canvas panning lag and an out-of-memory crash on large run histories, and moved node files from browser localStorage to disk.
- Built agent features (attach sources to user-defined agents, instruction improvement in the agent editor) and hardened MCP and security: acknowledgment gate before user-added MCP servers start, token scoping for bring-your-own MCP servers, reconnection of dropped remote servers, capped tool results, contained linked-file paths, and support for stdio MCP apps.
- Owned and scoped epics for third-party MCP trust and security and for MCPs and connectors.
- Worked on RAG and ingestion: feature-flagged provider migration, cloud RAG migration exploration, opt-in embedding models, image downscaling for vision indexing, CAD source handling, and surfacing ingestion failures.
- Led CAD integration for Autodesk Assistant: drawing text search over an internal MCP server (technical design, contract tests, and PRs for indexing drawing text and CAD uploads), spikes on CAD compare and batch-plot tools, and authored user journeys, setup guides, and the technical design doc.
- Ran spikes on cloud file access from workflow agent nodes, design tool integrations, workflow performance bottlenecks, graph-based retrieval for local search, and dynamic UI for workflows.
- Contributed to Autodesk University 2026, including customer-facing conversations and test scenarios for the Testing Clinic, and to quality and tooling: E2E and unit coverage, flaky-test fixes, localization of tool descriptions, Windows setup guide in the README, internal developer tooling, and ownership updates.
- Reviewed code and gave design feedback on Confluence PRDs and roadmaps (400+ PRs reviewed).

### SOFTWARE DEVELOPER

[**StructureCraft**](https://structurecraft.com/)
_Jul 2023 – Mar 2026_

- Helped design, develop, and refactor [Branch3D](https://www.branch3d.com/), a computational modeling application for structural systems using C#, React, and TypeScript.
- Resolved bugs and added new features for cross-platform structural design, analysis and fabrication softwares.
- Authored and reviewed software design documents for major features and performed several code reviews.
- Provided user support, troubleshooting and refining the app from user feedback.
- Authored unit, integration, and behavior-driven tests to enhance system quality and robustness.
- Built interactive 3D visualization for building and structural models using Three.js and WebGL.
- Built structural design generation systems following building design codes.
- Designed and implemented 3D and parametric modelling interactions in the web.
- Architected multi-option data visualizations, dashboards and exports for building statistics and carbon metrics.
- Developed and maintained 2D fabrication drawing systems.
- Created and enhanced Grasshopper components for CAD integration.
- Collaborated on language systems to perform queries 3D models for fabrications.

### SOFTWARE DEVELOPER

[**Intelligent City**](https://intelligent-city.com/)
_Apr 2022 – Jun 2023_

- Built tools for generating building and site models for real estate feasibility studies, urban digital twins, architectural design, manufacturing and fabrication using C#, Python, and JavaScript. Automated hours of manual work.
- Implemented domain-driven design to define bounded contexts and optimize software architecture.
- Led QA/QC framework implementation using test-driven development.
- Developed and deployed a Vue.js web app with WebSocket server for real-time construction data visualization.
- Created a technical documentation pipeline using DocFX and GitHub Actions.
- Refactored legacy codebase: removed 200k+ lines of dead code, improved modularity and test coverage.
- Integrated third-party APIs and automated Jira issue creation from commits.
- Automated data extraction tasks including database backups and Lidar/GIS data scraping with Python.

### SOFTWARE DEVELOPER

[**Krahn Group of Companies**](https://krahn.com/) | Freelancer
_Dec 2021 – Mar 2023_

- Initiated the development of [Reveloper](https://reveloper-vue-fb751424a916.herokuapp.com/#/login) a web platform to assess real estate feasibility across Metro Vancouver using Django and Vue.js.
- Built geospatial REST APIs with Django REST Framework and MongoDB.
- Deployed serverless authentication using Node.js and AWS Lambda.
- Designed and implemented frontend interfaces with Vue.js and Vuex.
- Automated site selection workflows, reducing manual feasibility research time.
- Collaborated with clients on UI/UX design decisions.

### GIS ANALYST & DEVELOPER

**University of British Columbia** | [elementslab](https://elementslab.ca/)
_Sep 2019 – Mar 2022_

- Applied data science and AI methods to analyze spatial problems using Python, Mapbox, ArcGIS and QGIS.
- Built Random Forest predictive models to forecast urban mobility, rent prices, and land value data using Scikit-learn.
- Developed a Generative Adversarial Networks deep learning model with TensorFlow to generate building footprints from parcel data.
- Implemented Gaussian Mixture clustering models for urban neighborhood classification.
- Created Plotly dashboards deployed on AWS to visualize spatial analysis results.
- Scraped and processed 400,000+ datapoints from Craigslist for urban research.
- Contributed to urban planning decisions with the Cities of Vancouver, Prince George, and Victoria.

### GIS DEVELOPER

**ESRI Canada** | [Mitacs Accelerate Scholarship](https://www.mitacs.ca/our-programs/accelerate-fellowship-students-postdocs/)
_Nov 2021 – May 2022_

- Designed dashboard applications for comparing urban scenarios using Python, ESRI ArcGIS and ArcGIS Online.
- Cleaned and processed data for urban planning and design energy and mobility scenarios.
- Enabled municipalities to assess effects of urban policy scenarios through interactive visualizations.

### GIS ANALYST

**Federal University of Rio Grande do Norte** | [MUsA](https://www.researchgate.net/lab/Morfologia-e-Usos-da-Arquitetura-MUsA-Edja-Trigueiro)
_Jan 2014 – Dec 2015_

- Designed and developed a website with data about more than 4000 heritage buildings from 21 cities at northeastern countryside of Brazil.
`,p=`## EDUCATION

### Ph.D. Candidate

**University of British Columbia**
_2019 – 2025 (unfinished)_

### M.Sc. Architecture & Urban Design

**F. University of Rio Grande do Norte**
_2017 – 2019 (A+)_

### B. Architecture & Urban Design

**F. University of Rio Grande do Norte**
_2011 – 2016 (8.9/10)_

## CERTIFICATIONS

### [The Last Algorithms Course You'll Need](https://static.frontendmasters.com/ud/c/870474e987/aPVwjxMZsP/algorithms.pdf)

**Frontend Masters**
_November 2025_

### [AI-Powered Software and System Design](https://www.coursera.org/account/accomplishments/verify/FWIFJOCJCVOE)

**DeepLearning.AI**
_October 2025_

### [Three.js Journey Completion](https://threejs-journey.com/certificate/view/43345)

**Three.js Journey**
_December 2024_

### [Applying Functional Principles in C#](https://www.dropbox.com/scl/fi/brq09i5o0jhg16j4l7nwk/pluralsight_certificate.pdf?rlkey=xqgir5bzd87xy0ixf3q0fwxj1&st=apuiykoa&dl=0)

**Pluralsight**
_October 2024_

### [Imagery, Automation, and Applications](https://coursera.org/share/f566e9567bcf63f62237203c652d2a58)

**University of California, Davis**
_June 2017_

### [GIS Data Formats, Design and Quality](https://coursera.org/share/b5cca3119603fb84891da9e37bb42ba9)

**University of California, Davis**
_April 2017_

### [Geospatial and Environmental Analysis](https://coursera.org/share/af0baef6c490d197c776e0bb83e122db)

**University of California, Davis**
_May 2017_
`;export{s as A,p as E,d as S,c as T,l as a,u as b};
