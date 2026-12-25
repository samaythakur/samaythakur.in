/*
  THIS IS THE ONLY FILE YOU NEED TO EDIT.
  Change the words between the quotes, save, and the site updates.

  Add a project:   copy one { ... } block inside "projects", paste it, change the words.
  Reorder:         move a block up or down. The page follows this order.
  Hide a project:  add   hidden: true,   inside its block.
  Add an image:    put the file in the "media" folder, then add a line to that project's "media" list.
  Project "type":  must be one of the names in "filters".
*/
const SITE = {
  name: "Samay Thakur",
  headline: "Samay Thakur is an engineering student who builds AI tools and plans the programs behind them.",
  intro: "Final-year Electronics & Instrumentation Engineering at M.S. Ramaiah Institute of Technology, Bengaluru.",
  email: "samaythakur999@gmail.com",
  location: "Bengaluru, India",
  resume: "https://drive.google.com/file/d/1CQnJ8iC1TqzUYJR4Q5R9A9c20UGOqPTE/view",
  linkedin: "https://linkedin.com/in/samaythakur",
  github: "https://github.com/samaythakur",

  heroCaption: "Drag to see where SmartQC looked before it called this slice defective, 99.9% sure.",

  about: "I’m interested in the space where technology, people and ideas come together. Engineering taught me to approach problems with curiosity, logic and structure. My interest in products pushes me to think about user experience, how systems scale, and the decisions behind tools that work.",

  filters: ["AI and data", "Product and program", "Hardware"],

  projects: [
    {
      title: "SmartQC",
      type: "AI and data",
      summary: "A desktop app that spots mold on bread from a photo, shows why it decided, and asks a person when it isn’t sure.",
      context: "Built for the Qualcomm Snapdragon AI Lab Challenge",
      facts: [
        ["97.4%", "correct on 352 real-world images"],
        ["99.2%", "validation accuracy"],
        ["0.9997", "ROC-AUC"]
      ],
      details: [
        "Defined the problem, target users, success criteria and evaluation approach, and owned it from scoping through implementation and evaluation.",
        "Built a PyQt5 desktop app with image classification, Grad-CAM heatmaps, batch inspection with CSV export, and an SQLite inspection history with trend tracking.",
        "Fine-tuned MobileNetV2 and optimized it for on-device Snapdragon NPU deployment through Qualcomm AI Hub.",
        "Added a confidence threshold that flags uncertain predictions for manual review, keeping a human in the loop."
      ],
      tools: "Python, PyTorch, ONNX, Qualcomm AI Hub, PyQt5, OpenCV, Scikit-learn, SQLite",
      code: "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection",
      media: [
        ["media/defective_result.jpg", "The app flags a moldy slice as defective"],
        ["media/gradcam_result.png", "Grad-CAM heatmap beside the inspected photo"],
        ["media/confusion_matrix_clean.jpg", "Confusion matrix: 1 miss in 129 validation images"],
        ["media/roc_curve_clean.jpg", "ROC curve"],
        ["media/SmartQC_Demo.mp4", "Project demo, 2 min 48 s", "media/SmartQC_Demo_poster.jpg"]
      ]
    },
    {
      title: "CynLr robotics program plan",
      type: "Product and program",
      summary: "An open-ended robotics brief, tracking and grasping moving objects, turned into a plan a team could start on.",
      facts: [
        ["9", "workstreams, 41 activities and 97 subtasks"],
        ["604", "person-hours estimated"],
        ["21", "KPIs, leading and lagging"]
      ],
      details: [
        "Planned across robotics, CV/ML, software, mechanical, electronics, procurement and external vendors.",
        "Built the plan in Asana with task owners, dependencies, milestones, risks, and Go, No-Go or Revise decision gates for Phase 1.",
        "Defined KPIs for dependency resolution, development progress, infrastructure readiness, testing and delivery.",
        "Designed a monitoring and escalation framework: milestone reviews, dependency resolution, effort reassessment and resource reallocation."
      ],
      tools: "Asana, Microsoft Excel",
      code: "https://github.com/samaythakur/CynLr-EPM-PoC",
      media: [
        ["media/cynlr-epm-poc.jpg", "Asana dashboard for all 138 tasks"],
        ["media/asana_overview.png", "The nine workstreams in Asana"]
      ]
    },
    {
      title: "Product Space interview growth strategy",
      type: "Product and program",
      summary: "A strategy for turning interviews people watch once into something they come back to practise.",
      facts: [
        ["3", "bets: passive viewing, finding your role, trust"],
        ["60%", "watch threshold for the North Star metric"],
        ["90", "days of experiments, ranked with RICE"]
      ],
      details: [
        "Built on one idea: content is everywhere, but access to practitioners and clear progress are scarce.",
        "Turned static interviews into an interactive learning unit: watch, practise, track.",
        "Defined the North Star metric as Weekly Returning Interview Learners (WRIL).",
        "Identified the main segments with Jobs-to-be-Done, then set three value pillars: insider signal, role-model proof and applied practice.",
        "Structured a full-funnel KPI dashboard and a 30/60/90-day experiment plan."
      ],
      code: "https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy",
      steps: ["Watch", "Practise", "Track"],
      media: []
    },
    {
      title: "NIFTY 50 price prediction",
      type: "AI and data",
      summary: "An LSTM that predicts the next day’s closing price, with an honest look at where it falls short.",
      facts: [
        ["1.62%", "average price error (MAPE)"],
        ["0.91", "R² on the held-out test set"],
        ["52%", "of up or down moves called right, close to a coin toss"]
      ],
      details: [
        "Built an end-to-end Python pipeline on 2019–2024 NIFTY 50 data, from cleaning through evaluation.",
        "Engineered MA20/MA50, RSI, MACD and Bollinger Bands, with stationarity testing, correlation and sector-performance analysis.",
        "Trained a two-layer LSTM on 60-day sliding windows with a chronological 80/20 split.",
        "Reported directional accuracy alongside price error, because it shows the limits of using the model in practice."
      ],
      tools: "Python, TensorFlow/Keras, LSTM, Pandas, NumPy, Scikit-learn, yfinance",
      code: "https://github.com/samaythakur/Stock-Market-Price-Prediction-and-Analysis-Using-Python",
      media: [
        ["media/result.jpg", "Actual and predicted price, with training loss"],
        ["media/image2.jpg", "Moving averages, Bollinger Bands and sector returns"],
        ["media/image1.jpg", "Feature correlation and daily returns"]
      ]
    },
    {
      title: "Bread quality indicator",
      type: "Hardware",
      summary: "A gas sensor and a small camera that work together to catch spoiled bread, without needing the cloud.",
      facts: [
        ["2", "signals combined: gas level and camera image"],
        ["Live", "alerts by LED, buzzer and web dashboard"]
      ],
      details: [
        "Combined an MQ-135 gas sensor and an ESP32-CAM with a MobileNetV2 image classifier.",
        "The sensor monitors spoilage-related gases (ammonia, CO₂, VOCs) while the camera images are classified as fresh or moldy.",
        "Runs in standalone edge-AI mode without continuous cloud connectivity."
      ],
      tools: "Python, TensorFlow/Keras, MobileNetV2, Arduino IDE, ESP32-CAM, MQ-135, Flask",
      code: "https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System",
      media: [
        ["media/bread-quality-indicator.jpg", "ESP32-CAM, gas sensor and buzzer on the test board"],
        ["media/demo.mp4", "Software demo, 10 s", "media/demo_poster.jpg"]
      ]
    },
    {
      title: "Automatic water level control",
      type: "Hardware",
      summary: "An Arduino that measures a tank without touching the water and switches the pump by itself.",
      facts: [
        ["On/off", "pump control with no one watching"],
        ["2", "failures prevented: overflow and dry running"]
      ],
      details: [
        "Used an ultrasonic sensor for non-contact water-level measurement.",
        "Wrote threshold-based control logic in C++ to switch the pump.",
        "Tested different water levels and edge cases to check the readings and the pump control."
      ],
      tools: "Arduino Uno, ESP8266, ultrasonic sensor, C/C++",
      code: "https://github.com/samaythakur/Automatic-Water-Level-Control-System",
      media: [["media/water-level-control.jpg", "Arduino, sensor and pump on the bench"]]
    }
  ],

  // Work and study, newest first: [dates, title, place, note]
  timeline: [
    ["Oct 2023 – present", "B.E. in Electronics & Instrumentation Engineering", "M.S. Ramaiah Institute of Technology, Bengaluru", "CGPA 7.25 after semester 6, with 7.95 in semester 6"],
    ["Nov 2023 – Oct 2027", "Student member", "Instrument Society of India, IISc Bangalore Chapter", ""],
    ["Aug 2024", "CPS & IoT intern", "Intra-institutional internship, MSRIT", "Built and tested the automatic water level control system"],
    ["Mar 2019 – Jun 2022", "CBSE Class X and XII", "Sunbeam School Varuna, Varanasi", "Class X 89.6%, Class XII 74.2%"],
    ["Community", "Blood-donation volunteer", "School and community drives", "Organized and supported drives and helped engage donors"]
  ],

  skills: [
    ["Product and program", "Asana, program planning, cross-functional planning, dependency and risk management, milestone and KPI tracking, resource planning"],
    ["Data and analytics", "SQL, Microsoft Excel, Tableau, Power BI, PowerPoint, exploratory data analysis, time-series forecasting, model evaluation"],
    ["AI", "Machine learning, computer vision, deep learning, NLP, large language models, generative AI, agentic AI, prompt engineering"],
    ["Programming", "Python, C/C++, Git, GitHub"],
    ["Computer science", "Data structures and algorithms, object-oriented programming, databases, operating systems, computer networks"]
  ],

  // [title, issuer and date, link to verify]
  certificates: [
    ["Git & GitHub: The Practical Guide", "Udemy, July 2026", "https://www.udemy.com/certificate/UC-d708a4ac-2c94-4422-9fc0-f583b640116c/"],
    ["Learn C++ Programming: Beginner to Advance", "Udemy, June 2026", "https://www.udemy.com/certificate/UC-85875885-9317-49a5-896c-d19e5ea16865/"]
  ]
};
