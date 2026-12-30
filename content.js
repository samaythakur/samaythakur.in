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
    flow: [["Step", "Description"], ["Step", "Description"]]
    qa: [["Question?", "Short answer"]]
    files: [["Name", "What is in it", "https://link"]]
  "short" is the abstract at the top of the page. "story" is "Project explanation": ["Step", "Paragraph"].
  Add points only where they help: ["Step", "Paragraph", [["Bold words", "Point"], ["Bold words", "Point"]]].
  "summary" says what the project is and "result" says what came out of it. Both appear on the cards and in the "Compare all projects" table. "brief" is only your own notes and is not shown on the site.
*/
const GH = "https://github.com/samaythakur/";
const SITE = {
  name: "Samay Thakur",
  // The opening of the homepage, a short formal introduction
  hello: "Samay Thakur",
  intro: [
    "Samay Thakur is a final-year engineering student at M.S. Ramaiah Institute of Technology, Bengaluru, interested in product management, program management and artificial intelligence.",
    "He built SmartQC, a Windows app that detects mold on bread from a photo, and planned a robotics proof of concept for CynLr’s hiring assessment. Previously, he was a CPS & IoT intern at his college, where his team built an automatic water-level control system.",
    "He will graduate in May 2027 with a bachelor’s degree in electronics and instrumentation engineering."
  ],
  // Your photo at the top: put a new one in the "media" folder and change the file name here
  photo: ["media/samay_thakur.webp", "Samay Thakur"],
  // [label, main line, second line]
  email: "samaythakur999@gmail.com",
  location: "Bengaluru, India",
  resume: "https://drive.google.com/file/d/1dLAncsIqZOieRxDnlTVM34cvk6quA7js/view",
  linkedin: "https://linkedin.com/in/samaythakur",
  github: "https://github.com/samaythakur",
  about: [
    "Engineering taught him to approach problems with curiosity, logic and structure.",
    "Working on products made him think more about the people who will use what he makes."
  ],

  projects: [
    {
      id: "smartqc",
      title: "SmartQC: On-Device Visual Quality Inspection",
      subtitle: "Windows app for bread mold inspection",
      type: "AI and data",
      featured: true,
      summary: "SmartQC is an offline Windows application that uses computer vision to detect mold on bread. It highlights the area behind each decision and sends uncertain cases to a person.",
      result: "The model classified 97 of 98 validation photos correctly, including all 40 fresh slices.",
      // Drag-to-compare picture at the top of the page: before, after, caption
      compare: ["media/hero_photo.webp", "media/hero_heatmap.webp", "Drag the handle. Red marks the area the model used most.", "A slice of bread with patches of mold", "The same slice with a heatmap, hottest over the largest patch of mold"],
      info: [["Made for", "Qualcomm Snapdragon AI Lab Build & Present Challenge"], ["When", "September – October 2026"], ["Tools", "Python, PyTorch, ONNX, Qualcomm AI Hub, PyQt5, OpenCV, scikit-learn, SQLite"]],
      links: [["GitHub", GH + "SmartQC-On-Device-Visual-Quality-Inspection"], ["Report", GH + "SmartQC-On-Device-Visual-Quality-Inspection/blob/main/SmartQC_Project_Report.pdf"], ["Web demo (may need waking up first)", "https://smartqc-on-device-visual-quality-inspection.streamlit.app/"], ["Sample photo for the demo", "media/moldy_bread_slice.jpg"]],
      facts: [["99.0%", "accuracy on 98 validation photos"], ["40 of 40", "fresh slices classified correctly"], ["4.5 ms", "typical time per photo on a laptop CPU"]],
      brief: [
        ["Problem", "Small food producers check quality by eye. Inspection machines cost too much, and cloud AI sends their photos off-site."],
        ["Contribution", "I took the project from problem definition to a trained model, a working Windows application and a written report."],
        ["Outcome", "97 of 98 validation photos were classified correctly. Unsure results go to a person."],
        ["Main limit", "Trained and tested on bread only, and not yet run on a Snapdragon NPU."]
      ],
      short: "SmartQC is an offline Windows application that classifies photos of bread as good or defective using a convolutional neural network. It runs entirely on a standard laptop, shows a heatmap of the areas that influenced each decision, and sends unsure cases to a person. It classified 97 of 98 validation photos correctly.",
      // Written as one continuous explanation: ["Heading", "Paragraph", "Paragraph"]. Links: [words](https://...)
      essay: [
        ["Introduction",
          "Small food producers usually check bread by eye. This works for a while, but people become tired, and some moldy slices pass unnoticed.",
          "SmartQC is a Windows application that helps with this check. It takes a photo of a slice, decides whether the bread is good or defective, and shows which part of the photo led to that decision. When it is not sure, it leaves the decision to a person. In a test on 98 photos, it classified 97 correctly.",
          "I built it for the Qualcomm Snapdragon AI Lab Build & Present Challenge. This page explains why I made it this way, how it was tested, and what the result shows."],
        ["The problem",
          "Machines that inspect food already exist, but they are too expensive for a small producer. Cloud-based AI is another option. However, it needs the internet, and it sends the producer’s photos to outside servers.",
          "This left one question to answer. Can an ordinary laptop do this check on its own, and do it well enough to be useful?"],
        ["How a photo shows mold",
          "Mold changes the color and the texture of bread, and a photo stores both as numbers. A model therefore does not need to know what mold is. It needs to see enough labeled photos, some good and some moldy, to learn which patterns belong to each group.",
          "I had 649 photos, which is a small number for this kind of learning. For this reason, I did not train a model from the beginning. I started with [MobileNetV2](https://arxiv.org/abs/1801.04381), a small network that has already learned from general images, and trained it further on the bread photos."],
        ["Building the application",
          "The application takes a photo, resizes it, and gives it to the model. The model answers good or defective, with a confidence score. If the confidence is below 70%, the application marks the photo as uncertain and asks a person to decide.",
          "This rule was an important decision. Passing a moldy slice is a worse mistake than checking a good slice twice, so the application should not guess when it is not sure.",
          "It also shows a heatmap, made with a method called [Grad-CAM](https://arxiv.org/abs/1610.02391). Red marks the area the model used most. A person can then see whether the model looked at the mold or at something else in the photo."],
        ["Testing the model",
          "A model must be tested on photos that were not used to train it. Otherwise, the test may only show what the model remembers. The photos came from a public dataset on Kaggle, and they were divided into 80% for training and 20% for validation. On the 129 validation photos, the model classified 128 correctly.",
          "A later review showed a problem with this result. Some photos appeared more than once in the dataset, so 31 of the validation photos had a copy or a near copy in the training set. In effect, the model had already seen them. These 31 photos were removed, and the test was repeated on the remaining 98."],
        ["What the results show",
          "On these 98 photos, the model classified 97 correctly, which is an accuracy of 99.0%. It did not reject any of the 40 fresh slices. Of the 58 moldy slices, it caught 54, sent 3 to a person, and missed 1. A typical photo took 4.5 ms on a laptop CPU.",
          "This number should be read with care, because 98 photos is a small test. The 95% confidence interval is about 94% to 99.8%, so the true accuracy on similar photos could be lower than 99%."],
        ["Limitations and next steps",
          "The validation photos were also used to choose the best version of the model, so the result may be slightly better than on completely new photos. The model has learned only from bread, and it would still label any other object as good or defective. It has not been tested under different lighting or in other kitchens. It has been compiled for Snapdragon laptops, but it has not yet run on one.",
          "The next step is to test it on new photos from a working kitchen, and then with a small group of food producers.",
          "The project shows that mold on bread can be classified accurately on a standard laptop, within a small test. It also shows that a dataset must be checked for copies before its accuracy can be trusted."]
      ],
      story: [
        ["Problem statement", "Small food producers usually check bread by eye. People become tired, so some defective pieces pass unnoticed. Industrial inspection machines are too expensive for them, and cloud-based AI needs the internet and sends their photos to outside servers."],
        ["Basic principle", "Mold can be recognized by its color and texture, and a photo stores both as numbers. A model trained on enough labeled photos can therefore learn the patterns that show mold."],
        ["Design decisions", "Three design decisions were made, each for a clear reason.", [["On-device processing", "The application works without the internet, and the photos stay private."], ["MobileNetV2", "This small network has already learned from general images, so 649 photos were enough to begin with."], ["“Uncertain” category", "Passing moldy bread is a worse mistake than checking good bread twice."]]],
        ["Methodology", "The application takes a photo, resizes it to the input size of the model, and classifies it as good or defective with a confidence score. When the confidence is below 70%, the decision is left to a person. A Grad-CAM heatmap shows which areas of the photo influenced the result."],
        ["Evaluation", "The 649 photos come from a public dataset on Kaggle. They were divided into 80% for training and 20% for validation, because a model must be checked on photos that were not used to train it. A later review found 31 validation photos with copies or near copies in the training set. These were removed, and the test was repeated on the remaining 98."],
        ["Results", "The model reached an accuracy of 99.0% on the 98 remaining photos. Because this is a small number of photos, the 95% confidence interval is about 94% to 99.8%.", [["97 of 98", "photos were classified correctly."], ["0 of 40", "fresh slices were wrongly rejected."], ["1", "moldy slice was incorrectly classified as good."], ["4.5 ms", "was the typical time per photo on a laptop CPU."]]],
        ["Limitations", "The validation photos were also used to choose the best version of the model, so the result may be slightly better than on completely new photos. The model was trained only on bread, so it would still label any other object as good or defective. It has not been tested under different lighting or in other kitchens. The model has been compiled for Snapdragon laptops but has not yet run on one."],
        ["Future work", "The next stage is to test the model on a separate set of new photos from a working kitchen, which were not used for training or for choosing the model. The application would then be tested with a small group of food producers."],
        ["Conclusion", "The study shows that mold on bread can be classified accurately on a standard laptop within a small test. It also shows that a dataset must be checked for duplicate images before its accuracy can be trusted."]
      ],
      sections: [
        {title: "System workflow", flow: [["Capture", "The user takes a webcam frame or uploads a photo."], ["Prepare", "The photo is resized to 224 × 224 and normalized."], ["Classify", "The MobileNetV2 model runs through ONNX Runtime."], ["Check confidence", "A result below 70% is marked uncertain."], ["Show and log", "The result and heatmap are shown and saved."]]},
        {title: "Application features", table: [["Feature", "Description"], ["Live or uploaded photo", "The application checks a webcam frame or a photo, and shows the label, confidence and time taken."], ["Confidence threshold", "A slider sets the limit from 50% to 99%. Any result below the limit is marked Uncertain instead of being guessed."], ["Batch inspection", "The application checks a whole folder, shows a summary and exports a CSV file."], ["Heatmap (Grad-CAM)", "The heatmap shows which part of the photo influenced the decision."], ["History", "The time, label, confidence and speed of each check are saved on the laptop."], ["Defect-rate trend", "A chart shows how the share of defective items changes over time."]]},
        {title: "Detailed results", table: [["Test", "Result"], ["Original validation split, 129 photos", "The model classified 128 photos correctly, which is 99.2%."], ["Same split without copies, 98 photos", "The model classified 97 photos correctly, which is 99.0%."], ["Moldy slices in that set, 58 photos", "The model caught 54 slices, sent 3 to a person and missed 1."], ["Fresh slices in that set, 40 photos", "The model did not reject any fresh slice."]], text: ["Some photos appeared more than once in the dataset, so 31 validation photos had a copy or near copy in the training set. The 98-photo result excludes them.", "An earlier batch run marked 343 of 352 moldy photos as defective. Most of those photos were also used for training, so it is not treated as an independent test."]},
        {title: "Deployment on Snapdragon hardware", list: ["The model was exported to ONNX as one file, with a fixed photo size of 224 × 224.", "It was then compiled on Qualcomm AI Hub for a Snapdragon X Elite laptop. The job finished with the status Results Ready.", "The app’s menu lists both CPU and NPU, but the NPU option is not connected yet. Every check runs on the CPU.", "My laptop has no Snapdragon chip, so the NPU version has been compiled but has not been run."]},
        {title: "Corrections to the report", table: [["Value in the report", "Verified value"], ["The dataset has 359 fresh and 290 moldy photos.", "The dataset has 297 fresh and 352 moldy photos. The total of 649 is correct."], ["The 352-photo batch was independent of the training data.", "All 352 photos are in the project’s own dataset."], ["The model was quantized.", "The model was compiled for Snapdragon, not quantized."]], text: ["The project files were reviewed again after the report was submitted. This page uses the corrected values."]},
        {title: "Terms", table: [["Term", "Definition"], ["CNN", "A convolutional neural network is a model that learns patterns in images."], ["MobileNetV2", "MobileNetV2 is a small CNN designed for phones and laptops."], ["Transfer learning", "Transfer learning starts from a model that already knows general images and teaches it a new task."], ["ONNX", "Open Neural Network Exchange is a common file format for models."], ["NPU", "A neural processing unit is the part of a chip made for running AI models."], ["Grad-CAM", "Grad-CAM is a heatmap of the image areas that influenced the decision."], ["Validation set", "The validation set contains the photos kept aside to check the model during training."], ["Confidence interval", "A confidence interval is the range in which the true accuracy is likely to be."], ["Epoch", "An epoch is one full pass through the training photos."], ["Precision and recall", "Precision shows how often a “defective” result is correct. Recall shows how many of the moldy slices were found."], ["Quantization", "Quantization stores a model in smaller numbers so that it runs faster. It has not been done in this project yet."]]},
        {title: "Source files and references", files: [["Report", "The report explains the method, results and limits.", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/SmartQC_Project_Report.pdf"], ["train.py", "This file contains the data split, model and training settings.", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/train.py"], ["eval_metrics.py", "This file reproduces the 129-photo validation result.", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/eval_metrics.py"], ["smartqc_main.py", "This file is the desktop application.", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_main.py"], ["Batch results", "This file lists the result and confidence for all 352 photos.", "https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_batch_results.csv"], ["Sample photo", "This photo is also in the training set, so it shows how the demo works, not how accurate it is. Photo by Vincent van Zeijst, CC BY-SA 4.0.", "https://commons.wikimedia.org/wiki/File:Slice_of_bread_with_mould_%281%29.jpg"], ["MobileNetV2 paper", "Sandler et al. (2018) present the network used in this project, in “MobileNetV2: Inverted Residuals and Linear Bottlenecks”.", "https://arxiv.org/abs/1801.04381"], ["Grad-CAM paper", "Selvaraju et al. present the heatmap method used in this project, in “Grad-CAM: Visual Explanations from Deep Networks via Gradient-based Localization”.", "https://arxiv.org/abs/1610.02391"]]}
      ],
      media: [
        ["media/smartqc_result.jpg", "The application marks a moldy slice as defective and logs each inspection."],
        ["media/smartqc_heatmap_app.jpg", "The heatmap is shown beside the inspected photo."],
        ["media/smartqc_web_demo.jpg", "The web demo shows its result for the sample photo."],
        ["media/moldy_bread_slice.jpg", "This sample photo can be used in the web demo. Photo by Vincent van Zeijst, CC BY-SA 4.0, resized."],
        ["media/confusion_matrix.jpg", "The confusion matrix covers 129 validation images."],
        ["media/roc_curve.jpg", "The ROC curve was measured on the validation set."],
        ["media/smartqc_training.jpg", "The training log covers 12 epochs."], ["media/smartqc_aihub.png", "Qualcomm AI Hub shows the finished compile job for the Snapdragon X Elite."],
        ["media/smartqc_video.mp4", "This video demonstrates the project in 2 min 48 s.", "media/smartqc_video_cover.jpg"]
      ]
    },
    {
      id: "cynlr-program-plan",
      title: "CynLr Engineering Program Management (EPM) Proof of Concept",
      subtitle: "Program plan for robotic track and grasp",
      type: "Product and program",
      featured: true,
      summary: "This is an engineering program plan for a robotic system that tracks moving objects and picks them up. It covers work breakdown, dependencies, effort, risks, KPIs and review gates.",
      result: "The plan organizes 138 tasks across 9 workstreams, with 604 estimated hours and 21 KPIs.",
      info: [["Made for", "CynLr engineering program management assignment"], ["When", "October 2026"], ["Tools", "Asana, Microsoft Excel"]],
      links: [["GitHub", GH + "CynLr-EPM-PoC"], ["Report", GH + "CynLr-EPM-PoC/blob/main/Report.pdf"]],
      facts: [["138", "tasks: 41 activities and 97 subtasks"], ["604", "person-hours estimated"], ["21", "KPIs: 13 leading and 8 lagging"]],
      brief: [
        ["Problem", "A robot had to track moving objects, then grasp them. Many teams and outside vendors had to work in the right order."],
        ["Contribution", "I turned the brief into a full program plan with a work breakdown, dependencies, effort, risks, KPIs and review gates."],
        ["Outcome", "A plan of nine workstreams and 604 estimated hours, documented in Asana, Excel and a report."],
        ["Main limit", "It is a planning exercise. The robot was not built, and no dates or owners are assigned yet."]
      ],
      short: "This project is a program plan for a robotic system that follows moving objects on a conveyor and then picks them up. It was prepared for an assignment from CynLr. The work covers planning, not building the robot. The plan has 138 tasks, 604 estimated hours, a risk assessment, and review gates at which the team decides whether to continue.",
      story: [
        ["Problem statement", "A robot must follow a moving object and then pick it up. The work needs robotics, vision, software, mechanical, electronics and purchasing teams, along with outside suppliers. If the work is done in the wrong order, time and money are lost. My responsibility was the program plan, not the robot itself."],
        ["Basic principle", "A robot cannot pick up an object unless it knows where the object is, so tracking must come before picking up. Tracking is reliable only when the camera measures positions correctly, so calibration must come before tracking. These two facts set the order of the whole plan."],
        ["Planning decisions", "The program was divided into two phases. The first shows that the robot can track an object, and the second adds picking it up. There is a review between them, because the second phase needs an estimated 192 hours and should not begin until tracking works reliably."],
        ["Methodology", "The work was divided into tasks small enough for one role. The links between tasks were then recorded, and the effort was estimated by the skill required.", [["138 tasks", "are divided into 41 activities and 97 subtasks across 9 workstreams."], ["604 hours", "are estimated across 31 sub-activities."], ["21 KPIs", "include 13 leading indicators and 8 lagging indicators."]]],
        ["Risk assessment", "The plan defines a response for each main risk.", [["Late parts", "The team moves independent work forward, finds a substitute, and reports the impact at the next review."], ["Unreliable tracking", "The team stays in Phase 1, finds the cause, and repeats the test."], ["A blocked team", "The program manager finds the responsible person, checks the delay, and escalates if the issue remains open."], ["Safety", "The team checks the emergency stop, safe zones and movement limits before full testing."]]],
        ["Limitations", "Owners, dates and KPI targets have not been assigned, because they must be agreed with the project team. The hours are first estimates and must be confirmed by each team lead."],
        ["Conclusion", "The plan shows that the step with the most risk, which is tracking here, should be proven before money and time are spent on the step that depends on it."]
      ],
      sections: [
        {title: "Planning workflow", flow: [["Split into phases", "The robot first follows, then picks up."], ["Break down the work", "The work has 9 workstreams and 138 tasks."], ["Map dependencies", "Links inside and outside the project are recorded."], ["Estimate effort", "The 31 sub-activities are matched to skills."], ["Set risks and KPIs", "Each risk has a response, and progress has a measure."], ["Add review gates", "The review decides go, no-go or revise."]]},
        {title: "Program structure", table: [["Workstream", "Purpose"], ["Phase 1: track moving objects", "This phase shows tracking with a robot, camera and conveyor."], ["Phase 2: track and grasp", "This phase adds picking up, a gripper and a moving robot base."], ["Hardware and integration", "This work brings the robot, conveyor and camera together safely."], ["Testing and validation", "This work defines the test cases, runs them and records performance."], ["External dependencies", "This work covers vendors, imported parts and robot support."], ["Risks and decisions", "This work records risks, constraints and decisions."], ["Program management", "This work covers milestones, blockers and coordination."], ["Resource and effort planning", "This work sets the skills and hours for each activity."], ["Final review", "This work covers the results, findings and handover."]]},
        {title: "Effort estimation by workstream", bars: [["Phase 2: track and grasp", 192], ["Phase 1: track moving objects", 124], ["Hardware and integration", 80], ["Testing and validation", 64], ["External dependencies", 52], ["Program management", 40], ["Final review", 36], ["Risks and decisions", 16]], barUnit: "hours", text: ["Phase 2 accounts for almost a third of the total effort, so a review gate comes before it. Money and time are spent on picking up only after tracking has been proven."]},
        {title: "Phase 1 work breakdown", table: [["Step", "Role and estimated effort"], ["1. Define the experiment", "Program manager, 4 hours"], ["2. Check robot and conveyor are available", "Robotics engineer, 4 hours"], ["3. Set up the camera and sensing", "Vision engineer, 12 hours"], ["4. Calibrate camera and positions", "Vision engineer, 16 hours"], ["5. Develop object tracking", "Vision and ML engineer, 40 hours"], ["6. Connect tracking to the robot", "Robotics and software engineer, 24 hours"], ["7. Run tracking experiments", "Robotics and vision team, 24 hours"], ["8. Analyze results and hold the review", "The review decides go, no-go or revise."]], text: ["Each step is needed for the next one. Calibration comes before tracking, because a small position error at that stage would affect all later work."]},
        {title: "Phase 2 work breakdown", table: [["Step", "Role and estimated effort"], ["1. Define the experiment", "Program manager, 4 hours"], ["2. Confirm the robot and its rail are available", "Robotics engineer, 4 hours"], ["3. Prepare the rail setup", "Robotics and mechanical engineer, 20 hours"], ["4. Connect the robot and rail", "Robotics engineer, 40 hours"], ["5. Develop track and grasp", "Robotics and ML engineer, 60 hours"], ["6. Add the gripper", "Mechanical and robotics engineer, 32 hours"], ["7. Run grasping experiments", "Robotics and vision team, 32 hours"], ["8. Check multi-robot use and hold the review", "The review decides go, no-go or revise."]]},
        {title: "Risk register", table: [["Risk", "Planned action"], ["Simulation tools are limited, so some problems appear only on real hardware.", "The team uses the available tools and records what they cannot show."], ["Outside manufacturing partners run late.", "The team confirms hardware availability early."], ["Imported parts take longer than planned.", "The team tracks lead times and finds alternatives."], ["Robot software libraries cannot coordinate robots in real time.", "The team checks coordination needs before integration starts."], ["FANUC software access or support is limited.", "The team contacts FANUC support as soon as access blocks the work."], ["Hardware and software do not work together as expected.", "The team checks communication between all parts before end-to-end tests."], ["Tracking or picking up is not reliable enough.", "The team starts with controlled experiments, then adds harder objects and motion."]]},
        {title: "Performance indicators", table: [["Area", "Example KPIs"], ["External dependencies", "The team counts the open blockers and the average time to resolve one."], ["Research and development", "The team counts the milestones completed and the integration defects resolved."], ["Infrastructure", "The team checks that the robot, camera, conveyor and gripper are ready."], ["Testing", "The team measures how often tracking, picking up and the full process succeed."], ["Delivery", "The team counts the milestones met and the critical issues left at handover."]]},
        {title: "Terms", table: [["Term", "Definition"], ["Track", "To track means to follow a moving object and know its position."], ["Grasp", "To grasp means to pick up an object and hold it."], ["PoC", "A proof of concept is a small build that shows an idea can work."], ["RTU", "A rail transfer unit is a rail that moves the robot. It is also called the seventh axis."], ["End-of-arm tooling", "End-of-arm tooling is the part on the robot’s hand, such as a gripper."], ["Calibration", "Calibration makes the position measurements of the camera, conveyor and robot agree."], ["KPI", "A key performance indicator is a number that shows progress."], ["Leading and lagging", "Leading indicators give an early warning. Lagging indicators show the final result."], ["Review gate", "A review gate is a meeting that decides go, no-go or revise."], ["Person-hour", "A person-hour is one person working for one hour."]]},
        {title: "Source files and references", files: [["Report", "The report presents the full plan in 12 pages.", "https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/Report.pdf"], ["Asana export", "The export contains all tasks and subtasks.", "https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/CynLr_EPM_PoC_Asana.xlsx"], ["Effort and KPI workbook", "The workbook contains the hours by activity and all 21 KPIs.", "https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/CynLr_EPM_PoC_Resource_Effort.xlsx"]]}
      ],
      media: [
        ["media/cynlr_plan.jpg", "Phase 1 of the plan is shown in Asana, with the number of subtasks beside each activity."],
        ["media/cynlr_phase2.jpg", "This view shows the Phase 2 activities."],
        ["media/asana_overview.png", "This view shows the nine workstreams."],
        ["media/cynlr_dependencies.png", "This view shows the external dependencies."],
        ["media/cynlr_effort.png", "This view shows the resource and effort planning."],
        ["media/cynlr_kpis.png", "This view shows the program management tasks, with the KPI and progress-balancing subtasks."],
        ["media/cynlr_dashboard.jpg", "The Asana dashboard shows all 138 tasks as incomplete, because this was a plan and not a program that was carried out."]
      ]
    },
    {
      id: "product-space-growth",
      title: "Product Space Interview Growth Strategy",
      subtitle: "Product strategy proposal",
      type: "Product and program",
      thumb: "media/product_space_loop_thumb.jpg", // smaller picture for the homepage card
      summary: "This product growth strategy turns one-time interview videos into weekly practice. It covers target users, prioritized bets, success metrics and experiments.",
      result: "The 7-page proposal sets out 3 bets, 5 experiments and a 90-day plan.",
      info: [["Made for", "Product Space, as a candidate proposal"], ["When", "October 2026"], ["Methods", "Jobs-to-be-Done, RICE, North Star metric, A/B test design"]],
      links: [["Proposal", GH + "Product-Space-Interview-Growth-Strategy/blob/main/Documentation.pdf"], ["GitHub", GH + "Product-Space-Interview-Growth-Strategy"]],
      facts: [["3", "bets, chosen because each can be tested in weeks"], ["5", "experiments with a ship or kill rule"], ["90", "days, from baseline to scale"]],
      diagram: true, // the page and pop-up open with the thumb picture below
      brief: [
        ["Problem", "Learners watch an interview once and do not return."],
        ["Contribution", "I wrote a growth strategy that covers causes, target users, three bets, metrics, experiments and a 90-day plan."],
        ["Outcome", "A 7-page proposal with five experiments, each with a clear rule to ship or stop."],
        ["Main limit", "I had no access to the product or its data, so targets are hypotheses."]
      ],
      short: "This proposal explains how Product Space could bring back more learners after they watch an interview video. It suggests turning each interview into practice, in which the learner watches, answers the same question, compares the two answers, and tracks progress. The proposal was prepared without access to company data, so each suggestion is written as an idea that can be tested.",
      story: [
        ["Problem statement", "Learners watch an interview video once and do not return. Free interviews are widely available, so producing more videos would not solve this problem."],
        ["Basic principle", "Learners return to a product when it helps them improve and makes that improvement visible. Watching a video does not show progress, but practice does. The interview should therefore be the start of practice, not the end."],
        ["Target users", "Final-year students and career switchers were selected as the first group, because their interviews are close and they need to practice now."],
        ["Proposed strategy", "The strategy has three product bets.", [["Practice", "The learner answers the same question as the guest and compares the two answers. This bet has high impact and needs little effort."], ["Role and routine", "Interviews are organized by target role, and a new interview is released each week to build a habit."], ["Trust", "Guests are verified and follow one standard format, because learners act only on advice they trust."]]],
        ["Measurement framework", "The main measure is the number of learners who return in a later week, rather than the number of views. Views can rise through autoplay and short clips without anyone learning more."],
        ["Experimental design", "The feature would be released to one group and compared with a control group that does not receive it. Without a control group, an improvement could come from learners who were already motivated. The practice question would be kept only if 20% of viewers begin it and seven-day return improves. The complete plan covers 90 days, in which the team measures, launches, and then expands the features that work."],
        ["Limitations", "The proposal was written without company data and without learner interviews. The causes and targets are therefore assumptions, and the first month of the plan is used to test them."],
        ["Conclusion", "The proposal treats growth as a series of small tests. The rule for stopping an idea should be set before its test begins."]
      ],
      sections: [
        {title: "Learner journey", flow: [["Discover", "The learner finds a shelf for the target role."], ["Watch", "The learner watches a structured interview."], ["Practice", "The learner answers the same question."], ["Compare", "The learner sees the practitioner’s answer."], ["Track", "The learner sees progress and the next interview."], ["Ask", "The learner suggests a question for the next guest."]]},
        {title: "Prioritization of ideas", table: [["Idea", "Decision"], ["Practice question after each interview", "This idea comes first, because it has high reach, high impact and low effort."], ["Shelf for the learner’s target role", "This idea comes first, because it has high reach and low effort."], ["Verified guest badge and summary card", "This idea comes first, because it has high impact and low effort."], ["Weekly series, clips and community questions", "These ideas come next."], ["Search pages for each company and question", "This idea comes later, because it has high effort and low confidence."], ["Heavy gamification, AI-made interviews", "These ideas are not planned now."]], text: ["Ideas were scored high, medium or low on reach, impact, confidence and effort. The scores reflect my own judgment rather than measured data."]},
        {title: "Experiments", table: [["Test", "Ship if"], ["Practice prompt after an interview", "At least 20% of viewers start practicing, and 7-day return improves."], ["Role-based shelf", "Interview opens within 7 days rise by 20%."], ["Verified badge and summary card", "Completion rises by 10%, or the trust score rises by 0.3."], ["Weekly release with reminder", "Week-4 retention improves by 5 points over the control group."], ["Clip styles", "The style with the best click-through is kept."]]},
        {title: "Target metrics", table: [["Stage", "What is measured", "Target to test"], ["Discovery", "This is the share of new users who open an interview in their first 7 days.", "The share rises by 30% in 60 days, after a baseline is measured."], ["Activation", "This is the share of people who watch at least 60%, and who start practicing.", "At least 40% watch and 25% practice."], ["Retention", "This compares interview users who are still active in week 4 with other users.", "The rate is 1.5 times that of non-users."], ["Credibility", "This is the rating given after each interview.", "The average is 4.3 out of 5, with 80% rated 4 or more."], ["Loop health", "This counts questions sent in, sign-ups from clips and practice completed.", "The numbers rise every week."], ["Business", "This covers paid conversion and the cost per weekly learner.", "Conversion goes up and cost goes down."]], text: ["These values are first estimates to be tested, not results."]},
        {title: "Risk register", table: [["Risk", "Planned action"], ["There are not enough guests.", "The team builds a list from past learners and guests, and offers them visibility and ready-made clips."], ["Quality drops as more interviews are made.", "The team keeps the quality check and the fixed format, and reviews ratings every month."], ["Views rise but learning does not.", "The team tracks returning learners and completed practice, not views."], ["Production costs more than it brings in.", "The team tracks the cost per weekly learner and reuses each recording."], ["Free interviews reduce paid course sales.", "Interviews stay open, but feedback and progress tracking need a sign-up or a paid plan."]]},
        {title: "Exclusions from scope", list: ["AI-generated interviews were excluded, because they could reduce trust before it is built.", "Heavy gamification was excluded until the core practice cycle has been tested.", "A paywall on everything was excluded, because fewer learners would find the interviews."]},
        {title: "Terms", table: [["Term", "Definition"], ["North Star metric", "The North Star metric is the one number that best shows the value users receive."], ["RICE", "RICE ranks ideas by reach, impact, confidence and effort."], ["A/B test", "An A/B test shows two versions to two groups and compares the results."], ["Holdout group", "A holdout group does not get the change, which allows a fair comparison."], ["Retention", "Retention is the share of users who come back."], ["Guardrail", "A guardrail is a number that must not get worse while another improves."], ["Jobs-to-be-Done", "Jobs-to-be-Done is a framework that describes what a user is trying to achieve."]]},
        {title: "Source files and references", files: [["Proposal", "The proposal has 7 pages and gives the complete reasoning.", "https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy/blob/main/Documentation.pdf"], ["Notes", "The notes give a short explanation of each section.", "https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy"]]}
      ],
      media: [["media/product_space_summary.jpg", "Page 1 presents the thesis, bets and likely causes."], ["media/product_space_loop.jpg", "Page 3 presents the channels and the learner loop."], ["media/product_space_metrics.jpg", "Page 5 presents the content loop and metrics."], ["media/product_space_experiments.jpg", "Page 6 presents the priorities and experiments."], ["media/product_space_plan.jpg", "Page 7 presents the 90-day plan, costs and risks."]]
    },
    {
      id: "nifty-50-prediction",
      thumb: "media/stock_thumb.jpg", // smaller picture for the homepage card
      title: "Stock Market Price Prediction & Analysis Using Python",
      subtitle: "Next-day NIFTY 50 forecasting with an LSTM",
      type: "AI and data",
      summary: "This project uses an LSTM neural network to forecast the next day’s NIFTY 50 closing price from past prices. It was evaluated on both price error and direction.",
      result: "The model reached an average price error of 1.62% and a directional accuracy of 52% over 274 test days.",
      info: [["Made for", "Course project, sixth semester"], ["When", "March – May 2026"], ["Team", "2 students"], ["Tools", "Python, TensorFlow/Keras, Pandas, NumPy, scikit-learn, yfinance"]],
      links: [["GitHub", GH + "Stock-Market-Price-Prediction-and-Analysis-Using-Python"]],
      facts: [["1.62%", "average price error (MAPE)"], ["52%", "of up or down moves called right"], ["274", "trading days in the test period"]],
      brief: [
        ["Problem", "Can a neural network use past prices to say something useful about tomorrow’s NIFTY 50 close?"],
        ["Contribution", "In a team of two, I collected the data, wrote the code, trained the LSTM and wrote the report."],
        ["Outcome", "1.62% average price error, but only 52% of up or down moves called right."],
        ["Main limit", "A simple guess, that tomorrow equals today, does better. So it should not be used for trading."]
      ],
      short: "This study tests whether a long short-term memory (LSTM) network can predict the next day’s NIFTY 50 closing price from six years of historical prices. The model had a mean absolute percentage error of 1.62% and a directional accuracy of 52%. A naive baseline, which assumes that tomorrow’s price equals today’s, produced a lower error. This shows why a model must always be compared with a simple guess.",
      story: [
        ["Research question", "The study asks whether the next day’s NIFTY 50 closing price can be predicted from past prices alone. It was conducted by a team of two. I collected the data, wrote the code, trained the model and prepared the report."],
        ["Basic principle", "Prices come in order, and that order may contain a pattern. However, each day’s price is usually close to the previous one, so a small error is easy to get and proves little about the model. A useful model must do better than the assumption that tomorrow’s price equals today’s."],
        ["Model selection", "Three main decisions were made.", [["LSTM network", "This network reads data in order and can keep or forget earlier information."], ["Closing price only", "Using one input kept the first model simple."], ["Chronological split", "A random split would have let the model see the future."]]],
        ["Methodology", "The dataset contains 1,477 trading days from 2019 to 2024. The model reads 60 days of closing prices and predicts the next day. It was trained on the earliest 80% of the data and tested on the most recent 274 days."],
        ["Results", "The price error is low, but the directional accuracy is close to a guess.", [["1.62%", "was the mean absolute percentage error."], ["52%", "of upward or downward movements were predicted correctly, which is close to a coin toss."], ["About 0.7%", "was the error of the naive baseline, estimated from the test chart."]]],
        ["Discussion", "The naive baseline has a lower error than the LSTM, so the model is not suitable for trading. I found this when I compared the two after the course."],
        ["Limitations", "The prices were scaled using the full period before the data was divided, which gave the model a small amount of information about the future. Simpler models were also not compared at the start of the study."],
        ["Future work", "A later study would predict the daily change rather than the price, so that the model cannot score well by staying close to the previous value. Each version would also be compared with the naive baseline over several time periods."],
        ["Conclusion", "A low price error alone does not prove that a model is useful. Forecasting models should be compared with a naive baseline and tested on more than one measure."]
      ],
      sections: [
        {title: "System workflow", flow: [["Collect", "The data covers 1,477 trading days from 2019 to 2024."], ["Clean and add indicators", "After this step, 1,428 days remain."], ["Explore", "Trends, returns and correlation are studied."], ["Make windows", "The model reads 60 days and predicts the next."], ["Train", "The oldest 80% of the data is used."], ["Test", "The most recent 20% is used."]]},
        {title: "Detailed procedure", table: [["Step", "Description"], ["1. Download", "The data contains 1,477 trading days of NIFTY 50 prices from January 2019 to December 2024."], ["2. Clean", "The data was checked for missing values and duplicates, and none were found."], ["3. Add indicators", "The 20- and 50-day averages, RSI, MACD and Bollinger Bands were added, which left 1,428 days."], ["4. Scale", "The closing prices were scaled to between 0 and 1."], ["5. Make windows", "Each example is 60 days of closing prices, and the answer is the next day’s price."], ["6. Split by date", "The 1,094 older windows were used for training, and the 274 recent ones for testing."], ["7. Train", "The model was trained for up to 50 passes with 32 windows at a time, and stopped early when it no longer improved."], ["8. Measure", "The price error, R² and directional accuracy were measured."]]},
        {title: "Detailed results", table: [["Measure", "Test period"], ["Mean absolute percentage error (MAPE)", "1.62%"], ["Mean absolute error", "383 points"], ["RMSE", "458 points"], ["R²", "0.91"], ["Directional accuracy", "52%"]], text: ["The predicted line follows the real one closely, so the error looks small. However, each day’s price is usually close to the previous one, and a directional accuracy of 52% is close to a guess."]},
        {title: "Comparison with the naive baseline", table: [["Method", "Average error"], ["LSTM model", "1.62%"], ["Naive baseline: tomorrow equals today", "About 0.7%"]], text: ["The naive baseline has less than half the error of the model. This comparison was added after the course. The value of 0.7% was estimated from the test chart in the notebook and is therefore approximate.", "The chart explains the difference: the predicted line is smooth, responds late and remains below the actual price on most days."]},
        {title: "Network architecture", table: [["Layer", "Function", "Trainable parameters"], ["LSTM, 128 units", "This layer reads the 60 days in order.", "66,560"], ["Dropout, 20%", "This layer switches off random units during training to limit overfitting.", "0"], ["LSTM, 64 units", "This layer turns the sequence into one summary.", "49,408"], ["Dropout, 20%", "This layer has the same function as the dropout layer above.", "0"], ["Dense, 32 units", "This layer combines the summary.", "2,080"], ["Dense, 1 unit", "This layer gives the predicted price.", "33"]], text: ["The network has 118,081 trainable parameters, learned from 1,094 training examples."]},
        {title: "Detailed limitations", list: ["The model does not beat the naive baseline, which assumes that tomorrow equals today.", "Prices were scaled using the full period before splitting, which gives the model a small amount of information about the future.", "The sector chart uses manually entered figures rather than values calculated from the data, so it is not treated as a result.", "The direction score compares changes in the predicted line with changes in the real one. A stricter test would compare each prediction with today’s real price.", "The saved training log and the loss chart come from different runs. One complete run from start to end is required.", "The report has some figures that differ from the notebook. This page uses the notebook.", "One index and one test period are not enough to generalize."]},
        {title: "Terms", table: [["Term", "Definition"], ["NIFTY 50", "The NIFTY 50 is an index of 50 large companies on India’s National Stock Exchange."], ["LSTM", "Long short-term memory is a type of neural network for data in sequence."], ["MAPE", "Mean absolute percentage error is the average error as a percentage."], ["RMSE", "Root mean squared error is an average error that gives more weight to large errors."], ["R²", "R² shows how much of the movement the model explains, where 1 is perfect."], ["Baseline", "A baseline is the simplest prediction that a model must beat."], ["Data leakage", "Data leakage happens when information from the test period enters the training."]]},
        {title: "Source files and references", files: [["Notebook", "The notebook contains all the code and outputs from start to finish.", "https://github.com/samaythakur/Stock-Market-Price-Prediction-and-Analysis-Using-Python/blob/main/Demonstration.ipynb"], ["Report", "This is the written course report.", "https://github.com/samaythakur/Stock-Market-Price-Prediction-and-Analysis-Using-Python/blob/main/Report%20%26%20PPT/Report.pdf"], ["LSTM paper", "Hochreiter and Schmidhuber (1997) present the network used in this project, in “Long Short-Term Memory”, Neural Computation 9(8), pages 1735 to 1780.", "https://doi.org/10.1162/neco.1997.9.8.1735"]]}
      ],
      media: [["media/result.jpg", "The chart compares the actual and predicted price, with the training loss."], ["media/image2.jpg", "The charts show moving averages and Bollinger Bands. The sector chart uses hand-entered figures."], ["media/image1.jpg", "The charts show feature correlation and daily returns."]]
    },
    {
      id: "thermal-power-plant-plc",
      thumb: "media/plc_ladder_1.png",
      title: "Automation of Thermal Power Plant Using PLC Ladder Logic",
      subtitle: "Safe startup and shutdown sequence",
      type: "Automation",
      summary: "This PLC ladder logic program automates the startup of nine thermal power plant machines in a fixed, safe sequence. A single Stop control switches everything off.",
      result: "The program completes the full startup sequence in about 40 seconds, using 19 rungs and 8 timers.",
      info: [["Made for", "Course project, sixth semester"], ["When", "April – May 2026"], ["Team", "3 students"], ["Tools", "Allen-Bradley CompactLogix, Studio 5000, ladder logic"]],
      links: [["GitHub", GH + "Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic"], ["Report", GH + "Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic/blob/main/Report/Report.pdf"]],
      facts: [["9", "machines, from draft fan to ash pump"], ["8", "timers of 5 seconds between stages"], ["19", "rungs of ladder logic"]],
      brief: [
        ["Problem", "Power plant machines must start in a strict order. Starting them by hand invites mistakes."],
        ["Contribution", "In a team of three, I planned the machine order, wrote the ladder logic, tested it and wrote the report."],
        ["Outcome", "19 rungs of logic, with a 5-second wait between machines, documented in a report."],
        ["Main limit", "It moves on after a set time, without checking sensors."]
      ],
      short: "This project is a programmable logic controller (PLC) program that starts nine thermal power plant machines in a fixed, safe sequence with one button. There is a 5-second gap between machines, and one Stop button switches off all the machines together. The work was completed as a course project.",
      story: [
        ["Problem statement", "The machines in a power plant must start in a defined order. If the burner lights before air is flowing, fuel and gases can collect, which is dangerous. A person can forget a step, so the sequence should be controlled by a program. The project was completed by a team of three. I planned the sequence, wrote the ladder logic, tested it and prepared the report."],
        ["Basic principle", "A thermal power plant burns fuel to produce steam, and the steam drives a turbine to generate electricity. Fire needs air, steam needs fire, and the generator needs steam. Each machine therefore depends on an earlier one, and this gives the starting sequence."],
        ["Design decisions", "Three decisions shaped the control program.", [["PLC platform", "The controller is built for heat, dust and vibration, and it repeats the same sequence every time."], ["Single control relay", "One Stop button can switch off the entire plant."], ["5-second interval", "A fixed delay is simple to test and explain."]]],
        ["Methodology", "When the operator presses Start, a control relay switches on and stays on. The first fan starts, and a 5-second timer runs before the next machine starts. The order is the two fans, burner, boiler heater, steam valve, generator, cooling pump, conveyor and ash pump. When Stop is pressed, the relay switches off, all nine machines stop, and the timers reset."],
        ["Results", "The program has 19 rungs and 8 timers, and a complete startup takes about 40 seconds. It was developed as a course project and has not been connected to a physical plant."],
        ["Limitations", "The sequence is controlled by time and does not check the machines.", [["Machine fails to start", "The program continues to the next machine."], ["Stop wire breaks", "The program would not detect the fault."], ["Power failure", "Everything stays off until Start is pressed again, which is the safe behavior."]]],
        ["Future work", "The first improvement would be to add sensors, starting with an airflow check before the burner, because that mistake is the most dangerous. The Stop button would be wired so that a broken wire also stops the plant, and cooling would start before steam flows."],
        ["Conclusion", "The program gives the same startup sequence every time. It also shows that a timer alone does not confirm that a machine is ready, so a real plant would also need sensors."]
      ],
      sections: [
        {title: "Startup sequence", flow: [["Induced draft fan", "This fan gets the air moving."], ["Forced draft fan", "This fan feeds air to the furnace."], ["Burner", "The burner lights the fuel."], ["Boiler heater", "The heater makes steam."], ["Steam valve", "The valve lets the steam through."], ["Generator", "The generator produces power."], ["Cooling pump", "The pump helps to cool the steam."], ["Conveyor", "The conveyor keeps the fuel coming."], ["Ash pump", "The pump clears the ash."]]},
        {title: "Timing sequence", table: [["Time after Start", "What switches on", "Timer that starts"], ["0 s", "Induced draft fan", "Timer 1"], ["5 s", "Forced draft fan", "Timer 2"], ["10 s", "Burner", "Timer 3"], ["15 s", "Boiler heater", "Timer 4"], ["20 s", "Steam valve", "Timer 5"], ["25 s", "Generator", "Timer 7"], ["30 s", "Cooling pump", "Timer 8"], ["35 s", "Conveyor", "Timer 9"], ["40 s", "Ash pump", "No timer starts, because startup is complete."]]},
        {title: "Ladder logic structure", table: [["Rungs", "Function"], ["0", "This rung holds the Start and Stop buttons, with a latch that keeps the control relay on."], ["1 and 2", "The induced draft fan switches on, then timer 1 starts."], ["3 and 4", "The forced draft fan switches on, then timer 2 starts."], ["5 and 6", "The burner switches on, then timer 3 starts."], ["7 and 8", "The boiler heater switches on, then timer 4 starts."], ["9 and 10", "The steam valve opens, then timer 5 starts."], ["11 and 12", "The generator switches on, then timer 7 starts."], ["13 and 14", "The cooling pump switches on, then timer 8 starts."], ["15 and 16", "The conveyor switches on, then timer 9 starts."], ["17", "The ash pump switches on as the last machine."], ["18", "This rung resets timer 1 when the control relay is off."]], text: ["Timer names skip number 6, so there are eight timers. The report describes a turbine stage as well, but the final program does not include a separate output for it."]},
        {title: "Shutdown behavior", list: ["The control relay switches off.", "Every machine rung checks that relay, so all nine outputs go off together.", "All the timers go back to zero.", "The next Start begins from the first fan again.", "After a power cut, the plant also stays off until Start is pressed."]},
        {title: "Detailed limitations", list: ["Stages advance on time alone. A real plant would also check pressure, flow and temperature.", "There is no fault handling if a machine fails to start. The program checks its own output signals, not the machines.", "If the wire to the Stop button breaks, the program cannot detect it. Real plants wire Stop so that a broken wire also stops the plant, and add a separate emergency stop.", "The order is simplified. In a real plant, cooling water runs before steam reaches the turbine, and the coal supply is ready before the burner needs it.", "Some rung numbers and addresses in the report’s text differ from its ladder diagrams. This page follows the diagrams.", "The program was developed as a course project and has not been connected to a physical plant."]},
        {title: "Terms", table: [["Term", "Definition"], ["PLC", "A programmable logic controller is a strong industrial computer that controls machines."], ["Ladder logic", "Ladder logic is a programming style that looks like an electrical relay diagram."], ["Rung", "A rung is one line of ladder logic, with a condition and an action."], ["TON", "An on-delay timer waits for a set time and then gives a signal."], ["Latch, or seal-in", "A latch keeps a signal on after the button is released."], ["Induced and forced draft fans", "The induced draft fan pulls gases out of the furnace, and the forced draft fan pushes fresh air in."], ["Interlock", "An interlock is a rule that blocks an action until it is safe."], ["Normally closed button", "A normally closed button sends a signal until it is pressed."]]},
        {title: "Source files and references", files: [["Report", "The report lists every rung, timer and address.", "https://github.com/samaythakur/Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic/blob/main/Report/Report.pdf"], ["Repository", "The repository contains the report and the walkthrough video.", "https://github.com/samaythakur/Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic"]]}
      ],
      media: [["media/plc_sequence.png", "The figure shows the startup sequence."], ["media/plc_ladder_1.png", "The ladder logic is shown for rungs 0 to 7."], ["media/plc_ladder_2.png", "The ladder logic is shown for rungs 8 to 18."], ["media/plc_video.mp4", "This video explains the program in 3 min 35 s.", "media/plc_video_cover.jpg"]]
    },
    {
      id: "bread-quality-indicator",
      title: "AI-Based Bread Quality Indicator System",
      subtitle: "Gas sensing and camera AI on low-cost hardware",
      type: "Hardware",
      summary: "This low-cost embedded system combines a gas sensor with a camera-based image model. It detects bread spoilage and raises an alert on a web page.",
      result: "The prototype works, and its image model reached about 93% accuracy in validation.",
      info: [["Made for", "Mini project, sixth semester"], ["When", "February – June 2026"], ["Team", "4 students"], ["Tools", "ESP32-CAM, MQ-135, Arduino IDE, Python, TensorFlow/Keras, MobileNetV2, Flask"]],
      links: [["GitHub", GH + "AI-Based-Bread-Quality-Indicator-System"]],
      facts: [["2", "signals combined: gas and image"], ["5 s", "between image checks"], ["About 93%", "image accuracy in validation, read from the training graph"]],
      brief: [
        ["Problem", "A camera sees mold only once it is visible. A gas sensor can react to spoilage but cannot see it."],
        ["Contribution", "In a team of four, I shared the wiring, trained the image model, made the web page and wrote the report."],
        ["Outcome", "A working prototype. In the demos, the image model labeled the test slice as moldy and the web page raised the alert."],
        ["Main limit", "The whole system was never measured, and the demos do not show the gas alarm."]
      ],
      short: "This project is a low-cost prototype that detects bread spoilage by combining a gas sensor with a camera-based image model. In recorded demonstrations, the image model classified the test slice as moldy and the web page raised an alert. The image model reached a validation accuracy of about 93%. The accuracy of the complete system has not yet been measured.",
      story: [
        ["Problem statement", "Bread can begin to spoil before any change can be seen. The aim was to build a small, low-cost device that gives a warning. The project was completed by a team of four. I shared the wiring, trained the image model, developed the web page and prepared the report."],
        ["Basic principle", "Spoiling food releases gases, and visible mold appears later. These are two different signs. A gas sensor can detect the first, and a camera can detect the second. Using both covers more cases than using only one."],
        ["Design decisions", "Each task was placed where it works best.", [["Gas detection on the board", "It does not depend on the laptop or the Wi-Fi connection."], ["Image model on a laptop", "The board does not have enough memory to run the model."], ["Either sign is enough", "Missing spoiled food is worse than a false alarm."]]],
        ["System design", "The ESP32-CAM board reads the MQ-135 gas sensor and is programmed to switch on a red light and a buzzer when gas is detected. Every five seconds, it also sends a photo to the laptop, where the model classifies it as fresh or moldy. A web page asks for both results every two seconds and shows the final decision."],
        ["Model training", "The image model is based on MobileNetV2, which has already learned from general images. Only a small new part was trained on photos of bread, which come from a public dataset on Kaggle. Training stopped after 12 rounds, when the result no longer improved.", [["About 93%", "was the highest validation accuracy, read from the training graph."], ["0.25, not 0.5", "is the limit for mold. It catches more mold but gives more false alarms."]]],
        ["Fault analysis", "In one test, the model classified the bread as moldy, but the event log ended with “FRESH”. The board was resetting the final result whenever the gas reading was normal. The web page now makes the final decision from both signals, and the log in the later demonstration ends with “SPOILED”."],
        ["Results", "In the recorded demonstrations, the model classified the test slice as moldy and the web page displayed “SPOILED”. The gas sensor reported “FRESH” in the same recordings. The overall accuracy of the system was not measured."],
        ["Limitations", "The prototype has four known limitations.", [["Gas alarm not yet proven", "The recorded demonstrations show only the camera raising an alert."], ["Mold without gas", "The result appears on the web page, but the buzzer remains silent and the green light stays on."], ["Delayed buzzer", "The code waits about four seconds after the red light before the buzzer starts."], ["Other odors", "They can cause a false alarm."]]],
        ["Future work", "The gas alarm would first be tested separately with a known gas source. The camera result would then be connected to the buzzer, and errors would be counted on a fixed set of fresh and spoiled samples. The image classification work was developed further in SmartQC."],
        ["Conclusion", "The prototype shows camera-based detection of mold on low-cost hardware. It also shows that each part must be tested separately, because one working part can hide a fault in another."]
      ],
      sections: [
        {title: "System workflow", flow: [["Sense", "The MQ-135 checks for spoilage gases."], ["Capture", "The ESP32-CAM takes a photo every 5 seconds."], ["Classify", "A laptop labels it fresh or moldy."], ["Decide", "The dashboard says spoiled if either signal does."], ["Alert", "Gas triggers the red LED and buzzer. Both signals show on the dashboard."]]},
        {title: "Detailed procedure", table: [["Step", "Description"], ["1. Gas check", "The MQ-135 board gives a yes or no signal. It is read about ten times a second when there is no alert."], ["2. Local alert", "A yes signal switches on the red LED at once and the buzzer about four seconds later. A no signal keeps the green LED on."], ["3. Photo", "Every 5 seconds, the ESP32-CAM sends a photo to the laptop over Wi-Fi."], ["4. Prepare", "The laptop resizes the photo to 128 × 128."], ["5. Classify", "MobileNetV2 gives a mold score from 0 to 1. A score above 0.25 counts as moldy."], ["6. Reply", "The laptop returns fresh or moldy, with a confidence score."], ["7. Dashboard", "The web page asks the board for both results every 2 seconds and shows live video."]], text: ["The mold limit is 0.25 instead of 0.5, so the system favors the detection of mold and accepts more false alarms."]},
        {title: "Image model parameters", table: [["Setting", "Value"], ["Base model", "The base model is MobileNetV2, which was already trained on everyday pictures. Its layers were frozen."], ["Photo size", "128 × 128"], ["Photos in the dataset", "The dataset has 649 photos, with 297 fresh and 352 moldy."], ["Split", "The model used 80% of the photos for training and 20% for validation."], ["Training", "Training ran for up to 15 rounds and stopped after 3 rounds without improvement."], ["Best validation accuracy", "The best accuracy was about 93%, at round 9 of 12."]], text: ["The graph is in the report. Its steps suggest that this run used an earlier, smaller set of about 71 validation photos.", "In the dataset on GitHub, 23 of the 129 photos set aside for validation have a copy or near copy in the training set. A result on that set would therefore be overestimated. The accuracy also uses a limit of 0.5, while the device uses 0.25."]},
        {title: "Detailed limitations", list: ["The complete system was demonstrated but not measured.", "The recorded demos do not show the gas sensor raising an alert.", "The light and buzzer respond to the gas sensor only. Mold seen by the camera shows on the dashboard but does not sound the buzzer.", "While the board waits for the laptop’s answer, it cannot check the gas sensor.", "The gas sensor gives a yes or no signal, so it cannot show how spoiled the bread is.", "When gas is detected, the code pauses for about six seconds, so nothing else is checked in that time.", "Image results depend on lighting and camera position.", "The report describes an earlier version in some places, such as the pins and the gas readings. This page follows the code and the demo videos."]},
        {title: "Terms", table: [["Term", "Definition"], ["ESP32-CAM", "The ESP32-CAM is a small, low-cost board with Wi-Fi and a camera."], ["MQ-135", "The MQ-135 is a gas sensor that reacts to gases such as ammonia."], ["Flask", "Flask is a small Python tool for building web servers."], ["HTTP POST", "HTTP POST is a way for one device to send data to another over a network."], ["Frozen layers", "Frozen layers are the parts of a pretrained model that stay unchanged during training."], ["Validation", "Validation checks a model during training on photos that were kept aside."], ["GPIO", "General-purpose input/output pins read signals or switch devices."]]},
        {title: "Source files and references", files: [["Report", "The report explains the design, wiring and code.", "https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System/blob/main/Report%20%26%20PPT/Report.pdf"], ["Image model and server", "This folder contains the training code and the Flask server.", "https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System/blob/main/Software%20Implementation/Bread%20CNN%20Code.py"], ["Repository", "The repository contains the dataset, hardware photos and demo videos.", "https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System"], ["MobileNetV2 paper", "Sandler et al. (2018) present the network used in this project, in “MobileNetV2: Inverted Residuals and Linear Bottlenecks”.", "https://arxiv.org/abs/1801.04381"]]}
      ],
      media: [["media/bread-quality-indicator.jpg", "The full setup is shown on the test board."], ["media/at_work.jpg", "The camera is held while the prototype is wired."], ["media/bread_camera.jpg", "This is the ESP32-CAM module."], ["media/bread_gas_sensor.jpg", "This is the MQ-135 gas sensor."], ["media/bread_training.jpg", "The training graph shows accuracy and loss over 12 rounds."], ["media/bread_video.mp4", "In this 10 s demo, the model says moldy and the page shows spoiled.", "media/bread_video_cover.jpg"]]
    },
    {
      id: "water-level-control",
      title: "Automatic Water Level Control System",
      subtitle: "Embedded sensing and pump control",
      type: "Hardware",
      summary: "This Arduino-based control system measures the water level in a tank with a non-contact ultrasonic sensor. It operates the pump automatically at set limits.",
      result: "The bench prototype responded correctly at both the full and empty limits.",
      info: [["Made for", "CPS & IoT internship, MSRIT"], ["When", "August 2024"], ["Team", "4 students"], ["Tools", "Arduino Uno, ultrasonic sensor, small pump, C/C++"]],
      links: [["GitHub", GH + "Automatic-Water-Level-Control-System"], ["Report", GH + "Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf"]],
      facts: [["No contact", "between the sensor and the water"], ["2", "limits decide when the pump runs"], ["Bench test", "with a card in place of the water surface"]],
      brief: [
        ["Problem", "Tanks overflow when someone forgets to switch off the pump."],
        ["Contribution", "In a team of four, I wrote the Arduino code and the report, and shared the wiring and testing."],
        ["Outcome", "A bench prototype that reacts to “full” and “empty” distances."],
        ["Main limit", "It was tested on a bench, not on a real tank."]
      ],
      short: "This project is an Arduino-based system that measures the water level in a tank with an ultrasonic sensor and controls the pump automatically. A distance of 20 cm or less from the sensor is treated as full, and 50 cm or more is treated as empty. Both limits were tested on a bench, with a card in place of the water surface.",
      story: [
        ["Problem statement", "Water pumps are often left running after a tank is full, which causes overflow and wastes water. The project was completed by a team of four. I wrote the Arduino code and the report, and I shared the wiring and testing."],
        ["Basic principle", "Pump control needs only one measurement, which is the distance between the sensor above the tank and the water surface. Because sound travels at a known speed, the travel time of an echo gives this distance. A short distance means a full tank, and a long distance means an empty one."],
        ["Design decisions", "Three decisions shaped the design.", [["Ultrasonic sensor", "It measures from above without touching the water, which reduces rust and dirt."], ["Arduino Uno", "The task is small, because it only reads one sensor and switches a few signals."], ["Two limits", "With a single limit, small waves would switch the pump on and off again and again."]]],
        ["Methodology", "The sensor sends an ultrasonic pulse, and the Arduino measures the time until the echo returns. The distance is then calculated and compared with the two limits.", [["20 cm or less", "The tank is full, and the code sends the signal to stop the pump."], ["50 cm or more", "The tank is empty, and the code sends the signal to run the pump."], ["Between 20 and 50 cm", "The previous state does not change."]]],
        ["Results", "The prototype responded correctly at both limits in a bench test that used a card in place of the water surface. The individual readings were not recorded, so the accuracy cannot be stated."],
        ["Limitations", "Sensors of this type often cannot measure distances below 20 to 25 cm, so the “full” limit lies too close to the sensor. If the sensor is disconnected, the reading is probably zero, and the code would treat the tank as full without a warning. If the water supply is empty, the pump would run dry."],
        ["Future work", "The “full” limit would be moved to about 30 cm, several readings would be combined for each decision, and a warning would be given when no echo returns. The system would then be tested on a real tank with a backup float switch."],
        ["Conclusion", "The bench test shows that two limits work for controlling the pump automatically. It also shows that the measuring range of a sensor must be checked before the limits are chosen."]
      ],
      sections: [
        {title: "System workflow", flow: [["Measure", "The sensor sends a sound pulse and times the echo."], ["Calculate", "The Arduino turns that time into a water level."], ["Compare", "The level is checked against two limits."], ["Switch", "The pump turns on or off."], ["Repeat", "The level is checked continuously."]]},
        {title: "Control limits", table: [["Distance to the water", "Meaning", "What the code does"], ["20 cm or less", "The tank is full.", "The code prints “tank is full”, sends the stop signals and sounds a 2-second tone."], ["Between 20 and 50 cm", "The level is in between.", "The code changes nothing, so the last state stays."], ["50 cm or more", "The tank is empty.", "The code prints “tank is empty”, sends the run signals and sounds a 1-second tone."]]},
        {title: "Sample calculation", list: ["The echo takes 1,160 microseconds.", "The distance is 1,160 × 0.01723, which is about 20 cm.", "A distance of 20 cm or less means full, so the pump switches off."]},
        {title: "Pin configuration", even: true, table: [["Arduino pin", "Used for", "Tank full", "Tank empty"], ["2", "Starts the sound pulse", "Same", "Same"], ["3", "Hears the echo", "Same", "Same"], ["5", "Buzzer", "2-second tone", "1-second tone"], ["7", "Output signal", "On", "Off"], ["8", "Output signal", "On", "Off"], ["9", "Output signal", "On", "On"]], text: ["These pins were read from the code shown in the demo video. The code repeats after a 10-millisecond pause."]},
        {title: "Detailed limitations", list: ["The recorded test used a card, not water, and readings were not logged. The accuracy therefore cannot be stated.", "“Full” is set at 20 cm, but waterproof sensors of this type often cannot measure closer than 20 to 25 cm. This limit is close to the edge of the measuring range.", "If no echo comes back, the reading is probably 0, which the code would treat as full. That stops the pump, which is the safer error, but no warning is given.", "Each decision uses one reading, so one bad echo can switch the pump.", "The speed of sound changes with temperature. A 10 °C change moves the reading by about 2%.", "The buzzer tone is set to 29 Hz, but Arduino’s tone function starts at 31 Hz.", "There is no separate sensor on the supply side to detect a dry source.", "The report also describes overflow backup, dry-run protection and online monitoring. These features are proposals for future work and were not built."]},
        {title: "Terms", table: [["Term", "Definition"], ["CPS", "A cyber-physical system is software that senses and controls physical processes."], ["IoT", "The Internet of Things means everyday devices connected to a network."], ["Arduino Uno", "The Arduino Uno is a small board that runs one program continuously."], ["Ultrasonic", "Ultrasonic sound is above the range of human hearing."], ["Hysteresis", "Hysteresis uses separate on and off points, so that a switch does not change repeatedly."], ["Dry running", "Dry running means that a pump runs with no water, which can damage it."], ["Blind zone", "The blind zone is the space right in front of a sensor where it cannot measure."]]},
        {title: "Source files and references", files: [["Report", "The report explains the components, working principle and safety.", "https://github.com/samaythakur/Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf"], ["Repository", "The repository contains hardware photos and the demo video that shows the code.", "https://github.com/samaythakur/Automatic-Water-Level-Control-System"]]}
      ],
      media: [["media/water-level-control.jpg", "The Arduino, sensor and pump are shown on the bench."], ["media/water_code.jpg", "The Arduino code treats 20 cm or less as full and 50 cm or more as empty."], ["media/water_test.jpg", "In the bench test, a card takes the place of the water."], ["media/water_video.mp4", "This video shows the bench test in 43 s.", "media/water_video_cover.jpg"]]
    },
    {
      id: "tic-tac-toe",
      opening: "Overview", // name of the first section. Without this line it is "Abstract"
      title: "Tic-Tac-Toe",
      subtitle: "A small desktop game in Python",
      type: "Software",
      summary: "This is a two-player desktop game built with Python and Tkinter. It detects wins and draws automatically.",
      result: "The game works and resets itself after every round.",
      info: [["When", "April 2024"], ["Tools", "Python, Tkinter"]],
      links: [["GitHub", GH + "Tic-Tac-Toe"]],
      facts: [["2", "players, taking turns"], ["8", "winning lines checked after every move"], ["Auto", "reset after a win or draw"]],
      brief: [
        ["Goal", "Learn how desktop interfaces respond to clicks."],
        ["Contribution", "I built a two-player game in Python that detects wins and draws."],
        ["Outcome", "A working game in one short file."],
        ["Main limit", "It has no computer opponent."]
      ],
      short: "This project is a two-player Tic-Tac-Toe game for the desktop, developed in Python with Tkinter to learn how a program responds to user actions. The program checks each move, detects wins and draws, and resets automatically after every round.",
      story: [
        ["Objective", "The aim was to learn how a desktop application responds to user actions, such as mouse clicks."],
        ["Basic principle", "The game has nine squares, and each one is empty, X or O. The program only needs to store these nine values and whose turn it is, and the screen shows them."],
        ["Design decisions", "Python was used with Tkinter, because Tkinter comes with Python and makes simple windows and buttons. The game data was kept separate from the screen, so that the rules are easy to check."],
        ["Methodology", "When a player selects an empty square, the program records the move, displays it, and checks the eight winning lines. A win is checked before a draw, because the final move can complete a line and fill the board at the same time."],
        ["Future work", "Planned extensions are a computer opponent, a score record, and automated tests for wins and draws."]
      ],
      sections: [
        {title: "System workflow", flow: [["Click", "A player picks a square."], ["Validate", "Filled squares are ignored."], ["Update", "The move is saved and drawn."], ["Check", "The rows, columns and diagonals are checked, then a draw."], ["Continue", "The turn passes to the other player, or the game shows the result and resets."]]},
        {title: "Detailed procedure", table: [["Step", "Description"], ["1. Start", "The program makes an empty 3 by 3 board and nine buttons. X plays first."], ["2. Click", "The program checks if the square is empty. If it is filled, nothing happens."], ["3. Save and draw", "The program saves X or O in the board data and shows it on the button."], ["4. Check for a win", "The program checks 3 rows, 3 columns and 2 diagonals."], ["5. Check for a draw", "If nobody has won and no square is empty, the game is a draw."], ["6. Next", "The program passes the turn to the other player, or shows the result and clears the board."]]},
        {title: "Detailed limitations", list: ["There is no computer opponent, so two players are required.", "It does not keep a score between games.", "X always plays first.", "The rules have no automatic tests yet."]},
        {title: "Terms", table: [["Term", "Definition"], ["Tkinter", "Tkinter is the tool for windows and buttons that comes with Python."], ["Event", "An event is an action to which the program responds, such as a click."], ["State", "The state is the information held by the program, which is the board and the current player."], ["Minimax", "Minimax is a method that looks ahead at every possible move. It is useful for a computer opponent."]]},
        {title: "Source files and references", files: [["Source code", "The file contains the full game.", "https://github.com/samaythakur/Tic-Tac-Toe/blob/main/Software%20Implementation/Tic%20Tac%20Toe.py"]]}
      ],
      media: [["media/tic_tac_toe.png", "The picture shows a game in progress."]]
    }
  ],

  // [dates, title, place, note or list of points]
  experience: [
    ["Aug 2024", "CPS & IoT Intern", "Intra-Institutional Internship, M.S. Ramaiah Institute of Technology", ["He worked in a team of four to design a system that measures the water level and controls the pump. It uses an Arduino Uno and a non-contact ultrasonic sensor.", "He wrote the control logic in C++, which switches the pump signal on and off at set limits to prevent overflow.", "He tested the system at the full and empty limits on a bench and wrote the project report."]]
  ],
  education: [
    ["Oct 2023 – May 2027", "B.E. in Electronics & Instrumentation Engineering", "M.S. Ramaiah Institute of Technology, Bengaluru", "His CGPA is 7.25 up to the 6th semester.\nHis SGPA was 7.95 in the 6th semester."],
    ["Mar 2019 – Jun 2022", "CBSE Class X and XII", "Sunbeam School Varuna, Varanasi", "He scored 89.6% in Class X and 74.2% in Class XII."]
  ],
  activities: [
    ["Community", "Blood-donation volunteer", "School and community drives", "He organized and supported blood-donation drives and helped to engage donors."],
    ["Nov 2023 – Oct 2027", "Student member", "Instrument Society of India, IISc Bangalore Chapter", ""]
  ],
  // [title, issuer and date, link to verify]
  certificates: [
    ["Git & GitHub: The Practical Guide", "Udemy, July 2026", "https://www.udemy.com/certificate/UC-d708a4ac-2c94-4422-9fc0-f583b640116c/"],
    ["Learn C++ Programming: Beginner to Advance", "Udemy, June 2026", "https://www.udemy.com/certificate/UC-85875885-9317-49a5-896c-d19e5ea16865/"]
  ],

  // [group, skills, ids of the projects that show them]
  skills: [
    ["Program Management", "Program planning, cross-functional planning, dependency and risk management, milestone and KPI tracking, resource planning, Asana, Excel", ["cynlr-program-plan"]],
    ["Product Management", "User segmentation, prioritization with RICE, North Star metric, success metrics, experiment design", ["product-space-growth"]],
    ["Artificial Intelligence", "Machine learning, computer vision, transfer learning, time-series prediction, model evaluation, Python, PyTorch, TensorFlow/Keras, OpenCV, ONNX", ["smartqc", "bread-quality-indicator", "nifty-50-prediction"]],
    ["Data Analysis", "Data cleaning, exploratory analysis, visualization, Python, Pandas, NumPy, scikit-learn", ["nifty-50-prediction"]],
    ["Automation and Embedded Systems", "PLC ladder logic, Studio 5000, sequence control, sensor integration, Arduino, ESP32-CAM, C/C++", ["thermal-power-plant-plc", "bread-quality-indicator", "water-level-control"]]
  ],
  alsoFamiliar: "SQL, Tableau, Power BI, PowerPoint, Git and GitHub, NLP, large language models, generative and agentic AI, prompt engineering",
  coursework: "Data structures and algorithms, object-oriented programming, databases, operating systems, computer networks"
};
