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
  "brief" is the short review box at the top of the project page.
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
      sections: [
        {title: "In simple words", text: ["Small food makers usually check their products by eye. People get tired and miss things. Machines that do this are expensive, and online AI services need your photos sent to someone else’s computer.", "So I built SmartQC, an app that runs on a normal laptop with no internet. You show it a photo of bread, and it says good or defective. It also shows which part of the photo made it decide.", "If it isn’t sure, it says so and leaves the decision to a person. On 98 photos it had not trained on, it made one mistake. Next, I would test it on fresh photos from a real kitchen."]},
        {title: "Problem", text: ["Checking food by eye is slow and depends on attention. Industrial inspection hardware is out of reach for small producers. Cloud AI adds delay, a cost for every scan, and production photos leaving the site.", "The goal was a tool that runs fully on a laptop the business might already own."]},
        {title: "What success looked like", list: ["Tell good bread from moldy bread reliably.", "Work with no internet connection.", "Show why it made each decision.", "Handle a whole folder of photos, not just one."]},
        {title: "How it works", flow: [["Capture", "Webcam frame or uploaded photo"], ["Prepare", "Resize to 224 × 224 and normalize"], ["Classify", "MobileNetV2 model through ONNX Runtime"], ["Check confidence", "Below 70% is marked uncertain"], ["Show and log", "Result, heatmap and saved history"]]},
        {title: "How I built it", list: ["Data: 649 labeled photos, 297 fresh and 352 moldy, split 80/20 with a fixed random seed.", "Training: fine-tuned an ImageNet-trained MobileNetV2 for 12 epochs with Adam, using small flips, rotations and color changes. Kept the best epoch.", "Export: converted the model to ONNX and compiled it for Snapdragon X Elite with Qualcomm AI Hub.", "App: built the PyQt5 desktop app with live inspection, batch mode, CSV export, and history stored in SQLite."]},
        {title: "Step by step", table: [["Step", "What was done"], ["1. Collect", "649 labeled photos in two folders: 297 fresh, 352 moldy"], ["2. Split", "520 for training and 129 for validation, with a fixed random seed of 42"], ["3. Prepare", "Resize to 224 × 224 and normalize colors the way the pretrained model expects"], ["4. Vary", "Small random flips, 10° rotations, and brightness and contrast changes, on training photos only"], ["5. Train", "12 passes, 16 photos at a time, Adam optimizer, learning rate 0.0001"], ["6. Choose", "Kept the version with the best validation accuracy"], ["7. Export", "Converted from PyTorch to ONNX so it runs without the training code"], ["8. Compile", "Compiled for Snapdragon X Elite in Qualcomm AI Hub"], ["9. Build the app", "Live view, uncertainty slider, heatmap, history, folder check and CSV export"], ["10. Check again", "Found repeated photos and measured without them"]]},
        {title: "Decisions and trade-offs", table: [["Decision", "Why"], ["MobileNetV2 instead of a larger model", "Small and fast enough for a laptop, and it needs less training data"], ["An uncertain result instead of a forced answer", "A wrong “good” is the costly mistake, so doubtful photos go to a person"], ["A heatmap for each result", "An operator can see what the model looked at before trusting it"], ["Everything stored locally", "No cost per scan, and photos never leave the site"]]},
        {title: "Results", table: [["Test", "Result"], ["Original validation split, 129 photos", "128 correct, 99.2%"], ["Same split without copies, 98 photos", "97 correct, 99.0%"], ["Moldy slices in that set, 58 photos", "54 caught, 3 sent to a person, 1 missed"], ["Fresh slices in that set, 40 photos", "None wrongly rejected"]], text: ["Some photos appeared more than once in the dataset, so 31 validation photos had a copy or near copy in the training set. The 98-photo result leaves those out.", "An earlier batch run marked 343 of 352 moldy photos as defective. Most of those photos were also used for training, so I don’t count it as an independent test."]},
        {title: "Limits", list: ["The validation photos were also used to pick the best epoch, so a fresh test set is still needed.", "The model compiled for the Snapdragon NPU, but every result here is from a laptop CPU.", "It knows only bread, and only good or defective."]},
        {title: "What I would do next", list: ["Remove duplicate photos before splitting, then collect a separate test set from a real kitchen or bakery.", "Run it on Snapdragon hardware and measure speed.", "Try it with a few food producers before adding more products."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["CNN", "Convolutional neural network: a model that learns patterns in images"], ["MobileNetV2", "A small CNN designed for phones and laptops"], ["Transfer learning", "Starting from a model that already knows general images, then teaching it a new task"], ["ONNX", "Open Neural Network Exchange: a common file format for models"], ["NPU", "Neural processing unit: a chip part made for running AI models"], ["Grad-CAM", "A heatmap of the image areas that influenced the decision"], ["Validation set", "Photos kept aside to check the model during training"]]},
        {title: "Takeaways", list: ["Check for repeated photos before splitting the data. Copies in both sets make a model look better than it is.", "A model that can say “I’m not sure” is more useful than one that always answers.", "Knowing which mistake costs more should shape the product. Here, passing moldy bread is worse than checking good bread twice."]},
        {title: "Questions you might have", qa: [["How do you know it didn’t just memorize the photos?", "I removed validation photos that had a copy in the training set and measured again. It got 97 of the remaining 98 right. A fully separate test set is still needed."], ["Why is the uncertainty limit 70%?", "It is a starting point, not a proven best value. The app has a slider from 50% to 99%, so each user can choose how careful it should be."], ["Why not use a cloud AI service?", "Photos would leave the site, each scan would cost money, and it would stop working without internet."], ["Did it run on a Snapdragon chip?", "The model compiled successfully for Snapdragon X Elite in Qualcomm AI Hub. The app itself has only run on a laptop CPU."], ["Has a real food producer used it?", "Not yet. It was built for a challenge, and testing with real users is the next step."]]},
        {title: "Check the work", files: [["Project report", "Method, results and limits", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/SmartQC_Project_Report.pdf"], ["train.py", "Data split, model and training settings", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/train.py"], ["eval_metrics.py", "Reproduces the 129-photo validation result", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/eval_metrics.py"], ["smartqc_main.py", "The desktop app", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_main.py"], ["Batch results", "Result and confidence for all 352 photos", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_batch_results.csv"], ["Sample photo", "Also in the training photos, so it shows how the demo works, not how accurate it is. By Vincent van Zeijst, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Slice_of_bread_with_mould_%281%29.jpg"]]}
      ],
      media: [
        ["media/smartqc_result.jpg", "The app marks a moldy slice as defective and logs each inspection"],
        ["media/smartqc_heatmap_app.jpg", "Heatmap beside the inspected photo"],
        ["media/smartqc_web_demo.jpg", "The web demo after checking the sample photo"],
        ["media/moldy_bread_slice.jpg", "Sample photo to try in the web demo. By Vincent van Zeijst, CC BY-SA 4.0, resized"],
        ["media/confusion_matrix.jpg", "Confusion matrix on 129 validation images"],
        ["media/roc_curve.jpg", "ROC curve on the validation set"],
        ["media/smartqc_training.jpg", "Training log over 12 epochs"],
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
      sections: [
        {title: "In simple words", text: ["Imagine a robot that must watch objects moving on a conveyor, follow them, and then pick them up. Many teams have to build it together: robotics, cameras, software, mechanical, electronics, purchasing and outside suppliers.", "The hard part is not only the technology. It is making sure everyone does the right work in the right order. I did not build the robot. I planned the program.", "I split it into two steps: first prove the robot can follow an object, then teach it to grasp. I broke that into 138 tasks, estimated 604 hours, listed the risks, and added a review where the team decides to go, stop or change the plan."]},
        {title: "Problem", text: ["The brief was a proof of concept for a robot that tracks moving objects and then grasps them. It needs robotics, vision, software, mechanical, electronics, procurement and outside vendors.", "My job was the program plan, not the robot: how the work would be organized, measured and delivered."]},
        {title: "Goal", list: ["Split the robot problem into phases, activities and subtasks a team can start on.", "Show what depends on what, inside the project and outside it.", "Estimate the people and hours needed.", "Name the risks early, with an action for each.", "Define how progress, testing and final delivery would be judged."]},
        {title: "How I approached it", flow: [["Split into phases", "Track first, then track and grasp"], ["Break down the work", "9 workstreams, 138 tasks"], ["Map dependencies", "Inside the project and outside it"], ["Estimate effort", "31 sub-activities, matched to skills"], ["Set risks and KPIs", "What could slip, and how we would know"], ["Add review gates", "Go, no-go or revise"]]},
        {title: "Program structure", table: [["Workstream", "Purpose"], ["Phase 1: track moving objects", "Show tracking with a robot, camera and conveyor"], ["Phase 2: track and grasp", "Add grasping, a gripper and a moving robot base"], ["Hardware and integration", "Bring the robot, conveyor and camera together safely"], ["Testing and validation", "Define test cases, run them and record performance"], ["External dependencies", "Vendors, imported parts and robot support"], ["Risks and decisions", "Record risks, constraints and decisions"], ["Program management", "Milestones, blockers and coordination"], ["Resource and effort planning", "Skills and hours for each activity"], ["Final review", "Results, findings and handover"]]},
        {title: "Estimated effort by workstream", bars: [["Phase 2: track and grasp", 192], ["Phase 1: track moving objects", 124], ["Hardware and integration", 80], ["Testing and validation", 64], ["External dependencies", 52], ["Program management", 40], ["Final review", 36], ["Risks and decisions", 16]], barUnit: "hours", text: ["Phase 2 carries almost a third of the effort, so the plan puts a review before it. Money and time go into grasping only after tracking is shown to work."]},
        {title: "Phase 1, step by step", table: [["Step", "Who and how long"], ["1. Define the experiment", "Program manager, 4 hours"], ["2. Check robot and conveyor are available", "Robotics engineer, 4 hours"], ["3. Set up the camera and sensing", "Vision engineer, 12 hours"], ["4. Calibrate camera and positions", "Vision engineer, 16 hours"], ["5. Develop object tracking", "Vision and ML engineer, 40 hours"], ["6. Connect tracking to the robot", "Robotics and software engineer, 24 hours"], ["7. Run tracking experiments", "Robotics and vision team, 24 hours"], ["8. Analyze results and hold the review", "Go, no-go or revise"]], text: ["Each step unlocks the next. Calibration comes before tracking because a small position error there would affect everything after it."]},
        {title: "Phase 2, step by step", table: [["Step", "Who and how long"], ["1. Define the experiment", "Program manager, 4 hours"], ["2. Confirm the robot and its rail are available", "Robotics engineer, 4 hours"], ["3. Prepare the rail setup", "Robotics and mechanical engineer, 20 hours"], ["4. Connect the robot and rail", "Robotics engineer, 40 hours"], ["5. Develop track and grasp", "Robotics and ML engineer, 60 hours"], ["6. Add the gripper", "Mechanical and robotics engineer, 32 hours"], ["7. Run grasping experiments", "Robotics and vision team, 32 hours"], ["8. Check multi-robot use and hold the review", "Go, no-go or revise"]]},
        {title: "Other work, step by step", table: [["Task", "Workstream", "Who", "Hours"], ["Integrate robot, conveyor, camera, and RTU", "Hardware and integration", "Robotics and electronics engineer", "40"], ["Verify end-to-end hardware communication", "Hardware and integration", "Electronics and software engineer", "24"], ["Validate system safety and operational readiness", "Hardware and integration", "Robotics and safety engineer", "16"], ["Define test cases and success criteria", "Testing and validation", "Program manager and technical leads", "8"], ["Execute end-to-end tracking and grasping tests", "Testing and validation", "Cross-functional team", "32"], ["Measure performance and document results", "Testing and validation", "Test and data engineer", "24"], ["Coordinate with hardware manufacturing partners", "External dependencies", "Program manager and external vendor", "12"], ["Track procurement of imported components", "External dependencies", "Procurement and finance team", "12"], ["Coordinate robot kinematic library support", "External dependencies", "Robotics and software engineer", "16"], ["Coordinate FANUC support", "External dependencies", "Robotics and vendor support", "12"], ["Review simulation and virtual validation limitations", "Risks and decisions", "Program manager and technical leads", "8"], ["Review procurement and manufacturing risks", "Risks and decisions", "Program manager and procurement", "8"], ["Weekly progress tracking and coordination", "Program management", "Program manager", "24"], ["Maintain risks, decisions, and dependencies", "Program management", "Program manager", "16"], ["Review overall PoC results", "Final review", "Program manager and technical leads", "8"], ["Document findings and recommendations", "Final review", "Program manager and technical leads", "12"], ["Prepare final demonstration and handover", "Final review", "Cross-functional team", "16"]]},
        {title: "Dependencies that set the order", list: ["Camera setup comes before calibration, and calibration before tracking development.", "Tracking works before it is connected to the robot.", "The Phase 1 review comes before Phase 2 work.", "Hardware integration comes before end-to-end testing.", "Outside the team: manufacturing partners, imported parts, robot software libraries and FANUC support."]},
        {title: "Blocked work: what happens", list: ["Name the activity that is stuck.", "Confirm which team, vendor or partner is responsible.", "Estimate what the delay does to the plan.", "Choose a fix or a fallback.", "Escalate it at the next program review if it is still open."]},
        {title: "How the teams work together", table: [["Discipline", "What it brings to the program"], ["Robotics", "Robot availability, integration, motion and grasping"], ["Computer vision and ML", "Object tracking and the vision work behind it"], ["Software", "Connecting tracking to the robot, and the interfaces between systems"], ["Mechanical", "The gripper and other end-of-arm tooling"], ["Electronics", "Hardware communication and system integration"], ["Procurement and finance", "Buying parts and following up on outside orders"], ["Program management", "Planning, dependencies, risks and reviews"], ["Outside vendors", "Manufacturing and technical support"]], text: ["Eight groups have to work toward one result. The plan makes their handoffs and dependencies visible instead of treating each group as separate work."]},
        {title: "What would be tested", list: ["Track an object moving on the conveyor.", "Track objects of different shapes, sizes and positions.", "Move the robot in step with the object.", "Grasp an object while it is moving.", "Repeat the trials to see if results hold.", "Check emergency stop, safe zones and movement limits before any experiment."]},
        {title: "Review points", list: ["Phase 1 experiment definition: is the test worth running?", "Phase 1 integration: does tracking reach the robot?", "Phase 1 results: go on, change the plan or repeat.", "Phase 2 integration: do the robot, rail and gripper work together?", "Final review: results, open issues, demonstration and handover."]},
        {title: "Main risks", table: [["Risk", "Planned action"], ["Simulation tools are limited, so some problems appear only on real hardware", "Use the tools available and write down what they can’t show"], ["Outside manufacturing partners run late", "Confirm hardware availability early"], ["Imported parts take longer than planned", "Track lead times and find alternatives"], ["Robot software libraries can’t coordinate robots in real time", "Check coordination needs before integration starts"], ["FANUC software access or support is limited", "Bring in FANUC support as soon as access blocks work"], ["Hardware and software don’t work together as expected", "Verify communication between all parts before end-to-end tests"], ["Tracking or grasping is not reliable enough", "Start with controlled experiments, then add harder objects and motion"]]},
        {title: "How progress would be measured", table: [["Area", "Example KPIs"], ["External dependencies", "Open blockers, average time to resolve one"], ["Research and development", "Milestones completed, integration defects resolved"], ["Infrastructure", "Robot, camera, conveyor and gripper readiness"], ["Testing", "Tracking, grasping and end-to-end success rates"], ["Delivery", "Milestones met, critical issues left at handover"]]},
        {title: "All 21 KPIs, in full", table: [["KPI", "How it is measured", "Type", "Owner", "Reviewed"], ["Number of unresolved external blockers", "Track dependency status, owner, due date and escalation date", "Leading", "Program manager", "Weekly"], ["Average dependency resolution time", "Record blocker identification and resolution dates", "Leading", "Program manager", "Weekly"], ["Critical dependencies resolved before milestone", "Compare dependency resolution date against required milestone", "Leading", "Program manager", "Weekly"], ["Research milestones completed", "Track planned and completed research milestones", "Leading", "Technical leads", "Phase reviews"], ["Time to validate technical approach", "Record start and validation completion dates", "Leading", "Technical leads", "Phase reviews"], ["Unresolved research questions", "Keep a log of research questions and decisions", "Leading", "Technical leads", "Weekly"], ["Development tasks completed", "Compare planned and completed development tasks", "Leading", "Engineering leads", "Weekly"], ["Integration defects identified and resolved", "Track defects through identification and closure", "Lagging", "Engineering leads", "Weekly"], ["Planned development milestones completed", "Compare planned and actual milestone completion", "Leading", "Program manager", "Weekly"], ["Robot, camera, conveyor, RTU, gripper and software readiness", "Readiness checklist", "Leading", "Engineering leads", "Before integration"], ["Number of infrastructure blockers", "Track setup blockers and status", "Leading", "Program manager", "Weekly"], ["Setup activities completed", "Compare planned and completed setup activities", "Leading", "Engineering leads", "Weekly"], ["Test-case completion rate", "Completed test cases divided by planned test cases", "Leading", "Test and data engineer", "Test reviews"], ["Object-tracking success rate", "Successful tracking trials divided by total tracking trials", "Lagging", "Vision and ML team", "Experiment review"], ["Grasping success rate", "Successful grasps divided by total grasping trials", "Lagging", "Robotics team", "Experiment review"], ["End-to-end test success rate", "Successful end-to-end tests divided by total tests", "Lagging", "Cross-functional team", "Final testing"], ["Number of critical defects", "Track critical defects during testing", "Lagging", "Engineering leads", "Test reviews"], ["Milestone completion rate", "Completed milestones divided by planned milestones", "Leading", "Program manager", "Weekly and final"], ["Deliverables completed", "Track required deliverables", "Lagging", "Program manager", "Final review"], ["Unresolved critical issues at handover", "Review open issue register", "Lagging", "Program manager", "Final review"], ["Final PoC acceptance status", "Final technical and program review", "Lagging", "Program manager and technical leads", "Final review"]]},
        {title: "Early signs to watch", list: ["Hardware and software are ready.", "Calibration is complete.", "Test cases are defined.", "Every dependency has an owner.", "Blockers are cleared within the agreed time.", "Milestones are met as planned."]},
        {title: "Final results to measure", list: ["Tracking performance.", "Grasping performance.", "Reliability of the whole system, end to end.", "Agreed deliverables completed.", "Final acceptance of the proof of concept."]},
        {title: "Keeping progress balanced", table: [["When this happens", "The plan’s response"], ["A team meets a milestone at the agreed quality", "Recognize it"], ["A team clears a critical dependency early", "Recognize it, because it protects everyone else’s schedule"], ["Work is delayed or blocked", "Escalate it at the program review"], ["Work keeps taking longer than estimated", "Redo the estimate"], ["A bottleneck threatens a key milestone", "Move people to it"], ["Tasks are finished but quality or integration is weak", "Don’t count it as success on task completion alone"]]},
        {title: "Limits", list: ["Hours are planning estimates and have not been tested against real work.", "Tasks don’t have owners or dates yet.", "KPIs don’t have number targets yet.", "The effort sheet covers 31 sub-activities, so some planning and review work is not counted in the 604 hours.", "In Asana, the link that makes Phase 2 wait for the Phase 1 review still needs to be added."]},
        {title: "What I would do next", list: ["Agree owners and dates with each team lead, then find the critical path.", "Set a pass mark for the Phase 1 review, such as a tracking success rate.", "Order parts with long delivery times early, instead of after Phase 1."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["PoC", "Proof of concept: a small build that shows an idea can work"], ["RTU", "Rail transfer unit: a rail that moves the robot, also called the seventh axis"], ["End-of-arm tooling", "The part on the robot’s hand, such as a gripper"], ["Calibration", "Making the camera, conveyor and robot agree on where things are"], ["KPI", "Key performance indicator: a number that shows progress"], ["Leading and lagging", "Leading numbers warn early. Lagging numbers show the final result"], ["Review gate", "A meeting that decides go, no-go or revise"], ["Person-hour", "One person working for one hour"]]},
        {title: "Takeaways", list: ["Prove the risky basic step first. If tracking doesn’t work, time spent on grasping is wasted.", "Dependencies outside the team need the most attention, because the team can’t speed them up on its own.", "A review gate is only useful with a clear pass mark. That is the first thing I would add."]},
        {title: "Questions you might have", qa: [["How did you handle work between teams?", "I listed what each of the eight disciplines brings, then linked tasks in Asana so it is clear what waits for what. Blocked work has a clear path: name it, find who is responsible, estimate the impact, choose a fallback, then escalate."], ["Where does safety fit in?", "It is a separate task before end-to-end testing: check emergency stop, safe zones and movement limits, and that an operator can stop and reset the system. The plan gives it 16 hours."], ["Why is tracking a separate phase?", "Grasping depends on it. A review after Phase 1 stops 192 hours of Phase 2 work from starting on a weak base."], ["How reliable is the 604-hour estimate?", "It is a first planning estimate for 31 sub-activities. I would check it with each engineering lead before using it as a commitment."], ["What would you do if an imported part is late?", "Move forward work that doesn’t need the part, look for a substitute, and raise the impact at the next review instead of waiting for the deadline."], ["Which numbers would you watch first?", "Open blockers and hardware readiness. They warn early, while success rates only show the result later."], ["What is missing from the plan?", "Owners, dates and number targets for the KPIs. These need the real team."]]},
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
      sections: [
        {title: "In simple words", text: ["Many learners watch an interview video once and never come back. The usual answer is to make more videos. I think that misses the reason.", "People come back when they feel progress. So in my plan, each interview ends with the same question the guest was asked. You answer it, compare your answer with the expert’s, and see how you improve. Watch, practice, track.", "I also planned a weekly release and checks that every guest is genuine. Because I had no access to real data, each idea is a small test with a rule for when to keep it and when to drop it."]},
        {title: "Problem", text: ["Interview content is free everywhere, so more videos won’t bring learners back. My view was that people return for progress and for access to practitioners."], table: [["Likely cause", "Answer in the plan"], ["Watching is passive", "A practice question after every interview"], ["No reason to return this week", "A weekly series in a fixed slot"], ["Is this advice trustworthy?", "Verified guests, a standard format and ratings"], ["Nothing fits my goal", "A shelf of interviews for the learner’s target role"]]},
        {title: "Who it is for", table: [["Group", "Why"], ["Final-year students, first priority", "They have a deadline and want to know what interviewers look for"], ["Career switchers, first priority", "They need a believable path into product management"], ["Early-career product managers, second priority", "Good for long-term use, but less urgent"]]},
        {title: "The three bets", list: ["Interview-to-practice loop: answer the question the guest was asked, then compare answers.", "Role-based discovery first, then a weekly release.", "A credibility system, so trust is built into the product instead of claimed."]},
        {title: "The learner’s path", flow: [["Discover", "A shelf for the target role"], ["Watch", "A structured interview"], ["Practice", "Answer the same question"], ["Compare", "See the practitioner’s answer"], ["Track", "Progress and the next interview"], ["Ask", "Suggest a question for the next guest"]]},
        {title: "How success is measured", text: ["North Star metric: Weekly Returning Interview Learners. These are people who watch at least 60% of an interview or try a linked practice question, and who also engaged in an earlier week.", "I avoided raw views because autoplay and clips can inflate them. Completion rate, content quality and production cost must not get worse while this grows."]},
        {title: "Experiments", table: [["Test", "Ship if"], ["Practice prompt after an interview", "20% start practicing and 7-day return improves"], ["Role-based shelf", "Interview opens within 7 days rise 20%"], ["Verified badge and summary card", "Completion rises 10% or trust score rises 0.3"], ["Weekly release with reminder", "Week-4 retention improves 5 points over control"], ["Clip styles", "Keep the style with the best click-through"]]},
        {title: "The 90-day plan", flow: [["Days 1–30", "Measure the baseline, talk to 8–10 users, start three tests"], ["Days 31–60", "Start the weekly series, guest kits and clips"], ["Days 61–90", "Scale what worked and review the cost"]]},
        {title: "How ideas were ranked", table: [["Idea", "Decision"], ["Practice question after each interview", "Do first: high reach, high impact, low effort"], ["Shelf for the learner’s target role", "Do first: high reach, low effort"], ["Verified guest badge and summary card", "Do first: high impact, low effort"], ["Weekly series, clips and community questions", "Next"], ["Search pages for each company and question", "Later: high effort, low confidence"], ["Heavy gamification, AI-made interviews", "Not now"]], text: ["Ideas were scored high, medium or low on reach, impact, confidence and effort. The scores are my judgment, not measured data."]},
        {title: "What I chose not to do", list: ["AI-generated interviews, because they risk trust before it is earned.", "Heavy gamification, before the core loop is proven.", "A paywall on everything, because it would hurt discovery."]},
        {title: "Limits", list: ["Causes and targets are hypotheses. The first 30 days exist to test them.", "Interview users may return more because they were already motivated, so a control group is needed.", "Free interviews could reduce paid course sales, so the plan tracks that too."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["North Star metric", "The one number that best shows users are getting value"], ["RICE", "Reach, impact, confidence and effort: a way to rank ideas"], ["A/B test", "Show two versions to two groups and compare"], ["Holdout group", "Users who don’t get the change, used for a fair comparison"], ["Retention", "The share of users who come back"], ["Guardrail", "A number that must not get worse while another improves"], ["Jobs-to-be-Done", "Describing what a user is trying to get done"]]},
        {title: "Takeaways", list: ["Choose a metric that is hard to fool. Views can rise while nobody learns anything.", "Set the rule for stopping an idea before the test starts.", "Say clearly what you don’t know. A plan with open assumptions is easier to trust and to fix."]},
        {title: "Questions you might have", qa: [["Why not measure views?", "Autoplay and short clips can raise views without anyone learning. Returning learners show real value."], ["Why start with students and career switchers?", "They have a deadline and an urgent need, so they have a reason to come back often."], ["What if the practice prompt doesn’t work?", "The plan says to stop it if completion drops. I would then look at where users leave before trying the next idea."], ["How would you know the feature caused the improvement?", "Compare with a group that doesn’t get it. Motivated users may return more anyway."], ["What was the hardest limit?", "I had not seen the product or its numbers, so the first 30 days are for learning, not scaling."]]},
        {title: "Check the work", files: [["Full proposal", "7 pages, with the complete reasoning", "https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy/blob/main/Documentation.pdf"], ["Notes", "Short explanation of each section", "https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy"]]}
      ],
      media: [["media/product_space_summary.jpg", "Page 1: thesis, bets and likely causes"], ["media/product_space_loop.jpg", "Page 3: channels and the learner loop"], ["media/product_space_experiments.jpg", "Page 6: priorities and experiments"]]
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
        ["Main limit", "It was not compared with a simple guess, so it should not be used for trading."]
      ],
      sections: [
        {title: "In simple words", text: ["We wanted to see if a computer could learn from past prices and guess tomorrow’s value of the NIFTY 50, India’s main stock index.", "We gave it six years of daily prices. It looked at 60 days at a time and guessed the next one. Its guesses were off by only 1.62% on average, which sounds great.", "But when we asked a simpler question, will the price go up or down, it was right only 52% of the time. That is almost a coin toss. So the real lesson is that a model can look accurate and still not be useful."]},
        {title: "Problem", text: ["Prices move every day, and a chart can make almost any model look good. The question was whether an LSTM can learn something useful from past prices, and how to judge that fairly."]},
        {title: "How it works", flow: [["Collect", "1,477 trading days, 2019 to 2024"], ["Clean and add indicators", "1,428 days left"], ["Explore", "Trends, returns and correlation"], ["Make windows", "60 days in, next day out"], ["Train", "Oldest 80% of the data"], ["Test", "Most recent 20%"]]},
        {title: "How we built it", list: ["Data: daily NIFTY 50 prices from Yahoo Finance.", "Analysis: moving averages, RSI, MACD, Bollinger Bands and correlation.", "Model: two LSTM layers (128 and 64 units) with dropout, then two dense layers.", "Training: up to 50 epochs, stopping early when validation stopped improving.", "Testing: 1,094 windows for training and 274 later ones for testing, never shuffled."]},
        {title: "Step by step", table: [["Step", "What was done"], ["1. Download", "1,477 trading days of NIFTY 50 prices, January 2019 to December 2024"], ["2. Clean", "Checked missing values and duplicates: none found"], ["3. Add indicators", "20- and 50-day averages, RSI, MACD and Bollinger Bands, leaving 1,428 days"], ["4. Scale", "Closing prices scaled to between 0 and 1"], ["5. Make windows", "Each example is 60 days of closing prices, and the answer is the next day"], ["6. Split by date", "1,094 older windows for training, 274 recent ones for testing"], ["7. Train", "Up to 50 passes, 32 windows at a time, stopping early when it no longer improves"], ["8. Measure", "Price error, R² and how often the direction was right"]]},
        {title: "Decisions and trade-offs", table: [["Decision", "Why"], ["Split by date instead of at random", "A random split would let the model see the future"], ["Closing price as the only input", "Keeps the first model simple, but leaves the indicators unused"], ["Report direction as well as price error", "Direction shows whether the model is useful, not just close"]]},
        {title: "Results", table: [["Measure", "Test period"], ["Average percentage error (MAPE)", "1.62%"], ["Average error", "383 points"], ["RMSE", "458 points"], ["R²", "0.91"], ["Direction called right", "52%"]], text: ["The predicted line follows the real one closely, so the error looks small. But tomorrow’s price is usually near today’s, and 52% on direction is close to a coin toss."]},
        {title: "Limits", list: ["There is no comparison with the simplest guess, that tomorrow equals today.", "Prices were scaled using the full period before splitting, which gives the model a small hint about the future.", "The sector chart uses figures typed in by hand, not calculated from the data, so I don’t count it as a result.", "One index and one test period are not enough to generalize."]},
        {title: "What I would do next", list: ["Add the simple baseline first. If the model can’t beat it, stop there.", "Scale using training data only.", "Feed in the indicators and test on several time periods."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["NIFTY 50", "An index of 50 large companies on India’s National Stock Exchange"], ["LSTM", "Long short-term memory: a neural network for data in sequence"], ["MAPE", "Mean absolute percentage error: the average error as a percentage"], ["RMSE", "Root mean squared error: an average error that punishes big misses more"], ["R²", "How much of the movement the model explains, where 1 is perfect"], ["Baseline", "The simplest guess a model has to beat"], ["Data leakage", "When information from the test period slips into training"]]},
        {title: "Takeaways", list: ["One good number can hide a weak model. Choose a second measure that tests whether it is useful.", "Always compare with the simplest possible guess before praising a complex model.", "With data over time, never let the model see the future, not even through scaling."]},
        {title: "Questions you might have", qa: [["Why does a 1.62% error not mean it works?", "Prices usually change little in a day. Guessing that tomorrow equals today would also give a small error."], ["Why use an LSTM?", "It is designed for data in sequence, so it was a reasonable choice for daily prices. We didn’t compare it with simpler models, and we should have."], ["Would you trade with it?", "No. With 52% on direction and trading costs on top, it would not be sensible."], ["Did future data leak into training?", "The split was by date, but prices were scaled using the whole period first. That is a small leak, and I would fix it."], ["What would you change first?", "Add the simple baseline. It decides whether the rest of the work is worth doing."]]},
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
      sections: [
        {title: "In simple words", text: ["A power plant has many machines, and they must start in the right order. For example, air must be moving before you light the fire, or it is dangerous.", "We wrote a program for an industrial controller, called a PLC. An operator presses Start once. The program switches on nine machines one after another, waiting five seconds between each.", "Pressing Stop turns everything off together. The program works on time alone, so it doesn’t check that a machine really started. In a real plant, sensors should confirm each step."]},
        {title: "Problem", text: ["Power plant machines have to start in a strict order. A burner that lights before there is airflow is dangerous. Doing this by hand invites mistakes, so the order belongs in the control program."]},
        {title: "Startup sequence", flow: [["Induced draft fan", "Gets air moving"], ["Forced draft fan", "Feeds air to the furnace"], ["Burner", "Lights the fuel"], ["Boiler heater", "Makes steam"], ["Steam valve", "Lets steam through"], ["Generator", "Produces power"], ["Cooling pump", "Cools the steam"], ["Conveyor", "Keeps fuel coming"], ["Ash pump", "Clears the waste"]]},
        {title: "How the logic works", list: ["Pressing Start latches a control relay, so the system stays on after the button is released.", "Each machine starts a 5-second on-delay timer. When it finishes, the next machine starts.", "A machine can start only if the one before it is on.", "Pressing Stop drops the relay, which switches off every output and resets the sequence."]},
        {title: "Rung by rung", table: [["Rungs", "What they do"], ["0", "Start and Stop buttons, with a latch that keeps the control relay on"], ["1 and 2", "Induced draft fan on, then timer 1 starts"], ["3 and 4", "Forced draft fan on, then timer 2"], ["5 and 6", "Burner on, then timer 3"], ["7 and 8", "Boiler heater on, then timer 4"], ["9 and 10", "Steam valve opens, then timer 5"], ["11 and 12", "Generator on, then timer 7"], ["13 and 14", "Cooling pump on, then timer 8"], ["15 and 16", "Conveyor on, then timer 9"], ["17", "Ash pump on, the last machine"], ["18", "Resets timer 1 when the control relay is off"]], text: ["Timer names skip number 6, so there are eight timers. The report describes a turbine stage as well, but the final program doesn’t have a separate output for it."]},
        {title: "Decisions and trade-offs", table: [["Decision", "Why"], ["One relay controls everything", "A single Stop shuts down every machine at once"], ["Fixed 5-second waits", "Easy to test and explain, but they don’t prove a machine is ready"], ["One timer for each stage", "Each wait can be changed without touching the others"]]},
        {title: "Results", text: ["The program covers all nine machines with 8 timers and 19 rungs. A full startup takes about 40 seconds. The report includes every rung and the input and output map."]},
        {title: "Limits", list: ["Stages advance on time alone. A real plant would also check pressure, flow and temperature.", "There is no fault handling if a machine fails to start.", "It is a course project and was not connected to a real plant."]},
        {title: "What I would do next", list: ["Replace waits with sensor checks at the burner and boiler first, where a mistake is most dangerous.", "Add an operator screen, alarms and a controlled shutdown order."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["PLC", "Programmable logic controller: a tough computer that runs machines"], ["Ladder logic", "A programming style that looks like an electrical relay diagram"], ["Rung", "One line of ladder logic: a condition and an action"], ["TON", "On-delay timer: waits a set time, then signals done"], ["Latch, or seal-in", "A path that keeps a signal on after the button is released"], ["Induced and forced draft fans", "One pulls gases out of the furnace, the other pushes fresh air in"], ["Interlock", "A rule that blocks an action until it is safe"]]},
        {title: "Takeaways", list: ["Order is a safety feature. Put it in the program, not in someone’s memory.", "A timer shows that time has passed, not that the machine is ready.", "Simple, repeated logic is easier to check and to repair."]},
        {title: "Questions you might have", qa: [["Why does the fan start before the burner?", "Air has to move through the furnace first, so fuel and gases don’t collect before ignition."], ["What happens if a machine fails to start?", "The program would still move on after five seconds. That is its main weakness, and sensor feedback would fix it."], ["Why does the plant stay on after Start is released?", "The Start signal latches a control relay. The relay keeps itself on until Stop is pressed."], ["Is stopping everything at once safe?", "It is simple and fine for a course project. A real plant needs a controlled order, such as keeping cooling on for longer."], ["How long does startup take?", "About 40 seconds: eight waits of five seconds."]]},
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
      sections: [
        {title: "In simple words", text: ["Bread can start going bad before you can see it. We wanted a small, low-cost device that warns you.", "We used two “senses”. A gas sensor smells for gases that come from spoiling food. A small camera looks for mold, and a program on a laptop decides if the bread looks fresh.", "If the gas sensor finds a problem, a red light and buzzer switch on. The web page shows both results and says “spoiled” if either one does. It worked as a prototype. We did not measure how often it is right. SmartQC, which I built later, measures the image side."]},
        {title: "Problem", text: ["A camera sees mold only once it is visible. A gas sensor can react to spoilage but can’t see it. Using both covers more cases than either one alone."]},
        {title: "How it works", flow: [["Sense", "The MQ-135 checks for spoilage gases"], ["Capture", "The ESP32-CAM takes a photo every 5 seconds"], ["Classify", "A laptop labels it fresh or moldy"], ["Decide", "The dashboard says spoiled if either signal does"], ["Alert", "Gas triggers the red LED and buzzer. Both signals show on the dashboard"]]},
        {title: "How we built it", list: ["Hardware: ESP32-CAM, MQ-135 gas sensor, green and red LEDs, a buzzer and a breadboard power module.", "Image model: MobileNetV2 with frozen layers and a small new classifier, trained on 128 × 128 photos.", "Server: a Flask app on a laptop receives each photo over Wi-Fi and returns the result.", "Dashboard: a web page shows the live camera, both signals and the final decision."]},
        {title: "Step by step", table: [["Step", "What happens"], ["1. Gas check", "The MQ-135 board gives a yes or no signal, read about ten times a second when there is no alert"], ["2. Local alert", "Yes switches on the red LED and buzzer. No keeps the green LED on"], ["3. Photo", "Every 5 seconds, the ESP32-CAM sends a photo to the laptop over Wi-Fi"], ["4. Prepare", "The laptop resizes it to 128 × 128"], ["5. Classify", "MobileNetV2 gives a mold score from 0 to 1. Above 0.25 counts as moldy"], ["6. Reply", "The laptop returns fresh or moldy, with a confidence"], ["7. Dashboard", "The web page asks the board for both results every 2 seconds and shows live video"]], text: ["The mold limit is 0.25 instead of 0.5, so the system leans toward catching mold and accepts more false alarms."]},
        {title: "Decisions and trade-offs", table: [["Decision", "Why"], ["Dashboard says spoiled if either signal does", "Missing spoiled food is worse than a false alarm"], ["Run the image model on a laptop", "The ESP32-CAM is too small for this model"], ["Keep the gas check on the board", "It still works if the laptop can’t be reached"]]},
        {title: "Results", text: ["The prototype ran in real time and raised alerts on spoiled samples. The demo videos show the camera, the web page and the alerts working together."]},
        {title: "Limits", list: ["Overall accuracy was not measured, only shown in demos.", "The light and buzzer respond to the gas sensor only. Mold seen by the camera shows on the dashboard but doesn’t sound the buzzer.", "While the board waits for the laptop’s answer, it can’t check the gas sensor.", "The gas sensor gives a yes or no signal, so it can’t show how spoiled the bread is.", "Image results depend on lighting and camera position."]},
        {title: "What I would do next", list: ["Test the full system on a fixed set of fresh and spoiled samples, and count false alarms.", "Connect the image result to the light and buzzer too.", "Use the sensor’s analog reading and calibrate it for the room."], text: ["The image side was taken further in SmartQC, with measured results."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["ESP32-CAM", "A small, low-cost board with Wi-Fi and a camera"], ["MQ-135", "A gas sensor that reacts to gases such as ammonia"], ["Flask", "A small Python tool for building web servers"], ["HTTP POST", "A way for one device to send data to another over a network"], ["Frozen layers", "Parts of a pretrained model that are left unchanged during training"], ["GPIO", "General-purpose input/output: pins that read or switch things"]]},
        {title: "Takeaways", list: ["Two simple signals can cover each other’s weak spots.", "Put each job where it fits. The small board senses and alerts, and the laptop runs the heavy model.", "A demo shows that something can work. Only measurement shows how often."]},
        {title: "Questions you might have", qa: [["What if the two signals disagree?", "The dashboard marks it spoiled. The buzzer sounds only for gas, which is something I would change."], ["Why doesn’t the AI run on the ESP32-CAM?", "The board has too little memory for this model, so it sends photos to a laptop over Wi-Fi."], ["What happens if the Wi-Fi drops?", "The gas sensor, light and buzzer keep working on the board. Only the image check stops."], ["How accurate is it?", "We didn’t measure the full system, so I can’t give an honest number."], ["What would you improve first?", "Test it on a fixed set of fresh and spoiled samples, and count both misses and false alarms."]]},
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
      info: [["Made for", "CPS & IoT internship, MSRIT"], ["When", "August 2024"], ["Team", "4 students"], ["Tools", "Arduino Uno, ESP8266, ultrasonic sensor, C/C++"]],
      links: [["Files on GitHub", GH + "Automatic-Water-Level-Control-System"], ["Report", GH + "Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf"]],
      facts: [["No contact", "between the sensor and the water"], ["2", "thresholds decide when the pump runs"], ["Automatic", "pump switching, with no one watching"]],
      brief: [
        ["Problem", "Tanks overflow when someone forgets to switch off the pump."],
        ["My part", "In a team of four, I wrote the Arduino code and the report, and shared the wiring and testing."],
        ["Outcome", "A bench prototype that reacts to “full” and “empty” distances."],
        ["Main limit", "It was tested on a bench, not on a real tank."]
      ],
      sections: [
        {title: "In simple words", text: ["At home, someone switches on the water pump and forgets it. The tank overflows and water is wasted.", "We built a small controller that does the watching. A sensor above the water sends a sound pulse and listens for the echo, a bit like a bat. The time tells it how full the tank is.", "When the water is low, it switches the pump on. When the tank is full, it switches it off. We tested it on a bench, moving a card closer and further away to act as the water surface. The next step is to measure how accurate it is on a real tank."]},
        {title: "Problem", text: ["Tanks overflow when someone forgets the pump, and running a pump dry can damage it. Both come from relying on a person to watch the level."]},
        {title: "How it works", flow: [["Measure", "The sensor sends a sound pulse and times the echo"], ["Calculate", "The Arduino turns that time into a water level"], ["Compare", "The level is checked against two thresholds"], ["Switch", "The pump turns on or off"], ["Repeat", "The level is checked continuously"]]},
        {title: "How we built it", list: ["Hardware: Arduino Uno, ultrasonic sensor, a small pump and a breadboard circuit.", "Logic: threshold rules written in Arduino C++.", "Signals: a message on the computer and a buzzer tone for full and for empty."]},
        {title: "Step by step", table: [["Step", "What happens"], ["1. Send", "The sensor sends a short burst of sound people can’t hear"], ["2. Listen", "The Arduino times how long the echo takes, in microseconds"], ["3. Convert", "Time × 0.01723 gives the distance in centimeters. Sound travels there and back, so only half counts"], ["4. Full?", "20 cm or less means the water is close to the sensor: tank full"], ["5. Empty?", "50 cm or more means the water is far away: tank empty"], ["6. In between", "Nothing changes, so the pump keeps its last state"], ["7. Repeat", "The check runs again after a very short pause"]], text: ["The sensor measures the empty space above the water. A smaller number means a fuller tank."]},
        {title: "Decisions and trade-offs", table: [["Decision", "Why"], ["Ultrasonic sensor instead of a float switch", "It never touches the water, so it won’t corrode"], ["Two thresholds instead of one", "Stops the pump from switching on and off around a single level"]]},
        {title: "Results", text: ["In the recorded bench test, a card held under the sensor stood in for the water surface. Moving it closer and further away tested the full and empty rules."]},
        {title: "Limits", list: ["The recorded test used a card, not water, and readings were not logged. So accuracy can’t be stated.", "There is no separate sensor on the supply side to detect a dry source."]},
        {title: "What I would do next", list: ["Log readings against a ruler to measure accuracy.", "Add a backup float switch and a supply-side sensor.", "Send an alert when the pump runs but the level doesn’t rise."]},
        {title: "Terms used", table: [["Term", "Plain meaning"], ["CPS", "Cyber-physical system: software that senses and controls real things"], ["IoT", "Internet of Things: everyday devices connected to a network"], ["Arduino Uno", "A simple board that runs one small program again and again"], ["Ultrasonic", "Sound too high for people to hear"], ["Hysteresis", "Using separate on and off points so a switch doesn’t flicker"], ["Dry running", "A pump running with no water, which can damage it"]]},
        {title: "Takeaways", list: ["Two limits work better than one. They stop the pump from switching on and off again and again.", "A sensor that doesn’t touch the water avoids rust and dirt.", "Write down test readings. Without them, you can’t prove how accurate something is."]},
        {title: "Questions you might have", qa: [["Why an ultrasonic sensor?", "It measures from above without touching the water, so it doesn’t corrode."], ["What happens if the sensor gives a wrong reading?", "The prototype would trust it. A backup float switch at the top would be a simple safety layer."], ["Why use two thresholds?", "With one, small waves near the limit would switch the pump on and off repeatedly."], ["How accurate is it?", "We didn’t record readings, so I can’t state a number. I would check it against a ruler."], ["Would it work in a real home?", "The idea would. It still needs a weatherproof case, safe pump wiring and a backup sensor."]]},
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
      sections: [
        {title: "In simple words", text: ["This is the simple X and O game, made as a small desktop app. Two players take turns clicking squares.", "After each move, the program checks if someone has won or if the board is full. Then it shows the result and starts again. I made it to learn how apps respond to clicks."]},
        {title: "Goal", text: ["To learn how desktop interfaces respond to clicks, and how to keep a game’s state separate from what is on screen."]},
        {title: "How it works", flow: [["Click", "A player picks a square"], ["Validate", "Filled squares are ignored"], ["Update", "The move is saved and drawn"], ["Check", "Rows, columns, diagonals, then a draw"], ["Continue", "Switch player, or show the result and reset"]]},
        {title: "Questions you might have", qa: [["Why store the board separately from the buttons?", "The rules only need the data. Keeping it separate makes win and draw checks simple."], ["Why check for a win before a draw?", "The last move can fill the board and win at the same time. Checking the win first gives the right result."], ["How would you add a computer player?", "Start with random legal moves, then use minimax, which looks ahead at every possible move."]]},
        {title: "Limits and next steps", list: ["Add a computer opponent and score tracking.", "Add automatic tests for the win and draw checks."]},
        {title: "Takeaways", list: ["Keep the game’s data separate from what is on screen. It makes the rules easier to check."]},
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
