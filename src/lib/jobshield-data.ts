// Static data for JobShield AI demo

export const JOB_ROLES: string[] = [
  "Software Engineer", "Senior Software Engineer", "Software Developer", "App Developer",
  "Mobile App Developer", "Android Developer", "iOS Developer", "React Native Developer",
  "Flutter Developer", "Frontend Developer", "Backend Developer", "Full Stack Developer",
  "Web Developer", "JavaScript Developer", "TypeScript Developer", "React Developer",
  "Angular Developer", "Vue Developer", "Next.js Developer", "Node.js Developer",
  "Python Developer", "Java Developer", "C++ Developer", "C# Developer", ".NET Developer",
  "Go Developer", "Rust Developer", "Ruby on Rails Developer", "PHP Developer",
  "Kotlin Developer", "Swift Developer", "Game Developer", "Unity Developer",
  "Unreal Engine Developer", "AR/VR Developer", "AI Engineer", "Machine Learning Engineer",
  "Deep Learning Engineer", "NLP Engineer", "Computer Vision Engineer", "MLOps Engineer",
  "Data Scientist", "Data Analyst", "Data Engineer", "Big Data Engineer",
  "Business Intelligence Analyst", "BI Developer", "Analytics Engineer",
  "Cloud Engineer", "AWS Engineer", "Azure Engineer", "GCP Engineer", "Cloud Architect",
  "Solutions Architect", "DevOps Engineer", "Site Reliability Engineer", "Platform Engineer",
  "Infrastructure Engineer", "Systems Administrator", "Linux Administrator",
  "Cybersecurity Analyst", "Security Engineer", "Penetration Tester", "SOC Analyst",
  "Information Security Analyst", "Application Security Engineer", "GRC Analyst",
  "Embedded Engineer", "Embedded Software Engineer", "Firmware Engineer",
  "IoT Engineer", "IoT Developer", "Robotics Engineer", "Hardware Engineer",
  "ECE Engineer", "Electronics Engineer", "Electrical Engineer", "VLSI Engineer",
  "FPGA Engineer", "RF Engineer", "Test Engineer", "QA Engineer", "QA Automation Engineer",
  "SDET", "Manual Tester", "Performance Test Engineer", "Network Engineer",
  "Network Administrator", "Network Security Engineer", "Product Manager",
  "Technical Product Manager", "Associate Product Manager", "Program Manager",
  "Project Manager", "Scrum Master", "Agile Coach", "Engineering Manager",
  "Tech Lead", "UI Designer", "UX Designer", "UI/UX Designer", "Product Designer",
  "Graphic Designer", "Motion Designer", "Interaction Designer", "Visual Designer",
  "Design Systems Engineer", "Database Administrator", "SQL Developer",
  "PostgreSQL Developer", "MongoDB Developer", "ETL Developer", "Blockchain Developer",
  "Smart Contract Developer", "Solidity Developer", "Web3 Developer",
  "Salesforce Developer", "ServiceNow Developer", "SAP Consultant", "ERP Consultant",
  "Technical Writer", "Developer Advocate", "Solutions Engineer", "Support Engineer",
  "Customer Success Engineer", "Sales Engineer", "Business Analyst", "Data Governance Analyst",
  "Content Writer", "SEO Specialist", "Digital Marketing Specialist", "Growth Marketer",
  "HR Manager", "Talent Acquisition Specialist", "Technical Recruiter",
  "Finance Analyst", "Operations Manager", "Research Scientist", "Applied Scientist",
  "Bioinformatics Engineer", "Quantitative Analyst", "Actuary",
];

export const SKILLS: string[] = [
  // Programming languages
  "JavaScript", "TypeScript", "Python", "Java", "C", "C++", "C#", "Go", "Rust", "Kotlin",
  "Swift", "Objective-C", "PHP", "Ruby", "Perl", "Scala", "R", "MATLAB", "Julia", "Dart",
  "Elixir", "Erlang", "Haskell", "F#", "Lua", "Groovy", "Solidity", "Bash", "PowerShell",
  "Assembly", "VBA", "SQL", "PL/SQL", "T-SQL", "GraphQL", "HTML", "CSS", "SASS", "SCSS", "Less",
  // Frontend
  "React", "React Native", "Next.js", "Remix", "Vue.js", "Nuxt.js", "Angular", "Svelte",
  "SolidJS", "Astro", "Redux", "Zustand", "MobX", "Recoil", "Jotai", "React Query", "SWR",
  "Tailwind CSS", "Bootstrap", "Material UI", "Chakra UI", "shadcn/ui", "Ant Design",
  "Radix UI", "Styled Components", "Emotion", "Framer Motion", "GSAP", "Three.js",
  "D3.js", "Storybook", "Webpack", "Vite", "Rollup", "Parcel", "esbuild", "Turbopack",
  // Backend
  "Node.js", "Express", "NestJS", "Fastify", "Koa", "Hapi", "Deno", "Bun",
  "Django", "Flask", "FastAPI", "Tornado", "Pyramid", "Ruby on Rails", "Sinatra",
  "Spring Boot", "Spring", "Micronaut", "Quarkus", "ASP.NET Core", "ASP.NET",
  "Laravel", "Symfony", "CodeIgniter", "Phoenix", "Gin", "Echo", "Fiber",
  "Actix", "Rocket", "Ktor", "Vapor",
  // Mobile
  "Android", "iOS", "SwiftUI", "UIKit", "Jetpack Compose", "Kotlin Multiplatform",
  "Flutter", "Ionic", "Cordova", "Xamarin", "Expo",
  // Databases
  "PostgreSQL", "MySQL", "MariaDB", "SQLite", "SQL Server", "Oracle DB", "DB2",
  "MongoDB", "Redis", "Memcached", "Cassandra", "DynamoDB", "CouchDB", "Firestore",
  "Firebase", "Supabase", "PlanetScale", "Neon", "CockroachDB", "Snowflake",
  "BigQuery", "Redshift", "Databricks", "Elasticsearch", "OpenSearch", "Neo4j",
  "InfluxDB", "TimescaleDB", "ClickHouse",
  // Cloud & DevOps
  "AWS", "Azure", "Google Cloud Platform", "DigitalOcean", "Cloudflare", "Vercel",
  "Netlify", "Heroku", "Render", "Railway", "Fly.io", "EC2", "S3", "Lambda",
  "ECS", "EKS", "Fargate", "RDS", "CloudFront", "Route 53", "IAM", "CloudFormation",
  "Terraform", "Pulumi", "Ansible", "Chef", "Puppet", "Docker", "Docker Compose",
  "Kubernetes", "Helm", "Istio", "Envoy", "Consul", "Vault",
  "Jenkins", "GitHub Actions", "GitLab CI", "CircleCI", "Travis CI", "Bitbucket Pipelines",
  "ArgoCD", "Spinnaker", "Prometheus", "Grafana", "Datadog", "New Relic", "Splunk",
  "ELK Stack", "Sentry", "PagerDuty", "OpenTelemetry",
  // AI/ML
  "Machine Learning", "Deep Learning", "Neural Networks", "Natural Language Processing",
  "Computer Vision", "Reinforcement Learning", "Generative AI", "LLMs", "Prompt Engineering",
  "TensorFlow", "PyTorch", "Keras", "JAX", "scikit-learn", "XGBoost", "LightGBM",
  "Hugging Face", "LangChain", "LlamaIndex", "OpenAI API", "Anthropic API",
  "Pandas", "NumPy", "SciPy", "Matplotlib", "Seaborn", "Plotly", "Jupyter",
  "MLflow", "Kubeflow", "Airflow", "Dagster", "Prefect", "DBT", "Spark", "Hadoop",
  "Kafka", "Flink", "Beam", "RAG", "Vector Databases", "Pinecone", "Weaviate", "Chroma",
  // Security
  "Cybersecurity", "Network Security", "Application Security", "Cloud Security",
  "Penetration Testing", "Ethical Hacking", "OWASP", "Burp Suite", "Metasploit",
  "Nmap", "Wireshark", "Kali Linux", "SIEM", "SOC", "Incident Response",
  "Threat Modeling", "Cryptography", "PKI", "OAuth", "OpenID Connect", "SAML",
  "Zero Trust", "IAM", "GRC", "ISO 27001", "SOC 2", "GDPR", "HIPAA", "PCI DSS",
  // Testing
  "Unit Testing", "Integration Testing", "End-to-End Testing", "TDD", "BDD",
  "Jest", "Vitest", "Mocha", "Chai", "Jasmine", "Cypress", "Playwright",
  "Selenium", "Puppeteer", "Appium", "JUnit", "TestNG", "PyTest", "RSpec",
  "Cucumber", "Postman", "SoapUI", "JMeter", "LoadRunner", "K6", "Gatling",
  // Tools & Practices
  "Git", "GitHub", "GitLab", "Bitbucket", "SVN", "Mercurial", "Jira", "Confluence",
  "Trello", "Asana", "Notion", "Slack", "Figma", "Sketch", "Adobe XD", "InVision",
  "Photoshop", "Illustrator", "After Effects", "Blender", "Miro", "Lucidchart",
  "Agile", "Scrum", "Kanban", "SAFe", "Lean", "Waterfall", "DevOps", "GitOps",
  "CI/CD", "Microservices", "Monolith", "Serverless", "Event-Driven Architecture",
  "REST", "gRPC", "WebSockets", "WebRTC", "MQTT", "Kafka Streams",
  // Data
  "Data Analysis", "Data Visualization", "Data Modeling", "ETL", "ELT", "Data Warehousing",
  "Data Engineering", "Data Governance", "Data Quality", "Tableau", "Power BI",
  "Looker", "Metabase", "Superset", "Excel", "Google Sheets",
  // Blockchain
  "Blockchain", "Ethereum", "Bitcoin", "Solana", "Polygon", "Smart Contracts",
  "Solidity", "Rust (Solana)", "Hardhat", "Truffle", "Foundry", "Web3.js", "Ethers.js",
  "IPFS", "The Graph", "DeFi", "NFTs",
  // Embedded/Hardware
  "Embedded C", "Embedded Systems", "RTOS", "FreeRTOS", "Zephyr", "Linux Kernel",
  "Device Drivers", "Microcontrollers", "Arduino", "Raspberry Pi", "ESP32",
  "STM32", "ARM", "PCB Design", "Verilog", "VHDL", "FPGA", "ASIC", "SPI", "I2C",
  "UART", "CAN Bus", "Bluetooth", "Zigbee", "LoRa", "MQTT",
  // Soft skills
  "Communication", "Leadership", "Teamwork", "Problem Solving", "Critical Thinking",
  "Time Management", "Adaptability", "Creativity", "Emotional Intelligence",
  "Conflict Resolution", "Negotiation", "Public Speaking", "Presentation Skills",
  "Mentoring", "Coaching", "Decision Making", "Analytical Thinking", "Attention to Detail",
  "Collaboration", "Empathy", "Active Listening", "Customer Focus", "Ownership",
  "Accountability", "Stakeholder Management", "Cross-functional Collaboration",
];

export type DemoJob = {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  match: number;
  tags: string[];
  description: string;
  posted: string;
};

export const DEMO_JOBS: DemoJob[] = [
  {
    id: "1", title: "Senior Frontend Engineer", company: "Northwind Labs",
    location: "Remote", salary: "$120k – $160k", match: 96,
    tags: ["React", "TypeScript", "Next.js"], posted: "2d ago",
    description: "Build accessible, performant interfaces for our design tooling suite.",
  },
  {
    id: "2", title: "AI Engineer", company: "Helios AI",
    location: "Bengaluru, IN", salary: "₹28L – ₹42L", match: 92,
    tags: ["Python", "PyTorch", "LLMs"], posted: "3d ago",
    description: "Ship retrieval-augmented generation features to production at scale.",
  },
  {
    id: "3", title: "DevOps Engineer", company: "Cirrus Cloud",
    location: "Berlin, DE", salary: "€75k – €95k", match: 88,
    tags: ["Kubernetes", "Terraform", "AWS"], posted: "5d ago",
    description: "Own the platform that powers our internal developer experience.",
  },
  {
    id: "4", title: "Mobile Developer (iOS)", company: "Loopnote",
    location: "Remote (EU)", salary: "€60k – €80k", match: 84,
    tags: ["Swift", "SwiftUI", "iOS"], posted: "1w ago",
    description: "Craft native iOS experiences for our creator collaboration app.",
  },
  {
    id: "5", title: "Data Scientist", company: "Meridian Analytics",
    location: "New York, US", salary: "$130k – $170k", match: 81,
    tags: ["Python", "SQL", "Machine Learning"], posted: "1w ago",
    description: "Turn behavioural data into forecast models for enterprise clients.",
  },
  {
    id: "6", title: "Cybersecurity Analyst", company: "Ironvale Security",
    location: "Hybrid — London", salary: "£55k – £75k", match: 76,
    tags: ["SOC", "SIEM", "Incident Response"], posted: "2w ago",
    description: "Detect, triage, and respond to threats across our enterprise stack.",
  },
];
