export const HERO = {
  name: "Javier Trujillo",
  title: "Senior AI/ML Engineer",
  heading: "I make LLMs",
  headingAccent: "smaller, faster and cheaper",
  // Strings are plain text; objects are highlighted in the given color (sky, sage or apricot).
  intro: [
    "Senior AI/ML Engineer with 8 years of experience in machine learning. At Ora Computing I work on ",
    { text: "quantization", color: "sky" },
    " (from PTQ to QAT), ",
    { text: "knowledge distillation", color: "sage" },
    " and ",
    { text: "evaluation harnesses", color: "apricot" },
    " for compressed models on coding and agentic tasks. Before that, I built radar-based deep-learning perception for automotive hardware at Magna Electronics and completed a PhD in radar signal processing at Sapienza University of Rome.",
  ],
  // The header shows `photo` and switches to `photoHover` while the pointer is over it.
  photo: "/javier-riso.png",
  photoHover: "/javier-duotone.jpg",
};

export const EMAIL = "trujillorodriguezjavier@gmail.com";

export const LINKS = [
  { type: "github", url: "https://github.com/trujilloRJ" },
  { type: "linkedin", url: "https://www.linkedin.com/in/javier-trujillo-rodriguez/" },
  { type: "blog", url: "https://blogjtr.com/" },
];

export const PROJECTS = [
  {
    name: "Optimizing YOLOv8 and SORT for Real-Time Automotive Perception",
    topic: "perception",
    desc: "I optimized a full perception pipeline built on YOLOv8 and SORT, reaching 127 FPS with TensorRT and FP16 quantization.",
    languages: [
      {
        name: "python",
        libraries: ["pytorch", "open_cv", "numpy"],
      },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/trujilloRJ/optimize_perception_pipeline",
      },
      {
        type: "blog",
        url: "https://blogjtr.com/posts/optimizing-perception/",
      },
    ],
  },
  {
    name: "Road segmentation with U-Net from monocular camera",
    topic: "perception",
    desc: "I trained a U-Net to find the drivable road in monocular images from the KITTI dataset, which is hard under changing light, shadows and road conditions. The post covers the architecture, the training strategy and how I chose the learning rate and loss function.",
    languages: [
      {
        name: "python",
        libraries: ["pytorch", "open_cv", "numpy"],
      },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/trujilloRJ/lane-detection",
      },
      {
        type: "blog",
        url: "https://blogjtr.com/posts/road-detection/",
      },
    ],
  },
  {
    name: "Camera-based object tracking: An implementation of SORT algorithm",
    topic: "perception",
    desc: "I implemented a SORT-based object tracker for a monocular automotive camera and tested it on the KITTI benchmark.",
    languages: [
      {
        name: "python",
        libraries: ["open_cv", "numpy", "scipy"],
      },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/trujilloRJ/sort_based_object_tracking",
      },
      {
        type: "blog",
        url: "https://blogjtr.com/posts/object-tracking-sort/",
      },
    ],
  },
  {
    name: "Choosing the right filter for nonlinear state estimation: EKF vs. UKF",
    topic: "estimation",
    desc: "I implemented Extended and Unscented Kalman Filters in Python and ran experiments to compare how they perform and where each one fits best.",
    languages: [
      {
        name: "python",
        libraries: ["numpy", "matplotlib", "scipy"],
      },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/trujilloRJ/kf_sandbox",
      },
      {
        type: "blog",
        url: "https://blogjtr.com/posts/ekf-vs-ukf/",
      },
    ],
  },
  {
    name: "FMCW radar target classification",
    topic: "radar",
    desc: "I built a CNN that classifies FMCW radar targets from the cells around them in the range-Doppler map, and compared several architectures to keep the model lightweight.",
    languages: [
      {
        name: "python",
        libraries: ["pytorch", "pandas", "numpy"],
      },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/trujilloRJ/fmcw_radar_cnn",
      },
      {
        type: "blog",
        url: "https://blogmljt.netlify.app/posts/radar-doppler/",
      },
    ],
  },
  // {
  //   name: "Movie Recommender",
  //   desc: "A content-based recommendation system for movies. It uses the movie genre, synopsis and casting to recommend similar movies by resorting on word vector models. The database contains around 10K movies produced after 1970 for the user to select.",
  //   languages: [
  //     {
  //       name: "python",
  //       libraries: ["scikit_learn", "pandas", "numpy", "flask"],
  //     },
  //     {
  //       name: "js",
  //       libraries: ["react"],
  //     },
  //   ],
  //   links: [
  //     {
  //       type: "github",
  //       url: "https://github.com/trujilloRJ/movie-recommender",
  //     },
  //     {
  //       type: "website",
  //       url: "https://movie-recommender-jt.netlify.app/",
  //     },
  //   ],
  // },
  // {
  //   name: "Cambrer",
  //   desc: "A web application designed to facilitate a restaurant's daily operations. Focused on the Argentinian market, it includes many features such as a digital menu accessible by QR scansion, table monitoring, and order status. The code cannot be shared due to legal issues.",
  //   languages: [
  //     {
  //       name: "js",
  //       libraries: ["angular", "node"],
  //     },
  //   ],
  //   links: [
  //     {
  //       type: "website",
  //       url: "https://hola.cambrer.com.ar/home",
  //     },
  //   ],
  // },
];

export const BACKGROUND = [
  {
    time: "November 2026 - Present",
    current: true,
    title: "Senior AI/ML Engineer - Quantization and Training",
    location: "Ora Computing, Munich, Germany",
    description:
      "I build compressed LLMs that are cheaper to run without losing quality. On the quantization side, I work on trellis-coded quantization, floating-point and GGUF formats, and a distillation framework that recovers accuracy at low bit-widths without full fine-tuning. I also use on-policy self-distillation to teach models to reason more concisely, and I built the benchmark suite that checks every compressed model against its baseline on coding and agentic tasks.",
  },
  {
    time: "April 2023 - November 2026",
    title: "Senior Engineer - Automotive Perception and Tracking",
    location: "Magna Electronics GmbH, Munich, Germany",
    description:
      "I developed production-grade radar and LiDAR perception stacks, from prototyping tracking and segmentation algorithms to deploying them on resource-constrained embedded hardware. I combined classical estimation filters with deep learning models for object detection, free-space estimation and automated labeling, and worked closely with the signal processing team to improve detection quality.",
  },
  {
    time: "June 2025 - April 2026",
    title: "Senior AI Consultant (Freelance)",
    location: "Aqmen AI, Remote",
    description:
      "I helped build an agentic AI application that automates complex market sizing tasks for business analysts. I engineered its production RAG system in Python with LangChain and LangGraph, which ingests and queries knowledge bases from PDF and Excel files, and set up an evaluation pipeline in LangSmith to test prompts, monitor agent behavior and keep improving it in production.",
  },
  {
    time: "November 2019 - March 2023",
    title: "Ph.D. in Radar & Remote Sensing",
    location: "Sapienza University of Rome, Rome, Italy",
    description:
      "I researched advanced passive radar signal processing algorithms and how to implement them efficiently.",
  },
  {
    time: "January 2019 - November 2019",
    title: "Data Scientist",
    location: "Telefonica Argentina, Buenos Aires, Argentina",
    description:
      "I used marketing analytics and machine learning for customer segmentation, and built predictive models to reduce customer churn.",
  },
  {
    time: "August 2015 - December 2018",
    title: "B.Sc Telecommunications Engineering",
    location: "Balseiro Institute, Bariloche, Argentina",
    description:
      "I studied at a renowned Argentinian science institute that admits students through a competitive exam and gives every student a full scholarship.",
  },
];

export const PUBLICATIONS = [
  {
    title: "Supervised reciprocal filter for OFDM radar signal processing",
    authors: "J. Trujillo Rodriguez, F. Colone, P. Lombardo",
    publisher:
      "IEEE Transactions on Aerospace and Electronic Systems 59 (4), 3871-3889",
    link: "https://ieeexplore.ieee.org/abstract/document/10021612",
  },
  {
    title:
      "Loaded reciprocal filter for OFDM-based passive radar signal processing",
    authors: "J. Trujillo Rodriguez, F. Colone, P. Lombardo",
    publisher: "2022 IEEE Radar Conference (RadarConf22), 1-6",
    link: "https://ieeexplore.ieee.org/abstract/document/9764355",
  },
  {
    title:
      "Exploiting the Properties of Reciprocal Filter in Low-Complexity OFDM Radar Signal Processing Architectures",
    authors: "J. Trujillo Rodriguez, G. P. Blasone, F. Colone, P. Lombardo",
    publisher:
      "IEEE Transactions on Aerospace and Electronic Systems 59 (5) 6907-6922",
    link: "https://ieeexplore.ieee.org/document/10145593",
  },
  {
    title:
      "A simple clutter suppression approach for OFDM-based passive radar exploiting reciprocal filter",
    authors: "J. Trujillo Rodriguez, G. P. Blasone, F. Colone, P. Lombardo",
    publisher: "IET Digital Library",
    link: "https://digital-library.theiet.org/content/conferences/10.1049/icp.2023.1294",
  },
  {
    title:
      "Experimental evaluation of Supervised Reciprocal Filter Strategies for OFDM-radar signal processing",
    authors: "J. Trujillo Rodriguez, F. Colone, P. Lombardo",
    publisher: "2023 IEEE Radar Conference (RadarConf23), 1-6",
    link: "https://ieeexplore.ieee.org/abstract/document/10149791",
  },
  {
    title:
      "Performance Prediction of the Loaded Reciprocal Filter for OFDM-based Passive Radar",
    authors: "J. Trujillo Rodriguez, F. Colone, P. Lombardo",
    publisher: "2022 19th European Radar Conference (EuRAD), 1-4",
    link: "https://ieeexplore.ieee.org/abstract/document/9924890",
  },
];
