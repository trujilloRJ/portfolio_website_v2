export const HERO = {
  name: "Javier Trujillo",
  title: "Senior AI/ML Engineer",
  heading: "I make LLMs",
  headingAccent: "smaller, faster and cheaper",
  intro:
    "Senior AI/ML Engineer with 8 years of experience in machine learning. At Ora Computing I work on quantization (from PTQ to QAT), knowledge distillation and evaluation harnesses for compressed models on coding and agentic tasks. Before that, I built radar-based deep-learning perception for automotive hardware at Magna Electronics and completed a PhD in radar signal processing at Sapienza University of Rome.",
  photo: "/trujillo.jpg",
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
    desc: "A deep dive into optimizing a full-stack perception engine using YOLOv8 and SORT, achieving 127 FPS through TensorRT and FP16 quantization.",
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
    desc: "This post explores road segmentation using a U-Net architecture trained on monocular images from the KITTI dataset. The task focuses on identifying drivable areas from RGB inputs, a challenge due to lighting, shadows, and variable road conditions. I detail the model architecture, training strategies, and key hyperparameters such as learning rate selection and loss functions.",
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
    desc: "A SORT-based object tracking framework for monocular camera sensors in an automotive environment. Tested against KITTI benchmark.",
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
    desc: "Design and implementation of Extended and Unscented Kalman Filters in Python using numpy and scipy. Experiment to evaluate their performance and scope.",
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
    desc: "A CNN that classifies FMCW radar targets based on the surrounding cells of the range-Doppler map. Several network architectures were tested with special attention to model size and number of parameters to provide a lightweight solution.",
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
    title: "Senior AI/ML Engineer - Quantization and Training",
    location: "Ora Computing, Munich, Germany",
    description:
      "Compressed LLMs and the methods behind them, to cut inference cost without losing quality. Quantization: trellis-coded quantization with incoherent processing, floating-point and GGUF formats (uniform and mixed-precision), and a training and distillation framework that recovers accuracy at low bit-widths without full fine-tuning. Post-training: on-policy self-distillation that compresses reasoning traces, so models reason more concisely and cost less to run, on distributed training architectures that use GPUs efficiently. Evaluation: a benchmark framework for coding and agentic tasks that checks every compressed model against its baseline.",
  },
  {
    time: "April 2023 - November 2026",
    title: "Senior Engineer - Perception and Tracking",
    location: "Magna Electronics GmbH, Munich, Germany",
    description:
      "Full development lifecycle of production-grade radar and LiDAR perception stacks, from prototyping advanced tracking and segmentation algorithms to deploying them on resource-constrained embedded hardware. By implementing a mix of classical estimation filters and deep learning models, delivering high-performance solutions for object detection, free space estimation, and automated labeling.",
  },
  {
    time: "June 2025 - April 2026",
    title: "Senior AI Consultant (Freelance)",
    location: "Aqmen AI, Remote",
    description:
      "Development of an agentic AI application that automates complex market sizing tasks for business analysts. A production-ready RAG system in Python with LangChain and LangGraph that ingests and queries knowledge bases from PDF and Excel files, and an evaluation pipeline in LangSmith that tests prompts, monitors agent behavior and improves performance in production.",
  },
  {
    time: "November 2019 - March 2023",
    title: "Ph.D. in Radar & Remote Sensing",
    location: "Sapienza University of Rome, Rome, Italy",
    description:
      "The research is focused on the study and efficient implementation of advanced passive radar signal processing algorithms.",
  },
  {
    time: "January 2019 - November 2019",
    title: "Data Scientist",
    location: "Telefonica Argentina, Buenos Aires, Argentina",
    description:
      "Resort in marketing analytics and machine learning tools to perform customer segmentation. Development of predictive models to reduce customer churn.",
  },
  {
    time: "August 2015 - December 2018",
    title: "B.Sc Telecommunications Engineering",
    location: "Balseiro Institute, Bariloche, Argentina",
    description:
      "A renowned Argentinian science institute that grants full scholarships to all its students and requires taking a competitive admission exam.",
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
