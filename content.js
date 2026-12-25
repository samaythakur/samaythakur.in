/*
  THIS IS THE ONLY FILE YOU NEED TO EDIT.
  Change the words between the quotes, save, and the site updates.

  ADD A PROJECT:   copy one whole { ... } block inside "projects", paste it, change the words.
                   Give it a new "id" (small letters and dashes only). Its page is made for you.
  REORDER:         move a block up or down.
  FEATURE IT:      featured: true  gives it a large card at the top. Two looks best.
  HIDE IT:         add  hidden: true,
  ADD AN IMAGE:    put the file in the "media" folder, then add ["media/file.jpg", "Caption"] to "media".

  A project's "sections" can use any of these:
    text: ["Paragraph", "Paragraph"]
    list: ["Point", "Point"]
    table: [["Heading", "Heading"], ["Cell", "Cell"]]
    bars: [["Label", 124], ["Label", 80]]      (barUnit: "hours")
*/
const GH = "https://github.com/samaythakur/";
const SITE = {
  name: "Samay Thakur",
  // The opening of the homepage, in your own voice
  hello: "Hi, I’m Samay.",
  intro: [
    "I’m a final-year engineering student in Bengaluru. I study electronics and instrumentation, and I’m drawn to products: what to build, who it helps, and why.",
    "So far I’ve built an app that checks bread for mold, planned a robotics program, and worked on sensors and automation with my classmates."
  ],
  // To use a photo of yourself: put it in the "media" folder and change the file name and caption here
  photo: ["media/at_work.jpg", "The camera from our bread quality prototype"],
  // [label, main line, second line]
  quickFacts: [
    ["Studying", "Bachelor of Engineering (B.E.) in Electronics and Instrumentation Engineering", "M.S. Ramaiah Institute of Technology"],
    ["Interested in", "Product Management, Program Management and Artificial Intelligence", ""],
    ["Based in", "Bengaluru, Karnataka, India", ""]
  ],
  email: "samaythakur999@gmail.com",
  location: "Bengaluru, India",
  resume: "https://drive.google.com/file/d/1dLAncsIqZOieRxDnlTVM34cvk6quA7js/view",
  linkedin: "https://linkedin.com/in/samaythakur",
  github: "https://github.com/samaythakur",
  about: [
    "Engineering taught me to approach problems with curiosity, logic and structure.",
    "Working on products made me think more about the people who will use what I make."
  ],

  projects: [
    {
      id: "smartqc",
      title: "SmartQC: On-Device Visual Quality Inspection",
      subtitle: "Windows app for bread mold inspection",
      type: "AI and data",
      featured: true,
      summary: "A Windows app that finds mold on bread from a photo, shows what it looked at, and asks a person when it isn’t sure.",
      result: "Caught 343 of 352 moldy slices it had never seen",
      // Drag-to-compare picture at the top of the page: before, after, caption
      compare: ["media/hero_photo.jpg", "media/hero_heatmap.jpg", "Drag to see what SmartQC looked at. Red marks what the model relied on most."],
      info: [["Made for", "Qualcomm Snapdragon AI Lab Build & Present Challenge"], ["When", "September 2026"], ["Tools", "Python, PyTorch, ONNX, Qualcomm AI Hub, PyQt5, OpenCV, scikit-learn, SQLite"]],
      links: [["Source code", GH + "SmartQC-On-Device-Visual-Quality-Inspection"], ["Project report", GH + "SmartQC-On-Device-Visual-Quality-Inspection/blob/main/SmartQC_Project_Report.pdf"], ["Web demo", "https://smartqc-on-device-visual-quality-inspection.streamlit.app/"]],
      facts: [["97.4%", "of moldy slices caught, in 352 new photos"], ["99.2%", "validation accuracy, 1 error in 129 images"], ["0.9997", "ROC-AUC on the validation set"]],
      sections: [
        { title: "Problem", text: ["Small food producers check quality by eye, which is slow and depends on attention. Industrial inspection hardware costs too much for them. Cloud AI adds delay, a cost for every scan, and production photos leaving the site.", "The goal was an inspection tool that runs entirely on a laptop the business might already own."] },
        { title: "Approach", list: ["Fine-tuned MobileNetV2 on 649 labeled photos, 359 fresh and 290 moldy, split 80/20 for training and validation.", "Exported the model to ONNX and compiled it for Snapdragon X Elite with Qualcomm AI Hub.", "Built a PyQt5 desktop app with webcam and photo inspection, whole-folder inspection with CSV export, and a local history with a defect-rate trend."] },
        { title: "Product decisions", table: [["What I saw", "What I built"], ["The model got a few unclear photos wrong", "An adjustable confidence threshold. Anything below it is marked uncertain and goes to a person."], ["Operators won’t trust a bare yes or no", "A Grad-CAM heatmap that shows which part of the image drove the result."], ["Real inspection isn’t one photo at a time", "Batch mode with a results table and export."]] },
        { title: "Results on 352 new photos of moldy bread", bars: [["Caught as defective", 343], ["Sent to a person as uncertain", 6], ["Missed, marked good", 3]], barUnit: "photos", text: ["Every photo in this set shows moldy bread, so it measures how much mold the app catches. False alarms on fresh bread were measured separately: none among the 50 fresh validation images."] },
        { title: "Limits and next steps", list: ["The model compiled for the Snapdragon NPU, but the app has only been run on a CPU so far.", "It knows only bread, and only good or defective. Next would be other products and specific defect types.", "The test sets are small compared with a real production line."] }
      ],
      media: [
        ["media/defective_result.jpg", "The app marks a moldy slice as defective and logs each inspection"],
        ["media/gradcam_result.png", "Heatmap beside the inspected photo"],
        ["media/confusion_matrix_clean.jpg", "Confusion matrix on 129 validation images"],
        ["media/roc_curve_clean.jpg", "ROC curve on the validation set"],
        ["media/smartqc_training.jpg", "Training log over 12 epochs"],
        ["media/SmartQC_Demo.mp4", "Project demo, 2 min 48 s", "media/SmartQC_Demo_poster.jpg"]
      ]
    },
    {
      id: "cynlr-program-plan",
      title: "CynLr Engineering Program Management (EPM) Proof of Concept",
      subtitle: "Program plan for robotic track and grasp",
      type: "Product and program",
      featured: true,
      summary: "An open-ended robotics brief, tracking and grasping moving objects, turned into a program plan teams could start from.",
      result: "9 workstreams, 138 tasks and 604 estimated hours",
      info: [["Made for", "CynLr engineering program management assignment"], ["When", "October 2026"], ["Tools", "Asana, Microsoft Excel"]],
      links: [["Files on GitHub", GH + "CynLr-EPM-PoC"], ["Report", GH + "CynLr-EPM-PoC/blob/main/Report.pdf"]],
      facts: [["138", "tasks: 41 activities and 97 subtasks"], ["604", "person-hours estimated"], ["21", "KPIs, leading and lagging"]],
      sections: [
        { title: "Problem", text: ["The brief was to show a robot tracking moving objects, then grasping them. That needs robotics, vision, software, mechanical, electronics, procurement and outside vendors to work in the right order.", "My job was the program plan, not the robot. I planned how the work would be organized, measured and delivered."] },
        { title: "Approach", list: ["Split the work into two technical phases, with a review gate before the second one starts: go, no-go or revise.", "Built the full work breakdown in Asana across nine workstreams.", "Mapped dependencies inside the project, such as calibration before tracking, and outside it, such as imported parts and FANUC support.", "Estimated effort for 31 sub-activities and matched each to the skill it needs."] },
        { title: "Estimated effort by workstream", bars: [["Phase 2: track and grasp", 192], ["Phase 1: track moving objects", 124], ["Hardware and integration", 80], ["Testing and validation", 64], ["External dependencies", 52], ["Program management", 40], ["Final review", 36], ["Risks and decisions", 16]], barUnit: "hours", text: ["Phase 2 carries almost a third of the effort, and it can’t start until Phase 1 passes review. That makes the gate the most important date in the plan."] },
        { title: "How progress would be tracked", table: [["Area", "Example KPIs"], ["External dependencies", "Open blockers, average time to resolve one"], ["Development", "Milestones completed, integration defects resolved"], ["Infrastructure", "Robot, camera, conveyor and gripper readiness"], ["Testing", "Tracking, grasping and end-to-end success rates"], ["Delivery", "Milestones met, critical issues left at handover"]] },
        { title: "Limits", list: ["Hours are planning estimates. The plan has not been run against real work.", "Tasks still need named owners and dates once a team is assigned."] }
      ],
      media: [
        ["media/cynlr-epm-poc.jpg", "Asana dashboard for all 138 tasks"],
        ["media/cynlr_phase1.jpg", "Phase 1 activities"],
        ["media/cynlr_phase2.jpg", "Phase 2 activities"],
        ["media/asana_overview.png", "The nine workstreams"]
      ]
    },
    {
      id: "product-space-growth",
      title: "Product Space Interview Growth Strategy",
      subtitle: "Product strategy proposal",
      type: "Product and program",
      summary: "A plan to turn interviews people watch once into something they come back to practise every week.",
      result: "3 bets, 5 experiments and a 90-day plan",
      info: [["Made for", "Product Space, as a candidate proposal"], ["When", "October 2026"], ["Methods", "Jobs-to-be-Done, RICE, North Star metric, A/B test design"]],
      links: [["Full proposal", GH + "Product-Space-Interview-Growth-Strategy/blob/main/Documentation.pdf"], ["Notes on GitHub", GH + "Product-Space-Interview-Growth-Strategy"]],
      facts: [["3", "bets, chosen because each can be tested in weeks"], ["5", "experiments with a ship or kill rule"], ["90", "days, from baseline to scale"]],
      steps: ["Watch", "Practise", "Track"],
      sections: [
        { title: "Problem", text: ["Interview content is free everywhere, so more videos won’t bring learners back. My view was that people return for progress and for access to practitioners."], table: [["Likely cause", "Answer in the plan"], ["Watching is passive", "A practice question after every interview"], ["No reason to return this week", "A weekly series in a fixed slot"], ["Is this advice trustworthy?", "Verified guests, a standard format and ratings"], ["Nothing fits my goal", "A shelf of interviews for the learner’s target role"]] },
        { title: "The three bets", list: ["Interview-to-practice loop: answer the question the guest was asked, then compare answers.", "Role-based discovery first, then a weekly release.", "A credibility system, so trust is built into the product instead of claimed."] },
        { title: "North Star metric", text: ["Weekly Returning Interview Learners: people who watch at least 60% of an interview or try a linked practice question, and who also engaged in an earlier week.", "I avoided raw views because autoplay and clips can inflate them. The 60% mark is a starting guess to be tuned with real data."] },
        { title: "Experiments", table: [["Test", "Ship if"], ["Practice prompt after an interview", "20% start practising and 7-day return improves"], ["Role-based shelf", "Interview opens within 7 days rise 20%"], ["Verified badge and summary card", "Completion rises 10% or trust score rises 0.3"], ["Weekly release with reminder", "Week-4 retention improves 5 points over control"], ["Clip styles", "Keep the style with the best click-through"]] },
        { title: "What I chose not to do", list: ["AI-generated interviews, because they risk trust before it is earned.", "Heavy gamification, before the core loop is proven.", "A paywall on everything, because it would hurt discovery."] },
        { title: "Limits", text: ["I worked without access to the product or its data. Causes and targets are hypotheses, and the first 30 days of the plan exist to test them."] }
      ],
      media: [["media/product_space_summary.jpg", "Page 1: thesis, bets and likely causes"], ["media/product_space_loop.jpg", "Page 3: channels and the learner loop"], ["media/product_space_experiments.jpg", "Page 6: priorities and experiments"]]
    },
    {
      id: "nifty-50-prediction",
      title: "Stock Market Price Prediction & Analysis Using Python",
      subtitle: "Next-day NIFTY 50 forecasting with an LSTM",
      type: "AI and data",
      summary: "A model that predicts the next day’s NIFTY 50 closing price, and a clear look at where it falls short.",
      result: "1.62% average error, but only 52% of directions right",
      info: [["Made for", "Course project, sixth semester"], ["When", "March – May 2026"], ["Team", "2 students"], ["Tools", "Python, TensorFlow/Keras, Pandas, NumPy, scikit-learn, yfinance"]],
      links: [["Source code", GH + "Stock-Market-Price-Prediction-and-Analysis-Using-Python"]],
      facts: [["1.62%", "average price error (MAPE)"], ["0.91", "R² on the test period"], ["52%", "of up or down moves called right"]],
      sections: [
        { title: "Problem", text: ["Can a neural network learn enough from past prices to say something useful about tomorrow’s NIFTY 50 close?"] },
        { title: "Approach", list: ["Collected and cleaned 2019–2024 price data with yfinance.", "Explored it with moving averages, RSI, MACD, Bollinger Bands, correlation and sector returns.", "Trained a two-layer LSTM on 60-day windows of closing prices.", "Tested on the most recent 20% of the data, kept in time order."] },
        { title: "What the results mean", text: ["The predicted line follows the real one closely, so the price error looks small. But the model called the direction right only 52% of the time, close to a coin toss.", "Tomorrow’s price is usually near today’s, so a low error alone proves little. That is why I report both numbers."] },
        { title: "Limits and next steps", list: ["The indicators were used for analysis only. The model sees just closing prices.", "It should be compared with the simplest guess: tomorrow equals today.", "It is a learning project, not a trading tool."] }
      ],
      media: [["media/result.jpg", "Actual and predicted price, with training loss"], ["media/image2.jpg", "Moving averages, Bollinger Bands and sector returns"], ["media/image1.jpg", "Feature correlation and daily returns"]]
    },
    {
      id: "thermal-power-plant-plc",
      title: "Automation of Thermal Power Plant Using PLC Ladder Logic",
      subtitle: "Safe startup and shutdown sequence",
      type: "Automation",
      summary: "A PLC program that starts nine power plant machines in a safe order from one button, and stops them all with another.",
      result: "9 machines started in sequence, 5 seconds apart",
      info: [["Made for", "Course project, sixth semester"], ["When", "2025–26"], ["Team", "3 students"], ["Tools", "Allen-Bradley CompactLogix, Studio 5000, ladder logic"]],
      links: [["Files on GitHub", GH + "Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic"], ["Report", GH + "Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic/blob/main/Report/Report.pdf"]],
      facts: [["9", "machines, from draft fan to ash pump"], ["8", "timers of 5 seconds between stages"], ["19", "rungs of ladder logic"]],
      sections: [
        { title: "Problem", text: ["Power plant machines have to start in a strict order. A burner that lights before there is airflow is dangerous. Doing this by hand invites mistakes, so the order belongs in the control program."] },
        { title: "How it works", list: ["Pressing Start latches a control relay, so the system stays on after the button is released.", "The induced draft fan starts first, to get air moving through the furnace.", "A 5-second on-delay timer then releases each next machine, and only if the one before it is on.", "Pressing Stop drops the relay, which switches off every output and resets the sequence."] },
        { title: "Startup order", table: [["Stage", "Machines"], ["Air", "Induced draft fan, forced draft fan"], ["Heat", "Burner, boiler heater"], ["Power", "Steam valve, generator"], ["Cooling and fuel", "Cooling pump, conveyor, ash pump"]] },
        { title: "Limits and next steps", list: ["Stages advance on time alone. A real plant would also check sensors for pressure, flow and temperature.", "Next steps would be an operator screen, remote monitoring and fault handling."] }
      ],
      media: [["media/plc_sequence.png", "Startup sequence"], ["media/plc_ladder_1.png", "Ladder logic, rungs 0 to 7"], ["media/plc_ladder_2.png", "Ladder logic, rungs 8 to 18"], ["media/plc_demo.mp4", "Walkthrough of the program, 3 min 35 s", "media/plc_demo_poster.jpg"]]
    },
    {
      id: "bread-quality-indicator",
      title: "AI-Based Bread Quality Indicator System",
      subtitle: "Gas sensing and camera AI on low-cost hardware",
      type: "Hardware",
      summary: "A gas sensor and a small camera that work together to catch spoiled bread and raise an alert.",
      result: "Working prototype with light, buzzer and web alerts",
      info: [["Made for", "Mini project, B.E. EIE"], ["When", "June 2026"], ["Team", "4 students"], ["Tools", "ESP32-CAM, MQ-135, Arduino IDE, Python, TensorFlow/Keras, MobileNetV2, Flask"]],
      links: [["Source code", GH + "AI-Based-Bread-Quality-Indicator-System"]],
      facts: [["2", "signals combined: gas and image"], ["3", "alerts: LED, buzzer and dashboard"], ["Local", "runs over Wi-Fi with no cloud service"]],
      sections: [
        { title: "Problem", text: ["A camera sees mold only once it is visible. A gas sensor can react to spoilage but can’t see it. Using both covers more cases than either one alone."] },
        { title: "How it works", list: ["The MQ-135 sensor tracks gases released as bread spoils, including ammonia, CO₂ and VOCs.", "The ESP32-CAM takes a photo, and a MobileNetV2 model running on a laptop labels it fresh or moldy.", "Both readings are combined into one decision.", "If the bread is spoiled, a red LED and buzzer switch on and the Flask dashboard updates over Wi-Fi."] },
        { title: "Results", text: ["The prototype ran in real time. Gas readings rose clearly as samples went from fresh to moldy, and the image model told the two apart.", "SmartQC, built later, covers the image side with full measurements."] },
        { title: "Limits", list: ["The gas threshold is fixed and would need calibration for other rooms and breads.", "Image results depend on lighting and camera position."] }
      ],
      media: [["media/bread-quality-indicator.jpg", "The full setup on the test board"], ["media/bread_camera.jpg", "ESP32-CAM module"], ["media/bread_gas_sensor.jpg", "MQ-135 gas sensor"], ["media/demo.mp4", "Dashboard demo, 10 s", "media/demo_poster.jpg"]]
    },
    {
      id: "water-level-control",
      title: "Automatic Water Level Control System",
      subtitle: "Embedded sensing and pump control",
      type: "Hardware",
      summary: "An Arduino that measures a tank without touching the water and switches the pump by itself.",
      result: "Pump switches on and off with no one watching",
      info: [["Made for", "CPS & IoT internship, MSRIT"], ["When", "August 2024"], ["Team", "4 students"], ["Tools", "Arduino Uno, ESP8266, ultrasonic sensor, C/C++"]],
      links: [["Files on GitHub", GH + "Automatic-Water-Level-Control-System"], ["Report", GH + "Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf"]],
      facts: [["No contact", "between the sensor and the water"], ["2", "thresholds decide when the pump runs"], ["2", "failures prevented: overflow and dry running"]],
      sections: [
        { title: "Problem", text: ["Tanks overflow when someone forgets the pump, and pumps get damaged when they run dry. Both come from relying on a person to watch the level."] },
        { title: "How it works", list: ["An ultrasonic sensor sends a pulse and times its echo to find the water level.", "Below the lower threshold, the pump turns on.", "At the upper threshold, the pump turns off.", "The control logic is written in C++ on an Arduino Uno."] },
        { title: "Results", text: ["The bench prototype was tested at different water levels and at edge cases, to check both the readings and the pump switching."] }
      ],
      media: [["media/water-level-control.jpg", "Arduino, sensor and pump on the bench"], ["media/water_simulation.jpg", "Circuit simulation before the build"]]
    },
    {
      id: "tic-tac-toe",
      title: "Tic-Tac-Toe",
      subtitle: "A small desktop game in Python",
      type: "Software",
      summary: "A two-player game with a clickable board that spots wins and draws, then resets for the next round.",
      result: "Playable game built with Python and Tkinter",
      info: [["Made for", "Practice project"], ["Tools", "Python, Tkinter"]],
      links: [["Source code", GH + "Tic-Tac-Toe"]],
      facts: [["2", "players, taking turns"], ["8", "winning lines checked after every move"], ["Auto", "reset after a win or draw"]],
      sections: [
        { title: "Goal", text: ["To learn how desktop interfaces respond to clicks, and how to keep a game’s state separate from what is on screen."] },
        { title: "How it works", list: ["The board is a 3×3 grid of buttons, backed by a 3×3 list that holds the moves.", "A click on a filled square is ignored.", "After each move, the game checks rows, columns and both diagonals for a win, then checks for a draw."] },
        { title: "Next steps", list: ["A computer opponent and score tracking."] }
      ],
      media: [["media/tic_tac_toe.png", "The game in progress"]]
    }
  ],

  // [dates, title, place, note]
  experience: [
    ["Aug 2024", "CPS & IoT intern", "Intra-institutional internship, MSRIT", "Built and tested an automatic water level control system in a team of four, using Arduino, an ultrasonic sensor and C++."]
  ],
  education: [
    ["Oct 2023 – present", "B.E. in Electronics & Instrumentation Engineering", "M.S. Ramaiah Institute of Technology, Bengaluru", "SGPA 7.95 in the latest semester. CGPA 7.25 overall."],
    ["Mar 2019 – Jun 2022", "CBSE Class X and XII", "Sunbeam School Varuna, Varanasi", "Class X 89.6%, Class XII 74.2%"]
  ],
  activities: [
    ["Nov 2023 – Oct 2027", "Student member", "Instrument Society of India, IISc Bangalore Chapter", ""],
    ["Community", "Blood-donation volunteer", "School and community drives", "Organized and supported drives and helped engage donors."]
  ],
  // [title, issuer and date, link to verify]
  certificates: [
    ["Git & GitHub: The Practical Guide", "Udemy, July 2026", "https://www.udemy.com/certificate/UC-d708a4ac-2c94-4422-9fc0-f583b640116c/"],
    ["Learn C++ Programming: Beginner to Advance", "Udemy, June 2026", "https://www.udemy.com/certificate/UC-85875885-9317-49a5-896c-d19e5ea16865/"]
  ],

  // [group, skills, ids of the projects that show them]
  skills: [
    ["Program management", "Work breakdown, dependency and risk management, milestone and KPI tracking, resource planning, Asana, Excel", ["cynlr-program-plan"]],
    ["Product", "User segments, North Star metrics, RICE prioritization, experiment design", ["product-space-growth", "smartqc"]],
    ["Machine learning", "Python, PyTorch, TensorFlow/Keras, computer vision, transfer learning, model evaluation, ONNX", ["smartqc", "nifty-50-prediction", "bread-quality-indicator"]],
    ["Data analysis", "Pandas, NumPy, scikit-learn, exploratory analysis, time-series forecasting", ["nifty-50-prediction"]],
    ["Automation and embedded", "PLC ladder logic, Studio 5000, C/C++, Arduino, ESP32, ESP8266, sensors", ["thermal-power-plant-plc", "bread-quality-indicator", "water-level-control"]]
  ],
  alsoFamiliar: "SQL, Tableau, Power BI, PowerPoint, Git and GitHub, NLP, large language models, generative and agentic AI, prompt engineering",
  coursework: "Data structures and algorithms, object-oriented programming, databases, operating systems, computer networks"
};
