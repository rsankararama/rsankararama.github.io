const gh = 'https://github.com/rsankararama';

type Featured = {
  title: string;
  summary: string;
  points: string[];
  tech: string[];
  link?: string;
  // bars: one bar per metric. dots: `filled` of `total` marked.
  chart:
    | { kind: 'bars'; caption: string; bars: { label: string; value: number }[] }
    | { kind: 'dots'; caption: string; headline: string; filled: number; total: number };
};

export const featured: Featured[] = [
  {
    title: 'RegDocs QA',
    summary: 'An agentic RAG assistant that answers policy questions with verified citations, and refuses when the documents hold no answer.',
    points: [
      'Corrective retrieval, LLM relevance grading and generate-or-refuse branching',
      'Repeatable evaluation of retrieval, faithfulness, citations and refusals',
    ],
    tech: ['Python', 'LangGraph', 'ChromaDB', 'Local LLMs'],
    link: `${gh}/regdocs-qa-agentic-rag-compliance-assistant`,
    chart: {
      kind: 'bars',
      caption: '24 evaluation questions, 15 documents',
      bars: [
        { label: 'Retrieval hit rate', value: 100 },
        { label: 'Answer faithfulness', value: 95.8 },
        { label: 'Citation validity', value: 91.7 },
        { label: 'Correct refusals', value: 100 },
      ],
    },
  },
  {
    title: 'Local Text-to-SQL Agent',
    summary: 'A fully local agent that turns plain-language questions into SQL, scored on what the queries return and not on how they are written.',
    points: [
      'Schema-aware prompting with few-shot examples',
      'Traced unstable benchmark scores to sampling temperature and CPU thread order',
    ],
    tech: ['Python', 'Qwen2.5-Coder', 'Ollama', 'SQL'],
    link: `${gh}/local-text-to-sql-agent-benchmarked-evaluation`,
    chart: {
      kind: 'dots',
      headline: '74.3%',
      caption: 'Execution accuracy: 26 of 35 benchmark questions',
      filled: 26,
      total: 35,
    },
  },
  {
    title: 'AI Quality Inspection',
    summary: 'A computer vision system that passes or fails manufactured screws, then shows where on the part it saw the defect.',
    points: [
      'ResNet-18 transfer learning with 95% defect detection on unseen samples',
      'Streamlit app with GradCAM overlays and batches of 100+ images per minute',
    ],
    tech: ['PyTorch', 'ResNet-18', 'OpenCV', 'GradCAM', 'Streamlit'],
    chart: {
      kind: 'dots',
      headline: '96%',
      caption: 'Classification accuracy, shown per 100 images',
      filled: 96,
      total: 100,
    },
  },
];

export const categories = ['AI & ML', 'Analytics', 'Data engineering'] as const;

export const more: {
  title: string;
  category: (typeof categories)[number];
  summary: string;
  tech: string;
  link?: string;
}[] = [
  {
    title: 'AI-Powered Content Summarizer',
    category: 'AI & ML',
    summary: 'Turns documents into concise, structured summaries using retrieval-augmented generation.',
    tech: 'Hugging Face, OpenAI APIs, LangChain, LlamaIndex',
  },
  {
    title: 'Deep Learning Recommender System',
    category: 'AI & ML',
    summary: 'CNN with cross-convolutional filters for user-item relationships, validated with chi-square and A/B tests.',
    tech: 'Deep learning, CNN, statistical testing',
    link: `${gh}/movie_recommendation_system`,
  },
  {
    title: 'Procurement & Transportation Spend',
    category: 'Analytics',
    summary: 'Six-page dashboard with supplier scorecards, built on 25K public purchase order records.',
    tech: 'SQL, Power BI, DAX, Excel',
  },
  {
    title: 'HR Workforce Insights',
    category: 'Analytics',
    summary: 'Automated HR pipelines and dashboards, refreshing data up to 60% more often.',
    tech: 'Airflow, BigQuery, Tableau, SQL',
    link: `${gh}/HR-Insights`,
  },
  {
    title: 'Walmart Sales Trends',
    category: 'Analytics',
    summary: 'Demand patterns, seasonal trends and forecasts to support inventory planning.',
    tech: 'SQL Server, Python, Excel',
    link: `${gh}/Walmart-Sales_Trends`,
  },
  {
    title: 'Patient Health Risk Insights',
    category: 'Analytics',
    summary: 'Readmission risk predictors from medical records covering 500+ patient admissions.',
    tech: 'PostgreSQL, R, Looker Studio',
    link: `${gh}/Patient-Health-Risk`,
  },
  {
    title: 'Smart Traffic Demand Prediction',
    category: 'Data engineering',
    summary: 'End-to-end pipeline that forecasts hourly demand from NYC traffic data.',
    tech: 'AWS Glue, EC2, S3, Prophet, Streamlit',
    link: `${gh}/Smart-Traffic-Demand-Prediction`,
  },
  {
    title: 'Real-Time Stock Price Tracker',
    category: 'Data engineering',
    summary: 'Fault-tolerant stream processing with adaptive moving averages and price alerts.',
    tech: 'Apache Storm, Java, Twelve Data API',
  },
];
