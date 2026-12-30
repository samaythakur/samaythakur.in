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
  "essay" is "Project explanation": ["Heading", "Paragraph", "Paragraph"]. The contents list on the page is made from the headings.
  For a link inside a paragraph, write [words](https://...). A link to a file in "media" saves that file. For bold words, write **words**. For bullet points, put them in their own brackets: ["Point", "Point"].
  In "sections", under: "Results" puts that table or list under the heading "Results". Without "under", it becomes a part of its own at the end.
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
      // Written as one continuous explanation: ["Heading", "Paragraph", "Paragraph"]. Links: [words](https://...)
      essay: [
        ["Introduction",
          "Small food producers usually inspect bread by eye. Over a long shift, people become tired, and some moldy slices pass unnoticed.",
          "SmartQC is a [Windows application](https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_main.py) that supports this inspection. It classifies a photo of a slice as good or defective and shows which part of the photo influenced the decision. When its confidence is low, it leaves the decision to a person. In an evaluation on 98 photos, it classified 97 correctly.",
          "I developed it for the Qualcomm Snapdragon AI Lab Build & Present Challenge. The [project report](https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/SmartQC_Project_Report.pdf) gives the complete method.",
          "The application can also be tried in a [web demo](https://smartqc-on-device-visual-quality-inspection.streamlit.app/). To test it, save this [sample photo of moldy bread](media/moldy_bread_slice.jpg) and upload it there. The demo may take a short time to start."],
        ["Problem statement",
          "Industrial inspection machines already exist, but they are too expensive for small producers. Cloud-based AI is an alternative. However, it needs an internet connection, and it sends the producer’s photos to outside servers.",
          "The project therefore examines one question: can a standard laptop perform this inspection on its own, with enough accuracy to be useful?"],
        ["Approach",
          "Mold changes the color and the texture of bread, and a photo stores both as numbers. A model can therefore learn to separate the two classes, good and defective, from a set of labeled photos.",
          "The dataset has 649 photos, of which 297 are fresh and 352 are moldy. This is small for training a network from the beginning, so I used transfer learning. I selected [MobileNetV2](https://arxiv.org/abs/1801.04381), a small network that has already learned from general images, and [trained it further](https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/train.py) on the bread photos."],
        ["System design",
          "The user takes a webcam frame or uploads a photo. The application resizes it to 224 × 224 pixels and passes it to the model, which returns a class, a confidence score and the time taken. The model runs through ONNX Runtime, a tool that runs trained models on an ordinary processor.",
          "If the confidence is below 70%, the photo is marked as uncertain and a person makes the decision. This limit was included because the two possible errors are not equal. Accepting a moldy slice is a more serious error than inspecting a good slice twice. The user can move the limit between 50% and 99%.",
          "The application also displays a heatmap, produced with a method called [Grad-CAM](https://arxiv.org/abs/1610.02391). Red marks the area that influenced the decision most, so a person can verify whether the model used the mold or another part of the photo.",
          "Three further features support daily use:",
          ["**Batch inspection** checks a whole folder of photos and exports the results as a file.",
           "**History** saves the time, class, confidence and speed of each inspection on the laptop.",
           "**A trend chart** shows how the share of defective items changes over time."]],
        ["Evaluation",
          "A model must be evaluated on photos that were not used to train it. Otherwise, the result may only show what the model has memorized. The photos came from a public dataset on Kaggle, and they were divided into 80% for training and 20% for validation. On the 129 validation photos, the model [classified 128 correctly](https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/eval_metrics.py), which is 99.2%.",
          "A later review found that this evaluation was not fully independent. Some photos appeared more than once in the dataset, so 31 validation photos had a copy or a near copy in the training set. These 31 photos were removed, and the evaluation was repeated on the remaining 98."],
        ["Results",
          "On these 98 photos, the model classified 97 correctly, which is an accuracy of 99.0%. It did not reject any of the 40 fresh slices. Of the 58 moldy slices, it caught 54, sent 3 to a person, and missed 1. A typical photo took 4.5 ms on a laptop CPU.",
          "This result should be interpreted with care, because 98 photos is a small sample. The 95% confidence interval is about 94% to 99.8%, so the true accuracy on similar photos could be lower than 99%.",
          "An [earlier batch run](https://github.com/samaythakur/SmartQC-On-Device-Visual-Quality-Inspection/blob/main/app/smartqc_batch_results.csv) marked 343 of 352 moldy photos as defective. Most of those photos were also used for training, so this page does not treat it as an independent test. The report was written before this review, so where it differs from this page, for example on the number of fresh and moldy photos, the values here are the verified ones."],
        ["Limitations and future work",
          "The validation photos were also used to choose the best version of the model, so the result may be slightly better than on completely new photos. The model was trained only on bread, and it would still label any other object as good or defective. It has not been tested under different lighting or in other kitchens.",
          "The model was compiled on Qualcomm AI Hub for a Snapdragon X Elite laptop, and the job finished successfully. My laptop does not have a Snapdragon chip, so this version has not yet been run, and every inspection currently uses the CPU.",
          "Future work will evaluate the model on new photos from a working kitchen, and then with a small group of food producers."],
        ["Conclusion",
          "The project shows that mold on bread can be classified accurately on a standard laptop, within a small test. It also shows that a dataset must be checked for duplicate photos before a reported accuracy can be trusted."]
      ],
      sections: [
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
      essay: [
        ["Introduction",
          "A robot that picks up a moving object needs the work of many teams. Robotics, vision, software, mechanical, electronics and purchasing teams all take part, along with outside suppliers. If their work is done in the wrong order, time and money are lost.",
          "This project is a [program plan](https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/Report.pdf) for such a system. The robot first follows an object on a conveyor and then picks it up. The plan has 138 tasks, 604 estimated hours, a risk assessment, and reviews at which the team decides whether to continue.",
          "I prepared it for an engineering program management assignment from CynLr. My responsibility was the program plan, not the robot itself."],
        ["Problem statement",
          "The main question was one of order: which work must be finished before the next work can begin? Many tasks in the program depend on tasks from another team or on parts from a supplier, so a delay in one place can stop work in another.",
          "The plan therefore had to show the tasks, the links between them, the effort they need, and the response if something goes wrong."],
        ["Approach",
          "The order of the plan comes from two facts. A robot cannot pick up an object unless it knows where the object is, so tracking must come before picking up. Tracking is reliable only when the camera measures positions correctly, so calibration must come before tracking.",
          "For this reason, I divided the program into two phases. Phase 1 shows that the robot can track an object, and Phase 2 adds picking it up.",
          "**Phase 1** needs an estimated 124 hours. The team first defines the experiment and confirms that the robot and conveyor are available. A vision engineer then sets up and calibrates the camera, which takes 28 hours. Developing the tracking is the largest step, with 40 hours. The tracking is then connected to the robot and tested, with 24 hours for each step.",
          "**Phase 2** needs an estimated 192 hours. The robot is placed on a rail so that it can move, which takes 60 hours to prepare and connect. Developing the pick-up needs another 60 hours. The gripper is then added and the full process is tested, with 32 hours for each step.",
          "Each phase ends with a review at which the team decides to continue, to stop, or to revise the plan."],
        ["Planning method",
          "The work was divided into tasks small enough for one role. This gave 41 activities and 97 subtasks, all recorded in an [Asana plan](https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/CynLr_EPM_PoC_Asana.xlsx). They are grouped into 9 workstreams, which cover the two phases, hardware and integration, testing, outside suppliers, risks, program management, effort planning and the final review. The links between tasks were then recorded, both inside the project and with outside suppliers.",
          "The [effort was estimated](https://github.com/samaythakur/CynLr-EPM-PoC/blob/main/CynLr_EPM_PoC_Resource_Effort.xlsx) by the skill required, across 31 sub-activities. Phase 2 accounts for almost a third of the total. A review was therefore placed before it, so that the larger effort begins only after tracking works reliably.",
          "Progress is measured with 21 key performance indicators (KPIs). Of these, 13 are leading indicators, which give an early warning, such as the number of open blockers. The other 8 are lagging indicators, which show the final result, such as how often the robot picks up the object successfully."],
        ["Risk assessment",
          "The plan defines a response for each main risk:",
          ["**Late parts.** Imported parts and outside manufacturing can take longer than planned. The team tracks lead times, moves independent work forward, and looks for a substitute.",
           "**Unreliable tracking.** The team stays in Phase 1, finds the cause, and repeats the test. Experiments begin under controlled conditions, and harder objects are added later.",
           "**Integration problems.** Hardware and software may not work together as expected. The team checks the communication between all parts before testing the full process.",
           "**A blocked team.** The program manager finds the responsible person, checks the delay, and escalates the issue if it remains open.",
           "**Limited tools and support.** Simulation cannot show every problem, and the robot software may need help from its manufacturer, FANUC. The team records what simulation cannot show and contacts FANUC as soon as access blocks the work."],
          "For safety, the emergency stop, safe zones and movement limits are checked before full testing."],
        ["Limitations",
          "Owners, dates and KPI targets have not been assigned, because they must be agreed with the project team. The hours are first estimates and must be confirmed by each team lead."],
        ["Conclusion",
          "The plan shows that the step with the most risk, which is tracking here, should be proven before money and time are spent on the step that depends on it."]
      ],
      sections: [
        {title: "Effort estimation by workstream", under: "Planning method", bars: [["Phase 2: track and grasp", 192], ["Phase 1: track moving objects", 124], ["Hardware and integration", 80], ["Testing and validation", 64], ["External dependencies", 52], ["Program management", 40], ["Final review", 36], ["Risks and decisions", 16]], barUnit: "hours"},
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
      essay: [
        ["Introduction",
          "Product Space publishes interviews with product practitioners. Many learners watch an interview once and do not return.",
          "This [seven-page proposal](https://github.com/samaythakur/Product-Space-Interview-Growth-Strategy/blob/main/Documentation.pdf) explains how the company could bring more of these learners back. It suggests turning each interview into practice. The learner watches the interview, answers the same question, compares the two answers, and tracks progress over time.",
          "I prepared it as a candidate proposal, without access to company data. Each suggestion is therefore written as an idea that can be tested."],
        ["Problem statement",
          "Free interviews are widely available, so producing more videos would not solve this problem. The proposal examines a different question: what would give a learner a reason to come back the following week?"],
        ["Approach",
          "Learners return to a product when it helps them improve and makes that improvement visible. Watching a video does not show progress, but practice does. The interview should therefore be the start of practice, not the end.",
          "Final-year students and career switchers were selected as the first group, because their interviews are close and they need to practice now."],
        ["Proposed strategy",
          "The strategy has three product bets:",
          ["**Practice.** The learner answers the same question as the guest and compares the two answers. This bet comes first, because it has high impact and needs little effort.",
           "**Role and routine.** Interviews are organized by target role, and a new interview is released each week to build a habit.",
           "**Trust.** Guests are verified and follow one standard format, because learners act only on advice they trust."],
          "The ideas were ranked with RICE, a method that compares reach, impact, confidence and effort. The scores reflect my own judgment rather than measured data. Search pages for each company were placed later, because they need high effort and their benefit is less certain.",
          "Some ideas were left out on purpose. Interviews made by AI could reduce trust before it is built. A paywall on everything would let fewer learners find the interviews. Points and badges were postponed until the practice cycle has been tested."],
        ["Measurement framework",
          "The main measure is the number of learners who return in a later week, rather than the number of views. Views can rise through autoplay and short clips without anyone learning more.",
          "Other measures follow the learner’s path. The proposal aims for at least 40% of viewers to watch most of an interview and 25% to start practicing. It also aims for an average rating of 4.3 out of 5. These values are first estimates to be tested, not results."],
        ["Experimental design",
          "Each feature would be released to one group and compared with a control group that does not receive it. Without a control group, an improvement could come from learners who were already motivated.",
          "Each of the 5 experiments has a rule that is set before it begins. For example, the practice question would be kept only if 20% of viewers begin it and seven-day return improves. The shelf of interviews for each role would be kept only if interview opens rise by 20% within seven days.",
          "The complete plan covers 90 days, in which the team measures, launches, and then expands the features that work."],
        ["Limitations",
          "The proposal was written without company data and without learner interviews. The causes and targets are therefore assumptions, and the first month of the plan is used to test them.",
          "The strategy also has risks. There may not be enough guests, so the plan begins with past learners and offers them ready-made clips. Quality may fall as more interviews are made, so ratings are reviewed every month. Free interviews may reduce course sales, so feedback and progress tracking need a sign-up or a paid plan."],
        ["Conclusion",
          "The proposal treats growth as a series of small tests. The rule for stopping an idea should be set before its test begins."]
      ],
      sections: [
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
      essay: [
        ["Introduction",
          "The NIFTY 50 is an index of 50 large companies on India’s National Stock Exchange. This study tests whether a neural network can predict its next closing price from six years of past prices.",
          "The model had an average price error of 1.62%, which appears low. However, it predicted the direction of the movement correctly on only 52% of the days, and a simple baseline had a lower error. The study explains why both of these measures matter.",
          "It was conducted by a team of two as a course project. I collected the data, wrote the code, trained the model and prepared the [report](https://github.com/samaythakur/Stock-Market-Price-Prediction-and-Analysis-Using-Python/blob/main/Report%20%26%20PPT/Report.pdf). The complete code and its output are in the [project notebook](https://github.com/samaythakur/Stock-Market-Price-Prediction-and-Analysis-Using-Python/blob/main/Demonstration.ipynb)."],
        ["Research question",
          "The study asks whether the next day’s closing price can be predicted from past prices alone.",
          "Prices come in order, and that order may contain a pattern. However, each day’s price is usually close to the previous one, so a small error is easy to obtain and proves little about the model. A useful model must do better than the assumption that tomorrow’s price equals today’s. This assumption is called the naive baseline."],
        ["Model selection",
          "The study uses a [long short-term memory (LSTM) network](https://doi.org/10.1162/neco.1997.9.8.1735), because this type of network reads data in order and can keep or forget earlier information. Only the closing price was used as input, which kept the first model simple.",
          "The network has two LSTM layers. The first, with 128 units, reads the days in order, and the second, with 64 units, turns them into one summary. Two smaller layers then produce the predicted price. After each LSTM layer, 20% of the units are switched off at random during training, which helps to prevent the model from memorizing the data. In total, the network learns 118,081 values from 1,094 training examples."],
        ["Methodology",
          "The dataset contains 1,477 trading days from January 2019 to December 2024. It was checked for missing values and duplicates, and none were found. Common indicators, such as 20-day and 50-day averages, were added to study the data, which left 1,428 days.",
          "The closing prices were scaled to between 0 and 1. The model reads 60 days of closing prices and predicts the next day. Training could run for up to 50 rounds, and it stopped early when the result no longer improved.",
          "The data was divided by date and not at random, because a random split would have let the model see the future. The model was trained on the earliest 80% of the data and tested on the most recent 274 days."],
        ["Results",
          "The mean absolute percentage error on the test period was 1.62%, or about 383 index points. The model predicted 52% of the upward or downward movements correctly, which is close to a coin toss.",
          "The model also had an R² of 0.91. This value shows how much of the movement a model explains, where 1 is perfect. It appears strong for the same reason as the low error: each day’s price is close to the one before it.",
          "The error of the naive baseline was about 0.7%, estimated from the test chart. The baseline therefore had less than half the error of the model."],
        ["Discussion",
          "Because the naive baseline has a lower error, the model is not suitable for trading. I found this when I compared the two after the course.",
          "The test chart helps to explain the difference. The predicted line is smooth, responds late, and remains below the actual price on most days."],
        ["Limitations and future work",
          "The prices were scaled using the full period before the data was divided, which gave the model a small amount of information about the future. Simpler models were also not compared at the start of the study. One index and one test period are not enough to draw a general conclusion.",
          "Some figures in the report differ from the notebook, and this page uses the notebook. The saved training log and the loss chart come from different runs, so one complete run from start to end is still required.",
          "Future work would predict the daily change rather than the price, so that the model cannot score well by staying close to the previous value. Each version would also be compared with the naive baseline over several time periods."],
        ["Conclusion",
          "A low price error alone does not prove that a model is useful. Forecasting models should be compared with a naive baseline and evaluated on more than one measure."]
      ],
      sections: [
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
      essay: [
        ["Introduction",
          "The machines in a thermal power plant must start in a defined order. This project is a control program that starts nine of these machines in a fixed, safe sequence with one button. One Stop button switches off all the machines together.",
          "The program runs on a programmable logic controller (PLC), an industrial computer that controls machines. It was completed by a team of three as a course project. I planned the sequence, wrote the ladder logic, tested it and prepared the [report](https://github.com/samaythakur/Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic/blob/main/Report/Report.pdf), which lists every timer and address. A walkthrough video is in the [project repository](https://github.com/samaythakur/Automation-of-Thermal-Power-Plant-Using-PLC-Ladder-Logic)."],
        ["Problem statement",
          "The starting order matters for safety. If the burner lights before air is flowing, fuel and gases can collect, which is dangerous. A person can forget a step, so the sequence should be controlled by a program."],
        ["Approach",
          "A thermal power plant burns fuel to produce steam, and the steam drives a turbine to generate electricity. Fire needs air, steam needs fire, and the generator needs steam. Each machine therefore depends on an earlier one, and this gives the starting sequence."],
        ["System design",
          "A PLC was used because it is built for heat, dust and vibration, and it repeats the same sequence every time. When the operator presses Start, a control relay switches on and stays on. The first fan starts, and a 5-second timer runs before the next machine starts. A fixed interval was selected, because it is simple to test and explain. The complete sequence is shown below.",
          "The program is written in ladder logic, a programming style that looks like an electrical diagram. Each line is called a rung. The first rung holds the Start and Stop buttons. After it, each machine except the last has one rung that switches it on and one that starts its timer. The final rung resets the timers when the control relay is off.",
          "Every machine depends on the same control relay. When Stop is pressed, the relay switches off, all nine machines stop together, and the timers return to zero. The next start begins again from the first fan."],
        ["Results",
          "The program has 19 rungs and 8 timers, and a complete startup takes about 40 seconds. It was developed as a course project and has not been connected to a physical plant."],
        ["Limitations and future work",
          "The sequence is controlled by time and does not check the machines. If a machine fails to start, the program continues to the next one. If the wire to the Stop button breaks, the program would not detect the fault. After a power failure, everything stays off until Start is pressed again, which is the safe behavior.",
          "The order is also simplified. In a real plant, cooling water runs before steam reaches the turbine, and the coal supply is ready before the burner needs it.",
          "Future work would add sensors, starting with an airflow check before the burner, because that mistake is the most dangerous. The Stop button would be wired so that a broken wire also stops the plant, and cooling would start before steam flows."],
        ["Conclusion",
          "The program gives the same startup sequence every time. It also shows that a timer alone does not confirm that a machine is ready, so a real plant would also need sensors."]
      ],
      sections: [
        {title: "Timing sequence", under: "System design", table: [["Time after Start", "What switches on", "Timer that starts"], ["0 s", "Induced draft fan", "Timer 1"], ["5 s", "Forced draft fan", "Timer 2"], ["10 s", "Burner", "Timer 3"], ["15 s", "Boiler heater", "Timer 4"], ["20 s", "Steam valve", "Timer 5"], ["25 s", "Generator", "Timer 7"], ["30 s", "Cooling pump", "Timer 8"], ["35 s", "Conveyor", "Timer 9"], ["40 s", "Ash pump", "No timer starts, because startup is complete."]]},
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
      essay: [
        ["Introduction",
          "Bread can begin to spoil before any change can be seen. This project is a low-cost prototype that detects spoilage by combining a gas sensor with a camera-based image model.",
          "In [recorded demonstrations](https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System), the image model classified the test slice as moldy and the web page raised an alert. The image model reached a validation accuracy of about 93%. The accuracy of the complete system has not yet been measured.",
          "The project was completed by a team of four. I shared the wiring, trained the image model, developed the web page and prepared the [report](https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System/blob/main/Report%20%26%20PPT/Report.pdf)."],
        ["Problem statement",
          "The aim was to build a small, low-cost device that gives a warning when bread spoils. The warning should cover both an early stage, when the bread still looks normal, and a later stage, when mold is visible."],
        ["Approach",
          "Spoiling food releases gases, and visible mold appears later. These are two different signs. A gas sensor can detect the first, and a camera can detect the second. Using both covers more cases than using only one.",
          "Either sign is enough to mark the bread as spoiled, because missing spoiled food is a more serious error than a false alarm."],
        ["System design",
          "The system uses an ESP32-CAM, a small, low-cost board with Wi-Fi and a camera. The board reads an MQ-135 gas sensor about ten times a second. It is programmed to switch on a red light and a buzzer when gas is detected. This check runs on the board, so it does not depend on the laptop or the Wi-Fi connection.",
          "Every five seconds, the board also sends a photo to a laptop over Wi-Fi. The laptop resizes the photo to 128 × 128 pixels, and the model classifies it as fresh or moldy. The [model and its server](https://github.com/samaythakur/AI-Based-Bread-Quality-Indicator-System/blob/main/Software%20Implementation/Bread%20CNN%20Code.py) run on the laptop because the board does not have enough memory. A web page asks for both results every two seconds, shows the live video, and displays the final decision."],
        ["Model training",
          "The image model is based on [MobileNetV2](https://arxiv.org/abs/1801.04381), which has already learned from general images. Only a small new part was trained on photos of bread. The photos come from a public dataset on Kaggle, which has 297 fresh and 352 moldy photos. They were divided into 80% for training and 20% for validation, and training stopped after 12 rounds, when the result no longer improved.",
          "The highest validation accuracy was about 93%, read from the training graph. A later review found that some photos appear more than once in the dataset, so a result on it would be overestimated.",
          "The device uses a limit of 0.25 for mold, instead of the usual 0.5. This catches more mold but gives more false alarms."],
        ["Fault analysis",
          "In one test, the model classified the bread as moldy, but the event log ended with “FRESH”. The board was resetting the final result whenever the gas reading was normal.",
          "The web page now makes the final decision from both signals, and the log in the later demonstration ends with “SPOILED”."],
        ["Results",
          "In the recorded demonstrations, the model classified the test slice as moldy and the web page displayed “SPOILED”. The gas sensor reported “FRESH” in the same recordings, so they show only the camera raising an alert."],
        ["Limitations and future work",
          "When the camera detects mold but the sensor detects no gas, the result appears on the web page, but the buzzer remains silent and the green light stays on. When gas is detected, the code waits about four seconds after the red light before the buzzer starts, and nothing else is checked in that time.",
          "The sensor gives only a yes or no signal, so it cannot show how spoiled the bread is. Other odors can cause a false alarm, and the image result depends on the lighting and the position of the camera.",
          "Future work would first test the gas alarm separately with a known gas source. The camera result would then be connected to the buzzer, and errors would be counted on a fixed set of fresh and spoiled samples. The image classification work was developed further in [SmartQC](#smartqc)."],
        ["Conclusion",
          "The prototype shows camera-based detection of mold on low-cost hardware. It also shows that each part must be tested separately, because one working part can hide a fault in another."]
      ],
      sections: [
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
      essay: [
        ["Introduction",
          "Water pumps are often left running after a tank is full, which causes overflow and wastes water. This project is an Arduino-based system that measures the water level with an ultrasonic sensor and controls the pump automatically.",
          "It was completed by a team of four during a CPS and IoT internship at M.S. Ramaiah Institute of Technology. I wrote the Arduino code and the [report](https://github.com/samaythakur/Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf), and I shared the wiring and testing. The [project repository](https://github.com/samaythakur/Automatic-Water-Level-Control-System) contains the hardware photos and a demonstration video."],
        ["Problem statement",
          "The aim was to stop the pump when the tank is full and start it when the tank is empty, without a person watching it. The sensor should also not touch the water, because contact can lead to rust and dirt."],
        ["Approach",
          "Pump control needs only one measurement, which is the distance between the sensor above the tank and the water surface. Because sound travels at a known speed, the travel time of an echo gives this distance. A short distance means a full tank, and a long distance means an empty one.",
          "For example, an echo that takes 1,160 microseconds gives a distance of 1,160 × 0.01723, which is about 20 cm."],
        ["System design",
          "The sensor sends an ultrasonic pulse, and the Arduino Uno measures the time until the echo returns. The distance is then calculated and compared with two limits:",
          ["**20 cm or less.** The tank is treated as full. The code sends the signal to stop the pump and sounds a 2-second tone.",
           "**Between 20 and 50 cm.** The previous state does not change.",
           "**50 cm or more.** The tank is treated as empty. The code sends the signal to run the pump and sounds a 1-second tone."],
          "Two limits were used for a reason. With a single limit, small waves would switch the pump on and off again and again. The use of separate on and off points is called hysteresis.",
          "An Arduino Uno was sufficient, because the task only reads one sensor and switches a few signals. Pins 2 and 3 connect the sensor, pin 5 connects the buzzer, and pins 7, 8 and 9 carry the output signals. The measurement repeats after a pause of 10 milliseconds."],
        ["Results",
          "The prototype responded correctly at both limits in a bench test that used a card in place of the water surface. The individual readings were not recorded, so the accuracy cannot be stated."],
        ["Limitations and future work",
          "Sensors of this type often cannot measure distances below 20 to 25 cm, so the “full” limit lies too close to the sensor. If the sensor is disconnected, the reading is probably zero, and the code would treat the tank as full without a warning. Each decision uses only one reading, so a single wrong echo can switch the pump.",
          "There is no sensor on the supply side, so the pump would run dry if the supply is empty. The speed of sound also changes with temperature, and a change of 10 °C moves the reading by about 2%.",
          "Future work would move the “full” limit to about 30 cm, combine several readings for each decision, and give a warning when no echo returns. The system would then be tested on a real tank with a backup float switch. The report also describes online monitoring, which is a proposal and was not built."],
        ["Conclusion",
          "The bench test shows that two limits work for controlling the pump automatically. It also shows that the measuring range of a sensor must be checked before the limits are chosen."]
      ],
      sections: [
        {title: "Terms", table: [["Term", "Definition"], ["CPS", "A cyber-physical system is software that senses and controls physical processes."], ["IoT", "The Internet of Things means everyday devices connected to a network."], ["Arduino Uno", "The Arduino Uno is a small board that runs one program continuously."], ["Ultrasonic", "Ultrasonic sound is above the range of human hearing."], ["Hysteresis", "Hysteresis uses separate on and off points, so that a switch does not change repeatedly."], ["Dry running", "Dry running means that a pump runs with no water, which can damage it."], ["Blind zone", "The blind zone is the space right in front of a sensor where it cannot measure."]]},
        {title: "Source files and references", files: [["Report", "The report explains the components, working principle and safety.", "https://github.com/samaythakur/Automatic-Water-Level-Control-System/blob/main/Report/Report.pdf"], ["Repository", "The repository contains hardware photos and the demo video that shows the code.", "https://github.com/samaythakur/Automatic-Water-Level-Control-System"]]}
      ],
      media: [["media/water-level-control.jpg", "The Arduino, sensor and pump are shown on the bench."], ["media/water_code.jpg", "The Arduino code treats 20 cm or less as full and 50 cm or more as empty."], ["media/water_test.jpg", "In the bench test, a card takes the place of the water."], ["media/water_video.mp4", "This video shows the bench test in 43 s.", "media/water_video_cover.jpg"]]
    },
    {
      id: "tic-tac-toe", // name of the first section. Without this line it is "Abstract"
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
      essay: [
        ["Introduction",
          "This project is a two-player Tic-Tac-Toe game for the desktop, developed in Python with Tkinter. The program checks each move, detects wins and draws, and resets automatically after every round. The [complete source code](https://github.com/samaythakur/Tic-Tac-Toe/blob/main/Software%20Implementation/Tic%20Tac%20Toe.py) is available on GitHub."],
        ["Objective",
          "The aim was to learn how a desktop application responds to user actions, such as mouse clicks."],
        ["Approach",
          "The game has nine squares, and each one is empty, X or O. The program only needs to store these nine values and whose turn it is, and the screen shows them."],
        ["Program design",
          "I used Tkinter because it comes with Python and makes simple windows and buttons. The game data was kept separate from the screen, so that the rules are easy to check.",
          "The game begins with an empty board, and X plays first. When a player selects a square, the program first checks whether it is empty. If it is already filled, nothing happens. Otherwise, the program records the move, displays it, and checks the eight winning lines: three rows, three columns and two diagonals.",
          "A win is checked before a draw, because the final move can complete a line and fill the board at the same time. If the game continues, the turn passes to the other player."],
        ["Limitations and future work",
          "The game needs two players and does not keep a score between rounds. Planned extensions are a computer opponent, a score record, and automated tests for wins and draws."]
      ],
      sections: [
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
