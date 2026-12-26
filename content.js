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
    flow: [["Step", "What happens"], ["Step", "What happens"]]
    qa: [["Question?", "Short answer"]]
    files: [["Name", "What is in it", "https://link"]]
  "short" is the 30-second version. "story" is the start-to-end explanation: ["Step", ["Point", "Point"]].
  "brief" is used in the "Compare all projects" table on the homepage.
*/
const GH = "https://github.com/samaythakur/";
const SITE = {
  name: "Samay Thakur",
  // The opening of the homepage, in your own voice
  hello: "Hi, I’m Samay Thakur.",
  intro: [
    "I’m a final-year engineering student in Bengaluru, graduating in May 2027. I study electronics and instrumentation, and I’m drawn to products: what to build, who it helps, and why.",
    "So far I’ve built an app that checks bread for mold, planned a robotics program, and worked on sensors and automation."
  ],
  // Your photo at the top: put a new one in the "media" folder and change the file name here
  photo: ["media/samay_thakur.jpg", "Samay Thakur"],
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
      result: "1 mistake in 98 photos it had not trained on",
      // Drag-to-compare picture at the top of the page: before, after, caption
      compare: ["media/hero_photo.jpg", "media/hero_heatmap.jpg", "Drag to see what SmartQC looked at. Red marks what the model relied on most.", "A slice of bread with patches of mold", "The same slice with a heatmap, hottest over the largest patch of mold"],
      info: [["Made for", "Qualcomm Snapdragon AI Lab Build & Present Challenge"], ["When", "September 2026"], ["Tools", "Python, PyTorch, ONNX, Qualcomm AI Hub, PyQt5, OpenCV, scikit-learn, SQLite"]],
      links: [["Source code", GH + "SmartQC-On-Device-Visual-Quality-Inspection"], ["Project report", GH + "SmartQC-On-Device-Visual-Quality-Inspection/blob/main/SmartQC_Project_Report.pdf"], ["Web demo (may take a minute to start)", "https://smartqc-on-device-visual-quality-inspection.streamlit.app/"], ["Sample photo for the demo", "media/moldy_bread_slice.jpg"]],
      facts: [["99.0%", "correct on 98 photos it had not trained on"], ["0", "fresh slices wrongly rejected, out of 40"], ["4.5 ms", "typical time per photo on a laptop CPU"]],
      brief: [
        ["Problem", "Small food producers check quality by eye. Inspection machines cost too much, and cloud AI sends their photos off-site."],
        ["What I did", "Took it from problem definition to a trained model, a working Windows app and a written report."],
        ["Outcome", "97 of 98 photos it had not trained on classified correctly. Unsure results go to a person."],
        ["Main limit", "Trained and tested on bread only, and not yet run on a Snapdragon NPU."]
      ],
      short: "SmartQC is a Windows app that looks at a photo of bread and says good or defective. It runs on a normal laptop with no internet, shows what it looked at, and asks a person when it isn’t sure. On 98 photos it had not trained on, it made one mistake.",
      story: [
        ["The problem", ["Small food makers check bread by eye. People get tired, so some bad pieces pass.", "Inspection machines cost too much. Cloud AI needs internet, costs money per scan and sends photos off-site."]],
        ["The basic idea", ["A person finds mold by looking at color and texture. A photo holds the same information as numbers.", "So if a program sees enough labeled photos, it can learn which patterns mean mold."]],
        ["What I chose, and why", ["A laptop, not the cloud: it works without internet, and photos stay private.", "MobileNetV2, a small model: it already knows shapes and textures, so 649 photos were enough to start with.", "A “not sure” answer: passing moldy bread is worse than checking good bread twice."]],
        ["How it works", ["The app takes a photo and resizes it to 224 × 224, the size the model expects.", "The model gives good or defective, with a confidence.", "Below 70%, a person decides. 70% is a starting point, and the user can change it.", "A heatmap shows which part of the photo led to the decision."]],
        ["How I tested it", ["I trained on 80% of the photos and tested on the other 20%, because a model must be tested on photos it has not seen.", "Then I found repeated photos: 31 test photos had a copy in training. I removed them and tested again."]],
        ["The result", ["97 of 98 photos right. No fresh slice was rejected, and one moldy slice was called good.", "About 4.5 milliseconds per photo on a laptop."]],
        ["Where it can fail", ["Something that is not bread: it still says good or defective, because it knows only those two.", "Different lighting or kitchens: I have not tested this.", "Snapdragon laptops: the model is compiled for them but has not run on one."]],
        ["What I would do next", ["Collect new photos from a real kitchen, because 98 is a small test.", "Then try it with a few food makers."]],
        ["What I learned", ["Check for repeated data before trusting a score."]]
      ],
      sections: [
        {title: "How it works", flow: [["Capture", "Webcam frame or uploaded photo"], ["Prepare", "Resize to 224 × 224 and normalize"], ["Classify", "MobileNetV2 model through ONNX Runtime"], ["Check confidence", "Below 70% is marked uncertain"], ["Show and log", "Result, heatmap and saved history"]]},
        {title: "What the app can do", table: [["Feature", "What it does"], ["Live or uploaded photo", "Checks a webcam frame or a photo, and shows the label, confidence and time taken"], ["Confidence threshold", "A slider from 50% to 99%. Anything below it is marked Uncertain instead of being guessed"], ["Batch inspection", "Checks a whole folder, shows a summary and exports a CSV file"], ["Heatmap (Grad-CAM)", "Shows which part of the photo influenced the decision"], ["History", "Saves the time, label, confidence and speed of each check on the laptop"], ["Defect-rate trend", "Charts how the share of defective items changes over time"]]},
        {title: "Results", table: [["Test", "Result"], ["Original validation split, 129 photos", "128 correct, 99.2%"], ["Same split without copies, 98 photos", "97 correct, 99.0%"], ["Moldy slices in that set, 58 photos", "54 caught, 3 sent to a person, 1 missed"], ["Fresh slices in that set, 40 photos", "None wrongly rejected"]], text: ["Some photos appeared more than once in the dataset, so 31 validation photos had a copy or near copy in the training set. The 98-photo result leaves those out.", "An earlier batch run marked 343 of 352 moldy photos as defective. Most of those photos were also used for training, so I don’t count it as an independent test."]},
        {title: "Getting it ready for Snapdragon", list: ["Exported the model to ONNX as one file, with a fixed photo size of 224 × 224.", "Sent it to Qualcomm AI Hub to compile for a Snapdragon X Elite laptop. The job finished with the status Results Ready.", "The app’s menu lists both CPU and NPU, but the NPU option is not connected yet. Every check runs on the CPU.", "My laptop has no Snapdragon chip, so the NPU version is compiled but not run."]},
        {title: "Report corrections", table: [["The report says", "The project files show"], ["359 fresh and 290 moldy photos", "297 fresh and 352 moldy. The total of 649 is right"], ["The 352-photo batch was independent of the training data", "All 352 photos are in the project’s own dataset"], ["The model was quantized", "It was compiled for Snapdragon, not quantized"]], text: ["I checked the project again after submitting the report. This page uses the corrected facts."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["CNN", "Convolutional neural network: a model that learns patterns in images"], ["MobileNetV2", "A small CNN designed for phones and laptops"], ["Transfer learning", "Starting from a model that already knows general images, then teaching it a new task"], ["ONNX", "Open Neural Network Exchange: a common file format for models"], ["NPU", "Neural processing unit: a chip part made for running AI models"], ["Grad-CAM", "A heatmap of the image areas that influenced the decision"], ["Validation set", "Photos kept aside to check the model during training"], ["Epoch", "One full pass through the training photos"], ["Precision and recall", "Precision: how often a “defective” call is right. Recall: how many moldy slices were found"], ["Quantization", "Storing a model in smaller numbers so it runs faster. Not done here yet"]]},
        {title: "Check the work", files: [["Project report", "Method, results and limits", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/SmartQC_Project_Report.pdf"], ["train.py", "Data split, model and training settings", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/train.py"], ["eval_metrics.py", "Reproduces the 129-photo validation result", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/eval_metrics.py"], ["smartqc_main.py", "The desktop app", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_main.py"], ["Batch results", "Result and confidence for all 352 photos", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_batch_results.csv"], ["Sample photo", "Also in the training photos, so it shows how the demo works, not how accurate it is. By Vincent van Zeijst, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Slice_of_bread_with_mould_%281%29.jpg"]]}
      ],
      media: [
        ["media/smartqc_result.jpg", "The app marks a moldy slice as defective and logs each inspection"],
        ["media/smartqc_heatmap_app.jpg", "Heatmap beside the inspected photo"],
        ["media/smartqc_web_demo.jpg", "The web demo after checking the sample photo"],
        ["media/moldy_bread_slice.jpg", "Sample photo to try in the web demo. By Vincent van Zeijst, CC BY-SA 4.0, resized"],
        ["media/confusion_matrix.jpg", "Confusion matrix on 129 validation images"],
        ["media/roc_curve.jpg", "ROC curve on the validation set"],
        ["media/smartqc_training.jpg", "Training log over 12 epochs"], ["media/smartqc_aihub.png", "Qualcomm AI Hub: the compile job for Snapdragon X Elite, finished"],
        ["media/smartqc_video.mp4", "Project demo, 2 min 48 s", "media/smartqc_video_cover.jpg"]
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
      facts: [["138", "tasks: 41 activities and 97 subtasks"], ["604", "person-hours estimated"], ["21", "KPIs: 13 leading and 8 lagging"]],
      brief: [
        ["Problem", "A robot had to track moving objects, then grasp them. Many teams and outside vendors had to work in the right order."],
        ["What I did", "Turned the brief into a full program plan: work breakdown, dependencies, effort, risks, KPIs and review gates."],
        ["Outcome", "A plan of nine workstreams and 604 estimated hours, documented in Asana, Excel and a report."],
        ["Main limit", "It is a planning exercise. The robot was not built, and no dates or owners are assigned yet."]
      ],
      short: "CynLr gave me a robotics brief: follow moving objects on a conveyor, then pick them up. I did not build the robot. I planned the program: 138 tasks, 604 estimated hours, the risks, and the points where the team decides to go on or stop.",
      story: [
        ["The problem", ["A robot must follow a moving object and then pick it up.", "It needs robotics, vision, software, mechanical, electronics, purchasing and outside suppliers. If they work in the wrong order, time and money are lost.", "My job was the plan, not the robot."]],
        ["The basic idea", ["To pick up a moving object, the robot must first know where it is. So tracking comes before grasping.", "To track well, the camera must measure positions correctly. So calibration comes before tracking.", "The order of the plan comes from this."]],
        ["What I decided, and why", ["Two phases: first follow the object, then grasp it.", "A review in between, because grasping needs 192 hours and should not start on weak tracking."]],
        ["How I built the plan", ["I broke the work down until each piece was small enough to give to one role: 9 workstreams, 41 activities and 97 subtasks.", "I marked what has to wait for what.", "I estimated hours for 31 pieces of work, by the skill needed. The total is 604 hours."]],
        ["What can go wrong", ["Imported parts come late: do other work first, look for a substitute and raise it at the review.", "Tracking is not good enough: stay in Phase 1, find the cause and test again.", "A team is blocked: name the problem, find who is responsible, judge the delay, then fix or escalate.", "Safety: check emergency stop, safe zones and movement limits before full testing."]],
        ["How we would know it is working", ["21 measures. 13 warn early, such as open blockers. 8 show the final result, such as grasping success.", "Early ones matter more day to day, because there is still time to act."]],
        ["What is missing", ["Owners, dates and target numbers, because these need the real team.", "The hours are first estimates. I would check them with each team lead."]],
        ["What I learned", ["Prove the risky basic step before spending on the next one."]]
      ],
      sections: [
        {title: "How I approached it", flow: [["Split into phases", "Track first, then track and grasp"], ["Break down the work", "9 workstreams, 138 tasks"], ["Map dependencies", "Inside the project and outside it"], ["Estimate effort", "31 sub-activities, matched to skills"], ["Set risks and KPIs", "What could slip, and how we would know"], ["Add review gates", "Go, no-go or revise"]]},
        {title: "Program structure", table: [["Workstream", "Purpose"], ["Phase 1: track moving objects", "Show tracking with a robot, camera and conveyor"], ["Phase 2: track and grasp", "Add grasping, a gripper and a moving robot base"], ["Hardware and integration", "Bring the robot, conveyor and camera together safely"], ["Testing and validation", "Define test cases, run them and record performance"], ["External dependencies", "Vendors, imported parts and robot support"], ["Risks and decisions", "Record risks, constraints and decisions"], ["Program management", "Milestones, blockers and coordination"], ["Resource and effort planning", "Skills and hours for each activity"], ["Final review", "Results, findings and handover"]]},
        {title: "Estimated effort by workstream", bars: [["Phase 2: track and grasp", 192], ["Phase 1: track moving objects", 124], ["Hardware and integration", 80], ["Testing and validation", 64], ["External dependencies", 52], ["Program management", 40], ["Final review", 36], ["Risks and decisions", 16]], barUnit: "hours", text: ["Phase 2 carries almost a third of the effort, so the plan puts a review before it. Money and time go into grasping only after tracking is shown to work."]},
        {title: "Phase 1, step by step", table: [["Step", "Who and how long"], ["1. Define the experiment", "Program manager, 4 hours"], ["2. Check robot and conveyor are available", "Robotics engineer, 4 hours"], ["3. Set up the camera and sensing", "Vision engineer, 12 hours"], ["4. Calibrate camera and positions", "Vision engineer, 16 hours"], ["5. Develop object tracking", "Vision and ML engineer, 40 hours"], ["6. Connect tracking to the robot", "Robotics and software engineer, 24 hours"], ["7. Run tracking experiments", "Robotics and vision team, 24 hours"], ["8. Analyze results and hold the review", "Go, no-go or revise"]], text: ["Each step unlocks the next. Calibration comes before tracking because a small position error there would affect everything after it."]},
        {title: "Phase 2, step by step", table: [["Step", "Who and how long"], ["1. Define the experiment", "Program manager, 4 hours"], ["2. Confirm the robot and its rail are available", "Robotics engineer, 4 hours"], ["3. Prepare the rail setup", "Robotics and mechanical engineer, 20 hours"], ["4. Connect the robot and rail", "Robotics engineer, 40 hours"], ["5. Develop track and grasp", "Robotics and ML engineer, 60 hours"], ["6. Add the gripper", "Mechanical and robotics engineer, 32 hours"], ["7. Run grasping experiments", "Robotics and vision team, 32 hours"], ["8. Check multi-robot use and hold the review", "Go, no-go or revise"]]},
        {title: "Main risks", table: [["Risk", "Planned action"], ["Simulation tools are limited, so some problems appear only on real hardware", "Use the tools available and write down what they can’t show"], ["Outside manufacturing partners run late", "Confirm hardware availability early"], ["Imported parts take longer than planned", "Track lead times and find alternatives"], ["Robot software libraries can’t coordinate robots in real time", "Check coordination needs before integration starts"], ["FANUC software access or support is limited", "Bring in FANUC support as soon as access blocks work"], ["Hardware and software don’t work together as expected", "Verify communication between all parts before end-to-end tests"], ["Tracking or grasping is not reliable enough", "Start with controlled experiments, then add harder objects and motion"]]},
        {title: "How progress would be measured", table: [["Area", "Example KPIs"], ["External dependencies", "Open blockers, average time to resolve one"], ["Research and development", "Milestones completed, integration defects resolved"], ["Infrastructure", "Robot, camera, conveyor and gripper readiness"], ["Testing", "Tracking, grasping and end-to-end success rates"], ["Delivery", "Milestones met, critical issues left at handover"]]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["PoC", "Proof of concept: a small build that shows an idea can work"], ["RTU", "Rail transfer unit: a rail that moves the robot, also called the seventh axis"], ["End-of-arm tooling", "The part on the robot’s hand, such as a gripper"], ["Calibration", "Making the camera, conveyor and robot agree on where things are"], ["KPI", "Key performance indicator: a number that shows progress"], ["Leading and lagging", "Leading numbers warn early. Lagging numbers show the final result"], ["Review gate", "A meeting that decides go, no-go or revise"], ["Person-hour", "One person working for one hour"]]},
        {title: "Check the work", files: [["Report", "The full plan in 12 pages", "https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/Report.pdf"], ["Asana export", "All tasks and subtasks", "https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/CynLr_EPM_PoC_Asana.xlsx"], ["Effort and KPI workbook", "Hours by activity, and all 21 KPIs", "https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/CynLr_EPM_PoC_Resource_Effort.xlsx"]]}
      ],
      media: [
        ["media/cynlr_dashboard.jpg", "Asana dashboard for all 138 tasks"],
        ["media/cynlr_phase1.jpg", "Phase 1 activities"],
        ["media/cynlr_phase2.jpg", "Phase 2 activities"],
        ["media/asana_overview.png", "The nine workstreams"],
        ["media/cynlr_dependencies.png", "External dependencies"],
        ["media/cynlr_effort.png", "Resource and effort planning"],
        ["media/cynlr_kpis.png", "Program management tasks, with the KPI and progress-balancing subtasks"]
      ]
    },
    {
      id: "product-space-growth",
      title: "Product Space Interview Growth Strategy",
      subtitle: "Product strategy proposal",
      type: "Product and program",
      summary: "A plan to turn interviews people watch once into something they come back to practice every week.",
      result: "3 bets, 5 experiments and a 90-day plan",
      info: [["Made for", "Product Space, as a candidate proposal"], ["When", "October 2026"], ["Methods", "Jobs-to-be-Done, RICE, North Star metric, A/B test design"]],
      links: [["Full proposal", GH + "Product-Space-Interview-Growth-Strategy/blob/main/Documentation.pdf"], ["Notes on GitHub", GH + "Product-Space-Interview-Growth-Strategy"]],
      facts: [["3", "bets, chosen because each can be tested in weeks"], ["5", "experiments with a ship or kill rule"], ["90", "days, from baseline to scale"]],
      steps: ["Watch", "Practice", "Track"],
      brief: [
        ["Problem", "Learners watch an interview once and don’t come back."],
        ["What I did", "Wrote a growth strategy: causes, target users, three bets, metrics, experiments and a 90-day plan."],
        ["Outcome", "A 7-page proposal with five experiments, each with a clear rule to ship or stop."],
        ["Main limit", "I had no access to the product or its data, so targets are hypotheses."]
      ],
      short: "This is a product strategy proposal for Product Space. People watch an interview video once and don’t come back. My plan turns each interview into practice: watch, answer the same question, compare, and track progress. I had no access to their data, so every idea is a small test.",
      story: [
        ["The problem", ["Learners watch an interview video once and don’t come back.", "Free interviews are everywhere, so making more videos won’t fix it."]],
        ["The basic idea", ["People return to something when it helps them move forward and they can see it.", "Watching feels useful, but it doesn’t show if you are improving. Practice does.", "So the interview should be the start of practice, not the end."]],
        ["Who I chose first", ["Final-year students and career switchers, because they have an interview coming and need to practice now."]],
        ["What I would build, and why", ["Practice first: answer the question the guest was asked, then compare. It has high impact and low effort.", "Interviews sorted by target role, because people look for their own goal.", "Verified guests and one fixed format, because people act only on advice they trust.", "A weekly release, because a fixed day builds a habit."]],
        ["How I would measure it", ["I count learners who come back in a later week, not views. Autoplay and clips raise views without any learning."]],
        ["How I would test it", ["Give the feature to one group and not to another. Otherwise I can’t tell if the feature worked or the people were already motivated.", "Keep the practice question if 20% start it and more people return within 7 days. If not, stop and try the next idea.", "90 days: measure first, then launch, then grow what works."]],
        ["What can go wrong", ["Few guests: start with past learners, and give each guest ready-made clips to share.", "Cost goes up: turn one recording into an interview, clips and practice questions."]],
        ["What is missing", ["I had no access to their data and have not interviewed learners. So the causes and targets are guesses to check in the first month."]],
        ["What I learned", ["Decide when to stop an idea before the test starts."]]
      ],
      sections: [
        {title: "The learner’s path", flow: [["Discover", "A shelf for the target role"], ["Watch", "A structured interview"], ["Practice", "Answer the same question"], ["Compare", "See the practitioner’s answer"], ["Track", "Progress and the next interview"], ["Ask", "Suggest a question for the next guest"]]},
        {title: "How ideas were ranked", table: [["Idea", "Decision"], ["Practice question after each interview", "Do first: high reach, high impact, low effort"], ["Shelf for the learner’s target role", "Do first: high reach, low effort"], ["Verified guest badge and summary card", "Do first: high impact, low effort"], ["Weekly series, clips and community questions", "Next"], ["Search pages for each company and question", "Later: high effort, low confidence"], ["Heavy gamification, AI-made interviews", "Not now"]], text: ["Ideas were scored high, medium or low on reach, impact, confidence and effort. The scores are my judgment, not measured data."]},
        {title: "Experiments", table: [["Test", "Ship if"], ["Practice prompt after an interview", "20% start practicing and 7-day return improves"], ["Role-based shelf", "Interview opens within 7 days rise 20%"], ["Verified badge and summary card", "Completion rises 10% or trust score rises 0.3"], ["Weekly release with reminder", "Week-4 retention improves 5 points over control"], ["Clip styles", "Keep the style with the best click-through"]]},
        {title: "Targets to test", table: [["Stage", "What is measured", "Target to test"], ["Discovery", "New users who open an interview in their first 7 days", "Up 30% in 60 days, after a baseline"], ["Activation", "People who watch at least 60%, and who start practicing", "40% watch, 25% practice"], ["Retention", "Interview users still active in week 4, compared with others", "1.5 times the rate of non-users"], ["Credibility", "Rating after each interview", "4.3 out of 5, with 80% rated 4 or more"], ["Loop health", "Questions sent in, sign-ups from clips, practice completed", "Rising every week"], ["Business", "Paid conversion and cost per weekly learner", "Conversion up, cost down"]], text: ["These are starting guesses, not results."]},
        {title: "Main risks", table: [["Risk", "Planned action"], ["Not enough guests", "Build a list from past learners and guests, and offer them visibility and ready-made clips"], ["Quality drops as more interviews are made", "Keep the quality check and the fixed format, and review ratings every month"], ["Views rise but learning does not", "Track returning learners and completed practice, not views"], ["Production costs more than it brings in", "Track the cost per weekly learner, and reuse each recording"], ["Free interviews reduce paid course sales", "Keep interviews open, but put feedback and progress tracking behind sign-up or a paid plan"]]},
        {title: "What I chose not to do", list: ["AI-generated interviews, because they risk trust before it is earned.", "Heavy gamification, before the core loop is proven.", "A paywall on everything, because it would hurt discovery."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["North Star metric", "The one number that best shows users are getting value"], ["RICE", "Reach, impact, confidence and effort: a way to rank ideas"], ["A/B test", "Show two versions to two groups and compare"], ["Holdout group", "Users who don’t get the change, used for a fair comparison"], ["Retention", "The share of users who come back"], ["Guardrail", "A number that must not get worse while another improves"], ["Jobs-to-be-Done", "Describing what a user is trying to get done"]]},
        {title: "Check the work", files: [["Full proposal", "7 pages, with the complete reasoning", "https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy/blob/main/Documentation.pdf"], ["Notes", "Short explanation of each section", "https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy"]]}
      ],
      media: [["media/product_space_summary.jpg", "Page 1: thesis, bets and likely causes"], ["media/product_space_loop.jpg", "Page 3: channels and the learner loop"], ["media/product_space_metrics.jpg", "Page 5: content loop and metrics"], ["media/product_space_experiments.jpg", "Page 6: priorities and experiments"], ["media/product_space_plan.jpg", "Page 7: 90-day plan, costs and risks"]]
    },
    {
      id: "nifty-50-prediction",
      thumb: "media/stock_thumb.jpg", // smaller picture for the homepage card
      title: "Stock Market Price Prediction & Analysis Using Python",
      subtitle: "Next-day NIFTY 50 forecasting with an LSTM",
      type: "AI and data",
      summary: "A model that predicts the next day’s NIFTY 50 closing price, and a clear look at where it falls short.",
      result: "1.62% average error, but only 52% of directions right",
      info: [["Made for", "Course project, sixth semester"], ["When", "March – May 2026"], ["Team", "2 students"], ["Tools", "Python, TensorFlow/Keras, Pandas, NumPy, scikit-learn, yfinance"]],
      links: [["Source code", GH + "Stock-Market-Price-Prediction-and-Analysis-Using-Python"]],
      facts: [["1.62%", "average price error (MAPE)"], ["52%", "of up or down moves called right"], ["274", "trading days in the test period"]],
      brief: [
        ["Problem", "Can a neural network use past prices to say something useful about tomorrow’s NIFTY 50 close?"],
        ["My part", "In a team of two, I collected the data, wrote the code, trained the LSTM and wrote the report."],
        ["Outcome", "1.62% average price error, but only 52% of up or down moves called right."],
        ["Main limit", "A simple guess, that tomorrow equals today, does better. So it should not be used for trading."]
      ],
      short: "We trained a model on six years of NIFTY 50 prices to predict the next day’s close. The average error was 1.62%, which looks good. But it got the direction right only 52% of the time, and simply guessing “same as today” does better. The real lesson was how to judge a model honestly.",
      story: [
        ["The question", ["Can a model learn tomorrow’s NIFTY 50 price from past prices alone?", "I worked in a team of two. I collected the data, wrote the code, trained the model and wrote the report."]],
        ["The basic idea", ["Prices come in order, so the order may hold a pattern.", "But tomorrow’s price is usually close to today’s. So a small error is easy to get, and it proves little.", "A useful model must beat the simplest guess: tomorrow equals today."]],
        ["What we chose, and why", ["An LSTM, because it reads data in order and can keep or forget what it saw.", "Only the closing price, to keep the first model simple.", "A split by date, because a random split would let the model see the future."]],
        ["How it works", ["We took 1,477 trading days, from 2019 to 2024, and scaled the prices from 0 to 1.", "The model reads 60 days and predicts the next one.", "It trained on the oldest 80% and was tested on the latest 274 days.", "To stop it from memorizing, we used dropout and stopped training when it no longer improved."]],
        ["The result", ["The average error was 1.62%, which looks good.", "But it got up or down right only 52% of the time, which is almost a coin toss."]],
        ["What it really means", ["Guessing “same as today” is off by only about 0.7%, so our model loses to it.", "I estimated this from the chart after the course.", "I would not trade with it, because 52% would not cover the costs."]],
        ["What was wrong", ["We scaled the prices using the full period, so a little of the future leaked in.", "We did not compare with simple models at the start."]],
        ["What I would do next", ["Predict the daily change, because then the model can’t score well by copying yesterday.", "Compare every version with the simple guess, over several time periods."]],
        ["What I learned", ["One good number can hide a weak model."]]
      ],
      sections: [
        {title: "How it works", flow: [["Collect", "1,477 trading days, 2019 to 2024"], ["Clean and add indicators", "1,428 days left"], ["Explore", "Trends, returns and correlation"], ["Make windows", "60 days in, next day out"], ["Train", "Oldest 80% of the data"], ["Test", "Most recent 20%"]]},
        {title: "Step by step", table: [["Step", "What was done"], ["1. Download", "1,477 trading days of NIFTY 50 prices, January 2019 to December 2024"], ["2. Clean", "Checked missing values and duplicates: none found"], ["3. Add indicators", "20- and 50-day averages, RSI, MACD and Bollinger Bands, leaving 1,428 days"], ["4. Scale", "Closing prices scaled to between 0 and 1"], ["5. Make windows", "Each example is 60 days of closing prices, and the answer is the next day"], ["6. Split by date", "1,094 older windows for training, 274 recent ones for testing"], ["7. Train", "Up to 50 passes, 32 windows at a time, stopping early when it no longer improves"], ["8. Measure", "Price error, R² and how often the direction was right"]]},
        {title: "Results", table: [["Measure", "Test period"], ["Average percentage error (MAPE)", "1.62%"], ["Average error", "383 points"], ["RMSE", "458 points"], ["R²", "0.91"], ["Direction called right", "52%"]], text: ["The predicted line follows the real one closely, so the error looks small. But tomorrow’s price is usually near today’s, and 52% on direction is close to a coin toss."]},
        {title: "Compared with the simplest guess", table: [["Method", "Average error"], ["Our LSTM", "1.62%"], ["Guess that tomorrow equals today", "About 0.7%"]], text: ["The simple guess has less than half the error. I added this check after the course. I estimated the 0.7% from the test chart in the notebook, so it is close but not exact.", "The chart shows why. The predicted line is smooth, reacts late and stays below the real price on most days."]},
        {title: "The network, in full", table: [["Layer", "What it does", "Values it learns"], ["LSTM, 128 units", "Reads the 60 days in order", "66,560"], ["Dropout, 20%", "Turns off random units so it can’t memorize", "0"], ["LSTM, 64 units", "Turns the sequence into one summary", "49,408"], ["Dropout, 20%", "Same as above", "0"], ["Dense, 32 units", "Combines the summary", "2,080"], ["Dense, 1 unit", "Gives the predicted price", "33"]], text: ["118,081 values in total, learned from 1,094 examples."]},
        {title: "Limits", list: ["The model does not beat the simplest guess, that tomorrow equals today.", "Prices were scaled using the full period before splitting, which gives the model a small hint about the future.", "The sector chart uses figures typed in by hand, not calculated from the data, so I don’t count it as a result.", "The direction score compares changes in the predicted line with changes in the real one. A stricter test would compare each prediction with today’s real price.", "The saved training log and the loss chart come from different runs. It needs one clean run from start to end.", "The report has some figures that differ from the notebook. This page uses the notebook.", "One index and one test period are not enough to generalize."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["NIFTY 50", "An index of 50 large companies on India’s National Stock Exchange"], ["LSTM", "Long short-term memory: a neural network for data in sequence"], ["MAPE", "Mean absolute percentage error: the average error as a percentage"], ["RMSE", "Root mean squared error: an average error that punishes big misses more"], ["R²", "How much of the movement the model explains, where 1 is perfect"], ["Baseline", "The simplest guess a model has to beat"], ["Data leakage", "When information from the test period slips into training"]]},
        {title: "Check the work", files: [["Notebook", "All code and outputs, start to finish", "https://github.com/samaythakur/Stock-Market-Price-Prediction-and-Analysis-Using-Python/blob/main/Demonstration.ipynb"], ["Report", "Written course report", "https://github.com/samaythakur/Stock-Market-Price-Prediction-and-Analysis-Using-Python/blob/main/Report%20%26%20PPT/Report.pdf"]]}
      ],
      media: [["media/result.jpg", "Actual and predicted price, with training loss"], ["media/image2.jpg", "Moving averages and Bollinger Bands. The sector chart uses hand-entered figures"], ["media/image1.jpg", "Feature correlation and daily returns"]]
    },
    {
      id: "thermal-power-plant-plc",
      thumb: "media/plc_ladder_1.png",
      title: "Automation of Thermal Power Plant Using PLC Ladder Logic",
      subtitle: "Safe startup and shutdown sequence",
      type: "Automation",
      summary: "A PLC program that starts nine power plant machines in a safe order from one button, and stops them all with another.",
      result: "9 machines started in sequence, 5 seconds apart",
      info: [["Made for", "Course project, sixth semester"], ["When", "2025–26"], ["Team", "3 students"], ["Tools", "Allen-Bradley CompactLogix, Studio 5000, ladder logic"]],
      links: [["Files on GitHub", GH + "Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic"], ["Report", GH + "Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic/blob/main/Report/Report.pdf"]],
      facts: [["9", "machines, from draft fan to ash pump"], ["8", "timers of 5 seconds between stages"], ["19", "rungs of ladder logic"]],
      brief: [
        ["Problem", "Power plant machines must start in a strict order. Starting them by hand invites mistakes."],
        ["My part", "In a team of three, I planned the machine order, wrote the ladder logic, tested it and wrote the report."],
        ["Outcome", "19 rungs of logic, with a 5-second wait between machines, documented in a report."],
        ["Main limit", "It moves on after a set time, without checking sensors."]
      ],
      short: "We wrote a program for an industrial controller (PLC) that starts nine power plant machines in a safe order from one button. It waits 5 seconds between machines, and one Stop button turns everything off. It is a course project and was not connected to a real plant.",
      story: [
        ["The problem", ["Power plant machines must start in the right order. If the burner lights before air moves, fuel and gases can collect, which is dangerous.", "A person can forget a step, so the order should be in a program.", "I worked in a team of three. I planned the order, wrote the ladder logic, tested it and wrote the report."]],
        ["The basic idea", ["A plant burns fuel to make steam, and steam turns a turbine to make electricity.", "Fire needs air first, steam needs fire first, and the generator needs steam first.", "So each machine depends on the one before it. That gives the order."]],
        ["What we chose, and why", ["A PLC, because it is built for heat, dust and vibration, and repeats the same order every time.", "One control relay for the whole plant, so one Stop turns everything off.", "A 5-second wait between machines, because it is simple to test and explain."]],
        ["How it works", ["Press Start: the relay switches on and keeps itself on.", "The first fan starts, and its timer runs for 5 seconds. Then the next machine starts.", "The order is two fans, burner, boiler heater, steam valve, generator, cooling pump, conveyor and ash pump.", "Press Stop: the relay switches off, all nine stop and the timers reset."]],
        ["The result", ["19 rungs of logic and 8 timers. A full startup takes about 40 seconds."]],
        ["What can go wrong", ["A machine fails to start: the program still moves on, because it checks time and not the machine.", "The Stop wire breaks: the program would not notice.", "The power goes: everything stays off until someone presses Start again, which is the safe way."]],
        ["What I would change", ["Add sensors, starting with airflow before the burner, because that mistake is the most dangerous.", "Wire Stop so that a broken wire also stops the plant.", "Start cooling before steam flows, and keep it on for longer when stopping."]],
        ["What is missing", ["It is a course project and was not connected to a real plant."]],
        ["What I learned", ["A timer shows that time has passed, not that a machine is ready."]]
      ],
      sections: [
        {title: "Startup sequence", flow: [["Induced draft fan", "Gets air moving"], ["Forced draft fan", "Feeds air to the furnace"], ["Burner", "Lights the fuel"], ["Boiler heater", "Makes steam"], ["Steam valve", "Lets steam through"], ["Generator", "Produces power"], ["Cooling pump", "Cools the steam"], ["Conveyor", "Keeps fuel coming"], ["Ash pump", "Clears the waste"]]},
        {title: "What happens, second by second", table: [["Time after Start", "What switches on", "Timer that starts"], ["0 s", "Induced draft fan", "Timer 1"], ["5 s", "Forced draft fan", "Timer 2"], ["10 s", "Burner", "Timer 3"], ["15 s", "Boiler heater", "Timer 4"], ["20 s", "Steam valve", "Timer 5"], ["25 s", "Generator", "Timer 7"], ["30 s", "Cooling pump", "Timer 8"], ["35 s", "Conveyor", "Timer 9"], ["40 s", "Ash pump", "None, startup is complete"]]},
        {title: "Rung by rung", table: [["Rungs", "What they do"], ["0", "Start and Stop buttons, with a latch that keeps the control relay on"], ["1 and 2", "Induced draft fan on, then timer 1 starts"], ["3 and 4", "Forced draft fan on, then timer 2"], ["5 and 6", "Burner on, then timer 3"], ["7 and 8", "Boiler heater on, then timer 4"], ["9 and 10", "Steam valve opens, then timer 5"], ["11 and 12", "Generator on, then timer 7"], ["13 and 14", "Cooling pump on, then timer 8"], ["15 and 16", "Conveyor on, then timer 9"], ["17", "Ash pump on, the last machine"], ["18", "Resets timer 1 when the control relay is off"]], text: ["Timer names skip number 6, so there are eight timers. The report describes a turbine stage as well, but the final program doesn’t have a separate output for it."]},
        {title: "What happens on Stop", list: ["The control relay switches off.", "Every machine rung checks that relay, so all nine outputs go off together.", "All the timers go back to zero.", "The next Start begins from the first fan again.", "After a power cut, the plant also stays off until Start is pressed."]},
        {title: "Limits", list: ["Stages advance on time alone. A real plant would also check pressure, flow and temperature.", "There is no fault handling if a machine fails to start. The program checks its own output signals, not the machines.", "If the wire to the Stop button breaks, the program can’t tell. Real plants wire Stop so that a broken wire also stops the plant, and add a separate emergency stop.", "The order is simplified. In a real plant, cooling water runs before steam reaches the turbine, and the coal supply is ready before the burner needs it.", "Some rung numbers and addresses in the report’s text differ from its ladder diagrams. This page follows the diagrams.", "It is a course project and was not connected to a real plant."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["PLC", "Programmable logic controller: a tough computer that runs machines"], ["Ladder logic", "A programming style that looks like an electrical relay diagram"], ["Rung", "One line of ladder logic: a condition and an action"], ["TON", "On-delay timer: waits a set time, then signals done"], ["Latch, or seal-in", "A path that keeps a signal on after the button is released"], ["Induced and forced draft fans", "One pulls gases out of the furnace, the other pushes fresh air in"], ["Interlock", "A rule that blocks an action until it is safe"], ["Normally closed button", "A button that sends a signal until it is pressed"]]},
        {title: "Check the work", files: [["Report", "Every rung, timer and address", "https://github.com/samaythakur/Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic/blob/main/Report/Report.pdf"], ["Repository", "Report and walkthrough video", "https://github.com/samaythakur/Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic"]]}
      ],
      media: [["media/plc_sequence.png", "Startup sequence"], ["media/plc_ladder_1.png", "Ladder logic, rungs 0 to 7"], ["media/plc_ladder_2.png", "Ladder logic, rungs 8 to 18"], ["media/plc_video.mp4", "Walkthrough of the program, 3 min 35 s", "media/plc_video_cover.jpg"]]
    },
    {
      id: "bread-quality-indicator",
      title: "AI-Based Bread Quality Indicator System",
      subtitle: "Gas sensing and camera AI on low-cost hardware",
      type: "Hardware",
      summary: "A gas sensor and a small camera that work together to catch spoiled bread and raise an alert.",
      result: "Working prototype with light, buzzer and web alerts",
      info: [["Made for", "Mini project, sixth semester"], ["When", "June 2026"], ["Team", "4 students"], ["Tools", "ESP32-CAM, MQ-135, Arduino IDE, Python, TensorFlow/Keras, MobileNetV2, Flask"]],
      links: [["Source code", GH + "AI-Based-Bread-Quality-Indicator-System"]],
      facts: [["2", "signals combined: gas and image"], ["5 s", "between image checks"], ["3", "alerts: LED, buzzer and dashboard"]],
      brief: [
        ["Problem", "A camera sees mold only once it is visible. A gas sensor can react to spoilage but can’t see it."],
        ["My part", "In a team of four, I shared the wiring, trained the image model, made the web page and wrote the report."],
        ["Outcome", "A working prototype that raises a light, a buzzer and a web alert."],
        ["Main limit", "We did not measure how often the whole system is right."]
      ],
      short: "A small, low-cost device that warns you when bread is going bad. A gas sensor smells for spoilage and a camera looks for mold. It worked as a prototype with a light, a buzzer and a web page, but we did not measure how often it is right.",
      story: [
        ["The problem", ["Bread can start to spoil before you can see it.", "We wanted a small, low-cost device that gives a warning.", "I worked in a team of four. I shared the wiring, trained the image model, made the web page and wrote the report."]],
        ["The basic idea", ["Spoiling food gives off gases, and later mold becomes visible.", "These are two different signs. A gas sensor can catch one, and a camera can catch the other.", "So using both covers more cases than using one."]],
        ["What we chose, and why", ["An MQ-135 gas sensor and an ESP32-CAM, because they are small and low-cost.", "The gas check runs on the board, so the alarm works even without Wi-Fi.", "The image model runs on a laptop, because the board has too little memory for it."]],
        ["How it works", ["The board reads the gas sensor. If it finds gas, the red light and buzzer switch on.", "Every 5 seconds, it sends a photo to the laptop, and the model says fresh or moldy.", "The web page says “spoiled” if either one finds a problem, because missing bad food is worse than a false alarm."]],
        ["The result", ["It worked as a prototype in real time and raised alerts on spoiled samples in our demos.", "We did not measure its accuracy, so I can’t give a number."]],
        ["Where it can fail", ["Other smells in the room can cause a false alarm.", "If the camera finds mold but there is no gas, the buzzer stays silent. Only the web page shows it.", "If the Wi-Fi drops, the image check stops, but the gas alarm still works."]],
        ["What I would do next", ["Test a fixed set of fresh and spoiled samples, and count the mistakes.", "Connect the camera result to the buzzer, and calibrate the gas sensor for the room.", "I took the image side further in SmartQC, where I measured the results."]],
        ["What I learned", ["A demo shows that something can work. Only measuring shows how often."]]
      ],
      sections: [
        {title: "How it works", flow: [["Sense", "The MQ-135 checks for spoilage gases"], ["Capture", "The ESP32-CAM takes a photo every 5 seconds"], ["Classify", "A laptop labels it fresh or moldy"], ["Decide", "The dashboard says spoiled if either signal does"], ["Alert", "Gas triggers the red LED and buzzer. Both signals show on the dashboard"]]},
        {title: "Step by step", table: [["Step", "What happens"], ["1. Gas check", "The MQ-135 board gives a yes or no signal, read about ten times a second when there is no alert"], ["2. Local alert", "Yes switches on the red LED and buzzer. No keeps the green LED on"], ["3. Photo", "Every 5 seconds, the ESP32-CAM sends a photo to the laptop over Wi-Fi"], ["4. Prepare", "The laptop resizes it to 128 × 128"], ["5. Classify", "MobileNetV2 gives a mold score from 0 to 1. Above 0.25 counts as moldy"], ["6. Reply", "The laptop returns fresh or moldy, with a confidence"], ["7. Dashboard", "The web page asks the board for both results every 2 seconds and shows live video"]], text: ["The mold limit is 0.25 instead of 0.5, so the system leans toward catching mold and accepts more false alarms."]},
        {title: "Limits", list: ["Overall accuracy was not measured, only shown in demos.", "The light and buzzer respond to the gas sensor only. Mold seen by the camera shows on the dashboard but doesn’t sound the buzzer.", "While the board waits for the laptop’s answer, it can’t check the gas sensor.", "The gas sensor gives a yes or no signal, so it can’t show how spoiled the bread is.", "Image results depend on lighting and camera position."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["ESP32-CAM", "A small, low-cost board with Wi-Fi and a camera"], ["MQ-135", "A gas sensor that reacts to gases such as ammonia"], ["Flask", "A small Python tool for building web servers"], ["HTTP POST", "A way for one device to send data to another over a network"], ["Frozen layers", "Parts of a pretrained model that are left unchanged during training"], ["GPIO", "General-purpose input/output: pins that read or switch things"]]},
        {title: "Check the work", files: [["Report", "Design, wiring and code", "https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System/blob/main/Report%20%26%20PPT/Report.pdf"], ["Image model and server", "Training code and Flask server", "https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System/blob/main/Software%20Implementation/Bread%20CNN%20Code.py"], ["Repository", "Dataset, hardware photos and demo videos", "https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System"]]}
      ],
      media: [["media/bread-quality-indicator.jpg", "The full setup on the test board"], ["media/at_work.jpg", "Holding the camera while wiring the prototype"], ["media/bread_camera.jpg", "ESP32-CAM module"], ["media/bread_gas_sensor.jpg", "MQ-135 gas sensor"], ["media/bread_video.mp4", "Dashboard demo, 10 s", "media/bread_video_cover.jpg"]]
    },
    {
      id: "water-level-control",
      title: "Automatic Water Level Control System",
      subtitle: "Embedded sensing and pump control",
      type: "Hardware",
      summary: "An Arduino that measures a tank without touching the water and switches the pump by itself.",
      result: "Pump switches on and off with no one watching",
      info: [["Made for", "CPS & IoT internship, MSRIT"], ["When", "August 2024"], ["Team", "4 students"], ["Tools", "Arduino Uno, ultrasonic sensor, small pump, C/C++"]],
      links: [["Files on GitHub", GH + "Automatic-Water-Level-Control-System"], ["Report", GH + "Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf"]],
      facts: [["No contact", "between the sensor and the water"], ["2", "thresholds decide when the pump runs"], ["Automatic", "pump switching, with no one watching"]],
      brief: [
        ["Problem", "Tanks overflow when someone forgets to switch off the pump."],
        ["My part", "In a team of four, I wrote the Arduino code and the report, and shared the wiring and testing."],
        ["Outcome", "A bench prototype that reacts to “full” and “empty” distances."],
        ["Main limit", "It was tested on a bench, not on a real tank."]
      ],
      short: "An Arduino measures how full a tank is using sound, and controls the pump by itself. At 20 cm from the sensor the tank counts as full, and at 50 cm it counts as empty. We tested it on a bench with a card in place of water, not on a real tank.",
      story: [
        ["The problem", ["People switch on the water pump and forget it. The tank overflows, and water is wasted.", "I worked in a team of four. I wrote the Arduino code and the report, and shared the wiring and testing."]],
        ["The basic idea", ["To control the pump, we need to know only one thing: how far the water is from the top.", "Sound travels at a known speed. So if we time an echo, we know the distance.", "A short distance means a full tank, and a long distance means an empty one."]],
        ["What we chose, and why", ["An ultrasonic sensor, because it measures from above and doesn’t touch the water, so there is less rust and dirt.", "An Arduino, because the job is small: read one sensor and switch a few signals.", "Two limits, not one. With one, small waves would switch the pump on and off again and again."]],
        ["How it works", ["The sensor sends a sound pulse, and the Arduino times the echo.", "Time × 0.01723 gives the distance in centimeters. For example, 1,160 microseconds is about 20 cm.", "20 cm or less means full: the code sends the signal to stop the pump.", "50 cm or more means empty: it sends the signal to run the pump. In between, nothing changes."]],
        ["The result", ["We tested the full and empty rules on a bench, with a card in place of water.", "We did not record readings, so I can’t give an accuracy number."]],
        ["Where it can fail", ["Sensors like this often can’t measure closer than 20 to 25 cm, so my “full” limit is too near.", "If the sensor is unplugged, the reading is probably 0. The code would think the tank is full and stop the pump, with no warning.", "If there is no water to pump, the pump would run dry."]],
        ["What I would do next", ["Move “full” to about 30 cm, use several readings and warn when no echo returns.", "Then test it on a real tank, with a backup float switch."]],
        ["What I learned", ["Check what the sensor can really measure before choosing the limits."]]
      ],
      sections: [
        {title: "How it works", flow: [["Measure", "The sensor sends a sound pulse and times the echo"], ["Calculate", "The Arduino turns that time into a water level"], ["Compare", "The level is checked against two thresholds"], ["Switch", "The pump turns on or off"], ["Repeat", "The level is checked continuously"]]},
        {title: "The three zones", table: [["Distance to the water", "Meaning", "What the code does"], ["20 cm or less", "Tank is full", "Prints “tank is full”, sends the stop signals and sounds a 2-second tone"], ["Between 20 and 50 cm", "In between", "Changes nothing, so the last state stays"], ["50 cm or more", "Tank is empty", "Prints “tank is empty”, sends the run signals and sounds a 1-second tone"]]},
        {title: "A worked example", list: ["The echo takes 1,160 microseconds.", "Distance = 1,160 × 0.01723 = about 20 cm.", "20 cm or less means full, so the pump switches off."]},
        {title: "Pins used, in full", even: true, table: [["Arduino pin", "Used for", "Tank full", "Tank empty"], ["2", "Starts the sound pulse", "Same", "Same"], ["3", "Hears the echo", "Same", "Same"], ["5", "Buzzer", "2-second tone", "1-second tone"], ["7", "Output signal", "On", "Off"], ["8", "Output signal", "On", "Off"], ["9", "Output signal", "On", "On"]], text: ["Read from the code shown in the demo video. The code repeats after a 10-millisecond pause."]},
        {title: "Limits", list: ["The recorded test used a card, not water, and readings were not logged. So accuracy can’t be stated.", "“Full” is set at 20 cm, but waterproof sensors of this type often can’t measure closer than 20 to 25 cm. The limit is too near the edge of what the sensor can see.", "If no echo comes back, the reading is probably 0, which the code would treat as full. That stops the pump, which is the safer mistake, but nobody is warned.", "Each decision uses one reading, so one bad echo can switch the pump.", "The speed of sound changes with temperature. A 10 °C change moves the reading by about 2%.", "The buzzer tone is set to 29 Hz, but Arduino’s tone function starts at 31 Hz.", "There is no separate sensor on the supply side to detect a dry source.", "The report also describes overflow backup, dry-run protection and online monitoring. Those are ideas for later and were not built."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["CPS", "Cyber-physical system: software that senses and controls real things"], ["IoT", "Internet of Things: everyday devices connected to a network"], ["Arduino Uno", "A simple board that runs one small program again and again"], ["Ultrasonic", "Sound too high for people to hear"], ["Hysteresis", "Using separate on and off points so a switch doesn’t flicker"], ["Dry running", "A pump running with no water, which can damage it"], ["Blind zone", "The space right in front of a sensor where it can’t measure"]]},
        {title: "Check the work", files: [["Report", "Components, working principle and safety", "https://github.com/samaythakur/Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf"], ["Repository", "Hardware photos and the demo video that shows the code", "https://github.com/samaythakur/Automatic-Water-Level-Control-System"]]}
      ],
      media: [["media/water-level-control.jpg", "Arduino, sensor and pump on the bench"], ["media/water_code.jpg", "The Arduino code: full at 20 cm or less, empty at 50 cm or more"], ["media/water_test.jpg", "Bench test with a card standing in for the water"], ["media/water_video.mp4", "Bench test video, 43 s", "media/water_video_cover.jpg"]]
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
      brief: [
        ["Goal", "Learn how desktop interfaces respond to clicks."],
        ["What I did", "Built a two-player game with win and draw detection in Python."],
        ["Outcome", "A working game in one short file."],
        ["Main limit", "It has no computer opponent."]
      ],
      short: "A two-player X and O game for the desktop, written in Python. I made it to learn how apps respond to clicks. It finds wins and draws and then starts again. There is no computer opponent.",
      story: [
        ["Why I made it", ["To learn how a desktop app reacts when someone clicks."]],
        ["The basic idea", ["The game is only nine squares, and each one is empty, X or O.", "So the program needs to remember nine values and whose turn it is. The screen only shows them."]],
        ["What I chose, and why", ["Python with Tkinter, because it comes with Python and makes simple windows and buttons.", "I kept the game data separate from the buttons, so the rules are easy to check."]],
        ["How it works", ["A player clicks a square. If it is already filled, the click is ignored.", "The program saves the move, draws it and checks 8 lines: 3 rows, 3 columns and 2 diagonals.", "It checks for a win before a draw, because the last move can fill the board and win at the same time."]],
        ["What I would add", ["A computer opponent, a score, and automatic tests for wins and draws."]]
      ],
      sections: [
        {title: "How it works", flow: [["Click", "A player picks a square"], ["Validate", "Filled squares are ignored"], ["Update", "The move is saved and drawn"], ["Check", "Rows, columns, diagonals, then a draw"], ["Continue", "Switch player, or show the result and reset"]]},
        {title: "Check the work", files: [["Source code", "The full game in one file", "https://github.com/samaythakur/Tic-Tac-Toe/blob/main/Software%20Implementation/Tic%20Tac%20Toe.py"]]}
      ],
      media: [["media/tic_tac_toe.png", "The game in progress"]]
    }
  ],

  // [dates, title, place, note]
  experience: [
    ["Aug 2024", "CPS & IoT intern", "Intra-institutional internship, MSRIT", "Built and tested an automatic water level control system in a team of four, using Arduino and an ultrasonic sensor. I wrote the C++ code."]
  ],
  education: [
    ["Oct 2023 – May 2027", "B.E. in Electronics & Instrumentation Engineering", "M.S. Ramaiah Institute of Technology, Bengaluru", "CGPA 7.25 up to the 6th semester\nSGPA 7.95 in the 6th semester"],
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
