import {
    nyulogo,
    mulogo,
    rag,
    security,
    ngo,
    ads,
    stock,
    auction,
    ratelimiter,
    dining,
    meeting
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "projects",
      title: "Projects",
    },
    {
      id: "skills",
      title: "Skills",
    },
    {
      id: "experience",
      title: "Experience",
    },
    {
      id: "education",
      title: "Education",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  

  const education = [
    {
      logo: nyulogo,
      school: 'New York University',
      degree: 'Master of Science in Computer Science',
      course: [
        'Algorithms', 
        'Artificial Intelligence', 
        'Computer Vision', 
        'Machine Learning', 
        'Big Data', 
        'Deep Learning', 
        'Database Systems'
      ],
      year: 'Sept 2024 - May 2026',
    },
    {
      logo: mulogo,
      school: 'University of Mumbai',
      degree: 'Bachelor of Engineering in Computer Engineering',
      course: [
        'Object Oriented Programming', 
        'Software Engineering', 
        'Distributed Systems', 
        'Cloud Computing', 
        'Networking', 
        'Operating System'
      ],
      year: 'Aug 2016 - Jun 2019',
    },
  ];
  
  const skills = [
    { category: "Languages", details: "Python, Java, C++, JavaScript, TypeScript, HTML/CSS, SQL, PHP, Bash (Shell Scripting)" },
    { category: "Frameworks & Tools", details: "Spring Boot, ReactJS, FastAPI, Docker, Kubernetes, Kafka, Jenkins, Git, JIRA, Selenium, Postman, Tailwind CSS, Node.js, AngularJS, Maven, Gradle" },
    { category: "Cloud & Databases", details: "AWS (SES · SQS · EC2 · Lambda · ECS · DynamoDB · RDS · S3), Azure, GCP (BigQuery · Kubernetes Engine), PostgreSQL, MySQL, Oracle, MongoDB, Hadoop, Hibernate" },
    { category: "AI/ML & Data", details: "TensorFlow, PyTorch, NumPy, OpenCV, PySpark, Pandas, Scikit-learn" },
    { category: "Other Skills", details: "Full-Stack Development, Backend Architecture, Distributed Systems, System Design, Microservices, REST APIs, CI/CD, Agile, Scrum, Test Automation, SDLC" },
  ];
  
  const experiences = [
    {
      company: 'NYU Langone Health',
      title: 'Software Engineer (AI Research)',
      duration: 'Sep 2026 - Present',
      responsibilities: [
        'Built the data pipeline for a tuberculosis chest X-ray classification project, cleaning and standardizing the Shenzhen and Kaggle TB datasets, aligning labels and metadata with images, removing duplicate images, and mapping fields to a shared data dictionary across public and private sources.',
        'Built image preprocessing for chest X-rays ahead of model training.',
        'Working on a multi-class model that classifies chest X-rays as active TB, healed TB, other chest disease, or no abnormality, going beyond binary normal vs. TB.',
        'Drafted an ESCMID conference abstract from the dataset analysis and contributing to a paper on population bias in TB imaging datasets.',
      ],
    },
    {
      company: 'New York University',
      title: 'Course Assistant, Agile Software Development & DevOps',
      duration: 'Sep 2025 - May 2026',
      responsibilities: [
        'Supported 190+ students in MERN stack development and DevOps (Docker, DigitalOcean, CI/CD), and guided student teams through Agile/Scrum workflows from Figma designs to sprint planning and user stories in GitHub Projects.',
        'Managed a team of 3 graders and 2 tutors to keep academic support consistent and on time.',
        'Built a Bash script that scans student repos and reports PR stats, commit history, and per-contributor activity for grading.',
      ],
    },
    {
      company: 'Accenture',
      title: 'Senior Software Engineer',
      duration: 'Dec 2021 - Aug 2024',
      responsibilities: [
        'Redesigned a single-consumer ActiveMQ queue handling 20+ notification triggers into a configurable multi-consumer setup with message_id % n routing and a dead-letter queue, spreading load evenly so throughput scales with consumer count.',
        'Built the data-mapping layer for a Java/Spring Boot sync service that kept 100K+ reference records, such as store settings and drug data, consistent between an admin console and the Enterprise Pharmacy System (EPS).',
        'Added patient card details to the claims flow in the Spring Boot EPS microservice, with JUnit tests, fixing identity-mismatch rejections and removing a manual pharmacist step on Medi-Cal claims.',
        'Led end-to-end design for pharmacy features by clarifying user stories with product managers, writing design specs in Confluence, reviewing code, and guiding QA through delivery.',
        'Built React UI for pharmacy staff, including patient tables and tooltips, and new AngularJS modules in TypeScript.',
        'Containerized Spring Boot services with Docker and deployed them on Kubernetes with rolling updates, automated through Jenkins pipelines.',
      ],
    },
    {
      company: 'Accenture',
      title: 'Software Engineer, Associate Software Engineer',
      duration: 'Aug 2019 - Nov 2021',
      responsibilities: [
        'Owned production support for a financial services client\'s high-volume transaction modules, handling incident monitoring, root-cause analysis, resolution, and incident write-ups.',
        'Built a Splunk dashboard with parameterized inputs (pub-sub, file name, date) to isolate failed transfers in high-volume logs, replacing manual log searches during incidents.',
        'Traced stale delivery-date notifications to their root cause and implemented pickup-type-aware promise-time calculations across 3 notification triggers.',
        'Implemented OAuth2/JWT authentication for external vendor API integrations.',
        'Automated regression test cases across web pages with Selenium and wrote Cucumber BDD tests and JUnit unit tests.',
      ],
    },
  ];
  
  const projects = [

    {
      category: 'Distributed Systems',
      items: [
        {
          title: 'Multi-Node WebRTC Video Interview Platform with AI Proctoring',
          image: meeting,
          description: [
            'Built a WebRTC signaling layer with FastAPI and WebSockets, running as two stateless instances that coordinate through Redis Pub/Sub. Each instance subscribes only to channels for its own connected clients.',
            'Added a local routing shortcut: if both peers sit on the same instance, messages skip Redis entirely. Set up STUN plus a coturn TURN server for NAT traversal, and packaged the full stack (Redis, 2 signaling servers, coturn, Nginx) in Docker Compose so it runs with one command.',
            'Implemented proctoring in the browser with MediaPipe: no-face and multi-face detection, gaze-away tracking from iris landmarks, and tab-switch detection via the Visibility API. Video never leaves the candidate\'s machine.',
            'Sent warnings over a peer-to-peer WebRTC data channel instead of the signaling servers. Candidates see the first 2 warnings; interviewers see all of them.',
          ],
          techStack: 'Python, FastAPI, WebSockets, Redis Pub/Sub, WebRTC, MediaPipe, Docker Compose, Nginx, coturn',
          github: 'https://github.com/komal-bagwe/webrtc-scaled-signaling-video-call',
        },
        {
          title: 'Real-Time Crypto Alert System',
          image: stock,
          description: [
            'Decoupled event-driven architecture: a worker microservice polls CoinGecko prices and publishes to Redis Pub/Sub, keeping the web server lightweight and independently fault-tolerant.',
            'Targeted WebSocket alerts via Socket.io — only the specific user whose price target is hit receives a notification.',
            'Redis Sorted Sets (ZSET) enable O(log N) alert lookups across concurrent users.',
            'Live Chart.js dashboard renders real-time price charts without page refreshes.',
          ],
          techStack: 'Node.js, Express, Socket.io, Redis (Pub/Sub + ZSET), Chart.js, CoinGecko API',
          github: 'https://github.com/komal-bagwe/crypto-alert-system',
        },
        {
          title: 'Distributed Rate Limiter',
          image: ratelimiter,
          description: [
            'Rate-limiting service in Go implementing 4 core algorithms: Token Bucket, Fixed Window, Sliding Window Log, and Sliding Window Counter.',
            'Redis-backed for distributed consistency — rate limit state is shared across multiple service replicas.',
          ],
          techStack: 'Go, Redis, Docker, Docker Compose',
          github: 'https://github.com/komal-bagwe/go-rate-limiter',
        },
      ],
    },
    {
      category: 'Full Stack',
      items: [
        {
          title: 'TraceMyData',
          image: security,
          description: [
            'Privacy awareness platform that crawls websites, detects third-party trackers, and computes an ML-based privacy risk score.',
            'Secured with JWT authentication and Google OAuth2, with double opt-in email verification, password reset flows, and BCrypt password hashing.',
            'Containerized all services (React frontend, Spring Boot backend, Python ML microservice, PostgreSQL) using Docker Compose.',
            'Automated per-website CSV privacy audit reports covering tracker detections and risk scores.',
          ],
          techStack: 'React, TypeScript, Java, Spring Boot, Python, FastAPI, PostgreSQL, JWT, OAuth2, Docker, Kubernetes',
          github: 'https://github.com/komal-bagwe/TraceMyData',
        }
      ],
    },
    {
      category: 'AI / ML',
      items: [
        {
          title: 'ROS2 RAG Assistant',
          image: rag,
          description: [
            'Domain-specific RAG chatbot helping robotics engineers get answers about ROS2, Nav2, MoveIt2, and Gazebo — grounded in real documentation.',
            'Automated ETL pipeline scrapes 27+ ROS2 documentation sources into MongoDB with upsert-based deduplication; all-mpnet-base-v2 sentence transformer embeddings with 512-token overlapping chunking stored in Qdrant vector database.',
            'Integrated Llama3.1-8b via Groq API replacing local LLM after diagnosing RAM constraints — reduced response time from 31 minutes to under 3 seconds.',
            'Evaluated with RAGAS framework on 8-question golden dataset achieving 0.94 context recall and 0.85 answer relevancy; experiment tracking with ClearML and containerized with Docker Compose.',
          ],
          techStack: 'Python, Sentence Transformers, Qdrant, MongoDB, Groq API, Llama3.1, ClearML, Gradio, Docker',
          github: 'https://github.com/komal-bagwe/rag-ros2',
        },
        {
          title: 'VibeTrader',
          image: stock,
          description: [
            'Hybrid AI trading engine fusing 60-hour LSTM price sequences with LLM-generated sentiment scores from financial news.',
            'Integrated Google Gemini via LangChain for semantic "vibe scoring" of news, outperforming traditional VADER sentiment tools.',
            'Event-driven scheduling with Apache Kafka: a Time Daemon triggers hourly inference and daily model retraining pipelines.',
            'PySpark ETL processes 5+ years of historical stock data; Redis caches real-time inference signals for low-latency access.',
          ],
          techStack: 'Python, TensorFlow, PyTorch, LangChain, Gemini API, Apache Kafka, PySpark, Redis, MongoDB, Selenium',
          github: 'https://github.com/komal-bagwe/VibeTrader',
        },
        {
          title: 'RAG + Agentic Ad-Buying Assistant',
          image: ads,
          description: [
            'Built a second-price auction simulator (Monte Carlo, up to 5,000 auctions/day) and a daily agent loop that decides whether to raise, lower, or hold the bid based on recent performance.',
            'Implemented RAG with Cohere embeddings and Qdrant Cloud over a bidding-strategy knowledge base, with an LLM (via Groq) making the final decision.',
            "Added guardrails (±20% max change per decision, $0.10 minimum bid) so the agent can't make unsafe bid swings.",
            "Built a Streamlit UI to configure campaigns, run simulations, and view the agent's day-by-day bids and reasoning.",
          ],
          techStack: 'Python, RAG, LLM Agents, Vector Databases, Prompt Engineering, Streamlit',
          github: 'https://github.com/komal-bagwe/ad-buying-agent',
        },
                {
          title: 'SlotGuard',
          image: meeting,
          description: [
            'Booking layer between a healthcare voice agent and the EHR, so appointments get written safely even when callers race, retries happen, or the EHR is slow.',
            'Atomic Redis slot holds let exactly one of many concurrent callers win a slot, and each hold token doubles as an idempotency key in Postgres and the FHIR write, so retries never create duplicate appointments.',
            'Bookings are queued in Postgres and written to a HAPI FHIR EHR by a background worker that retries timeouts, 5xx and 429s with exponential backoff and sends bad data and slot conflicts to a dead-letter queue.',
            'Stateless MCP server exposes 8 tools so Claude can act as a clinic receptionist, with sessions and holds in Redis so the server can restart mid-call without losing anything.',
          ],
          techStack: 'Python, FastAPI, Redis, PostgreSQL, FHIR (HAPI), MCP, Claude, Docker Compose',
          github: 'https://github.com/komal-bagwe/SlotGuard',
        },

      ],
    },
    {
      category: 'Cloud',
      items: [
        {
          title: 'Dining Concierge Chatbot',
          image: dining,
          description: [
            'Fully serverless AWS chatbot recommending NYC restaurants by cuisine, location, time, and group size.',
            'End-to-end pipeline: Amazon Lex (NLP) → Lambda → SQS → OpenSearch → SES, with EventBridge scheduling suggestion delivery every minute.',
            'Indexed 1,000+ Yelp restaurants into DynamoDB and OpenSearch for fast, cuisine-filtered retrieval.',
            'Implemented a Dead Letter Queue for failed email deliveries with automatic retry logic.',
          ],
          techStack: 'AWS (Lex, Lambda, API Gateway, DynamoDB, OpenSearch, SQS, SES, S3, EventBridge), Python',
          github: 'https://github.com/komal-bagwe/Dining-Conceirge',
        },
        {
          title: 'Live Flash Auction Platform',
          image: auction,
          description: [
            'Real-time auction platform with 4 independent microservices (auction management, bid processing, WebSocket, timer) deployed on AWS EKS.',
            'WebSocket service powers live bidding, chat, and participant tracking; atomic bid validation with anti-snipe logic prevents race conditions.',
            'AWS stack: RDS PostgreSQL (auctions), ElastiCache Redis (pub/sub), DynamoDB (bid history), SQS + Lambda (async notifications), Cognito (auth), ALB (routing).',
          ],
          techStack: 'Python, React, TypeScript, AWS EKS, RDS PostgreSQL, ElastiCache Redis, DynamoDB, SQS, Lambda, Cognito, Kubernetes',
          github: 'https://github.com/komal-bagwe/live-flash-auction',
        },
      ],
    },
    
  ];
  
  
  export { education, skills, experiences, projects };
