// A company with several roles is one entry; its `dates` span all of them.
export const experience = [
  {
    company: 'Los Alamos National Laboratory',
    place: 'Los Alamos, New Mexico',
    dates: 'Feb 2026 – Present',
    roles: [
      {
        title: 'R&D Data Management Engineer',
        dates: 'Feb 2026 – Present',
        points: [
          'Engineered Python REST services that connect scientific repositories, including Protein Data Bank and Zenodo, with internal middleware for search, metadata retrieval and raw-data access across 20K+ research records.',
          'Built automated metadata ingestion, validation and data-access pipelines with Python, Pydantic and SQLite, moving 12K+ records from manual workflows to API-driven processing.',
          'Developed conversion workflows that turn research file formats into PyTorch-compatible tensors while preserving data fidelity.',
          'Integrated Model Context Protocol (MCP) for AI-assisted metadata inspection, field identification and tensor compatibility checks before conversion.',
        ],
      },
    ],
  },
  {
    company: 'Rodgers Consulting',
    place: 'Germantown, Maryland',
    dates: 'Jun 2025 – Dec 2025',
    roles: [
      {
        title: 'Software Developer Intern, Data Analytics & Management',
        dates: 'Jun 2025 – Dec 2025',
        points: [
          'Worked with engineering, permitting, GIS and operations teams to find workflow gaps and turn them into technical specifications and internal applications.',
          'Designed and deployed a full-stack Permit Tracker with React, FastAPI and PostgreSQL, supporting permit operations across 5+ Maryland counties.',
          'Engineered Python ETL pipelines that bring Autodesk, county open-data, Socrata and proprietary APIs into PostgreSQL.',
          'Standardized 1K+ civil permit and project records using Python, Excel and Power Query.',
          'Dockerized backend applications and pipelines, with GitHub Actions, Azure authentication and Microsoft Graph.',
          'Built interactive GIS dashboards from Shapefile, AutoCAD and ArcGIS exports using Leaflet.js and Turf.js.',
          'Automated Excel reporting with KPI tracking and predictive delay alerts.',
        ],
      },
    ],
  },
  {
    company: 'Gantec Corporation',
    place: 'Schaumburg, Illinois',
    dates: 'Feb 2025 – May 2025',
    roles: [
      {
        title: 'AI Research Intern',
        dates: 'Feb 2025 – May 2025',
        points: [
          'Prototyped document processing and summarization with OpenAI APIs, Hugging Face Transformers and Ollama, converting unstructured PDF and TXT files into structured JSON.',
          'Compared RAG and prompt-engineering workflows across hosted and local LLMs for output quality, latency and prompt sensitivity.',
          'Reduced manual document-processing effort by 35% through AI-assisted automation.',
          'Designed semantic data models and optimized SQL queries, reducing processing latency by 40%.',
          'Presented model comparisons to guide internal AI/ML adoption and technology selection.',
        ],
      },
    ],
  },
  {
    company: 'Binghamton University',
    place: 'Binghamton, New York',
    dates: 'Aug 2024 – May 2025',
    roles: [
      {
        title: 'Research Assistant, LLM Systems Optimization',
        dates: 'Mar 2025 – Apr 2025',
        points: [
          "Benchmarked Liger Kernel's Triton-based GPU optimizations for LLM training, measuring about 20% higher multi-GPU throughput and 60% lower memory usage.",
          'Analyzed how GPU kernels including RMSNorm, RoPE, SwiGLU and CrossEntropy affect training efficiency and scalability.',
          'Tested compatibility and performance with PyTorch FSDP, FlashAttention and DeepSpeed.',
        ],
      },
      {
        title: 'Graduate Teaching Assistant',
        dates: 'Aug 2024 – May 2025',
        points: [
          'Led sessions on Python programming, data analytics, file handling and data visualization for 250+ students.',
          'Mentored students in NumPy, Pandas and Matplotlib using business, financial and academic datasets.',
          'Graded coursework, debugged assignments and prepared teaching material.',
        ],
      },
    ],
  },
  {
    company: 'Particle Black',
    place: 'Chennai, India',
    dates: 'Mar 2023 – Aug 2023',
    roles: [
      {
        title: 'Machine Learning Intern',
        dates: 'Mar 2023 – Aug 2023',
        points: [
          'Ran exploratory analysis and hypothesis testing on large-scale IoT sensor data to identify predictive animal-health indicators.',
          'Developed regression, SVM and K-Means models, reaching 0.91 AUC and 92% classification accuracy.',
          'Validated model robustness with cross-validation and performance diagnostics.',
        ],
      },
    ],
  },
  {
    company: 'Sastra University',
    place: 'Thanjavur, India',
    dates: 'Sep 2022 – Mar 2023',
    roles: [
      {
        title: 'Research Assistant, ML-Based Phishing Detection',
        dates: 'Sep 2022 – Mar 2023',
        points: [
          'Reviewed 10+ academic studies on phishing detection, covering classification models, feature extraction and detection strategies.',
          'Compared published results across Random Forest, SVM and other classifiers.',
          'Developed a taxonomy of detection methods and proposed ensemble and deep learning approaches for the gaps.',
        ],
      },
    ],
  },
];
