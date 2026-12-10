/* Dianna Rose Jabal — PCK 2 E-Portfolio data */
window.PORTFOLIO = {
  profile: {
    name: "Dianna Rose Jabal",
    block: "BTLED-HE 3A",
    university: "University of Camarines Norte",
    song: "Maroon — Taylor Swift"
  },

  course: {
    title: "PCK 2 — Technology for Teaching and Learning 1",
    paragraphs: [
      "This course introduces pre-service teachers to the effective integration of educational technology in teaching and learning. Grounded in Pedagogical Content Knowledge (PCK), it focuses on how digital tools, resources, and platforms can be used to design engaging, learner-centered, and outcomes-based instruction.",
      "Students explore how technology supports lesson planning, content delivery, assessment, collaboration, and inclusive education — while developing core digital competence, practicing ethical and responsible use, and aligning tools with curriculum standards to strengthen teaching effectiveness and student learning."
    ],
    focus: [
      { title: "Lesson planning", text: "Turning curriculum competencies into timed, aligned classroom plans." },
      { title: "Content delivery", text: "Building visual decks, images, and apps that keep lessons clear." },
      { title: "Assessment and collaboration", text: "Checking learning through surveys, recitations, games, and group talks." },
      { title: "Ethical digital citizenship", text: "Protecting privacy and using technology responsibly and fairly." }
    ]
  },

  activities: [
    {
      id: "01",
      title: "Survey",
      group: "classroom",
      groupLabel: "Classroom",
      excerpt: "Gathering how teachers use digital tools in education.",
      thumb: "assets/img/act-01-survey.jpg",
      context: "We gathered information about the people who are knowledgeable in using digital tools (specially teachers) in terms of education.",
      reflection: "While conducting that survey, we found out which people or teachers are using digital technologies/tools, and which ones still stick to traditional teaching methods. We also identified those who attend trainings, seminars, and other activities related to the proper use of digital tools and AI.",
      media: {
        type: "images",
        items: [
          {
            src: "assets/img/act-01-survey.jpg",
            alt: "Group standing in front of the smart display presenting the AI teaching and learning survey"
          }
        ]
      }
    },
    {
      id: "02",
      title: "Teachable Machine",
      group: "ai",
      groupLabel: "AI & Digital",
      excerpt: "Training a web-based machine learning model to classify everyday objects via webcam.",
      thumb: "assets/img/act-02-teachable-machine.jpg",
      context: "The Teachable Machine activity involves training a simple, web-based machine learning model to recognize and classify everyday objects using live webcam input. By capturing sample images across different categories (such as a lotion bottle, crackers, and a gift item) and testing the trained model in real time, the activity demonstrates how artificial intelligence learns patterns from data without requiring complex coding.",
      reflection: "Completing the Teachable Machine activity made artificial intelligence feel practical, accessible, and easy to understand. Seeing the model accurately identify an object with 100% confidence after training highlighted how the quality and consistency of input data directly affect AI performance. It also sparked ideas on how interactive, no-code AI tools can be integrated into classrooms to make technology lessons more engaging and hands-on for students.",
      media: {
        type: "images",
        contain: true,
        items: [
          {
            src: "assets/img/act-02-teachable-machine.jpg",
            alt: "Teachable Machine webcam preview classifying the lotion bottle at 100% confidence"
          }
        ]
      }
    },
    {
      id: "03",
      title: "Lesson Plan (AI Generated)",
      group: "ai",
      groupLabel: "AI & Digital",
      excerpt: "A 60-minute Grade 8 TLE Cookery lesson plan in the 4 A's format.",
      context: "A 60-minute Grade 8 TLE (Cookery) 4 A's lesson plan on identifying, classifying, and maintaining kitchen tools and equipment was created with SMART objectives, hands-on sorting and cooking scenario activities, Socratic discussion, a 5-item quiz, and a home kitchen audit.",
      reflection: "Drafting the 4 A's lesson plan with Gemini made it much easier to turn broad curriculum competencies into clear, time-boxed classroom activities and aligned assessments. Rather than starting from a blank page, I could focus on refining pedagogical flow, checking that every activity supported the learning targets, and tailoring examples to Grade 8 learners — while still reviewing and verifying every detail so the lesson matched actual classroom realities and standards.",
      media: {
        type: "lesson-plan",
        download: { label: "Download lesson plan (.docx)", href: "assets/docs/pck2-lp-jabal.docx" },
        plan: {
          header: "Detailed Lesson Plan in Technology and Livelihood Education (TLE)",
          sub: "Grade 8 | Commercial Cooking / Cookery | The 4 A's Approach",
          meta: [
            ["Grade level and subject", "Grade 8 — Technology and Livelihood Education (Cookery)"],
            ["Topic / lesson", "Identification, Classification, and Maintenance of Kitchen Tools and Equipment"],
            ["Time frame", "60 minutes (1 period)"],
            ["Target audience", "Grade 8 Junior High School students"]
          ],
          objectivesIntro: "At the end of the 60-minute lesson, 85% of Grade 8 students are expected to achieve the following performance targets with at least 80% proficiency:",
          objectives: [
            ["Cognitive (knowledge)", "Identify and classify at least 10 kitchen tools and equipment based on their specific functions, material composition, and operational uses in culinary tasks."],
            ["Psychomotor (skills)", "Demonstrate proper selection, handling, and operation of basic kitchen tools and equipment through a hands-on culinary simulation activity."],
            ["Affective (attitude and values)", "Appreciate the importance of correct tool utilization, workplace safety, and proper maintenance hygiene by demonstrating active participation and meticulous care during group operations."]
          ],
          subject: [
            ["Topic", "Kitchen Tools and Equipment (types, uses, and care)"],
            ["Sub-topics", "Measuring Tools, Cutting Tools, Preparation Tools, Cooking Equipment, and Cleaning/Sanitation"],
            ["Curriculum reference", "K to 12 TLE — Commercial Cooking Exploratory Course Curriculum Guide (Grade 7/8), Module 1"],
            ["Instructional materials", "Actual kitchen tools (chef's knife, measuring cups/spoons, whisk, cutting board, spatula, pan), visual flashcards, PowerPoint presentation, Mystery Box prop kit, student activity sheets, evaluation rubrics"],
            ["Teaching strategy", "4 A's inquiry-based learning model (Activity, Analysis, Abstraction, Application) with collaborative group learning"]
          ],
          procedures: [
            {
              phase: "Preliminary activities",
              time: "7 minutes",
              items: [
                "Daily routine: opening prayer and greetings, classroom sanitation and physical layout check, attendance verification and student readiness check.",
                "Motivation — Chef's Mystery Box Challenge: the teacher presents a sealed box with 5 actual kitchen items (wire whisk, measuring spoon set, peeler, tongs, garlic press). Two blindfolded volunteers have 15 seconds to touch, feel, and identify one item each.",
                "Prompt questions: How did you identify the item without looking? What is its main purpose in cooking standard dishes?"
              ]
            },
            {
              phase: "1st A — Activity: Tool Relay and Sorting Station",
              time: "10 minutes",
              items: [
                "Divide the class into 4 groups (Team Slicers, Team Measurers, Team Mixers, Team Cookers). Each team receives a tray of 8 flashcards or realia representing kitchen tools and equipment.",
                "Station banners around the room: (1) Measuring, (2) Cutting and Preparing, (3) Cooking Equipment, (4) Cleaning/Sanitizing.",
                "Teams analyze each item and place it in the correct Station Box within 5 minutes. Each team names a Presenter to justify 2 placements to the class."
              ]
            },
            {
              phase: "2nd A — Analysis: Deconstructing Tool Functions",
              time: "12 minutes",
              items: [
                "Guided Socratic discussion: Why did Group 1 place the liquid measuring cup under Measuring Tools instead of Preparation Tools? What structural difference exists between a liquid and a dry measuring cup?",
                "What could happen to a recipe if you use a table spoon instead of a standardized measuring spoon? How do materials (stainless steel, aluminum, plastic) affect durability and food safety?",
                "Teacher's synthesis: kitchen tools are intentionally designed around ergonomic principles, material chemistry, and specific culinary functions."
              ]
            },
            {
              phase: "3rd A — Abstraction: Culinary Essentials and Taxonomy",
              time: "15 minutes",
              items: [
                "Interactive discussion and slide presentation on the main classifications of kitchen equipment (see the table below).",
                "Key maintenance principles, the 3 S's: Sanitize — wash with warm soapy water and sanitize after every contact with raw produce or meat. Store — keep tools in dedicated, dry racks; store knives in blocks or on magnetic strips. Safekeep — inspect cords on electrical equipment and sharpen bladed tools regularly."
              ]
            },
            {
              phase: "4th A — Application: Kitchen Scenario Practical Simulation",
              time: "10 minutes",
              items: [
                "Each group draws a Recipe Scenario Card and arranges the exact set of tools needed on its workbench within 4 minutes.",
                "Scenario 1 — Fluffy Pancake: dry and liquid measuring cups, whisk, mixing bowl, pan, scraper. Scenario 2 — Fresh Vegetable Salad: chef's knife, cutting board, peeler, colander, salad tongs.",
                "Peer evaluation with a quick 3-item checklist: tool appropriateness, safety placement, hygiene compliance."
              ]
            }
          ],
          taxonomy: [
            ["Measuring tools", "Dry measuring cups, liquid measuring glass, measuring spoons, culinary scale", "Provides exact volume or weight measurements. Level off; never pack flour unless specified."],
            ["Cutting tools", "Chef's knife, paring knife, kitchen shears, color-coded cutting board", "Slicing, chopping, and trimming. Use wood or polyethylene boards to prevent blade dulling."],
            ["Preparation and mixing tools", "Whisk, rubber scraper, colander, utility bowl, peeler", "Blending, combining, washing, and preparing ingredients before heat is applied."],
            ["Cooking and heating equipment", "Range, oven, stockpot, skillet or frying pan, steamer", "Applies thermal energy to cook food. Needs strict safety adherence and temperature monitoring."]
          ],
          evaluationIntro: "A 5-item formative quiz (6 minutes) checks individual mastery:",
          quiz: [
            ["Q1", "Which tool is specifically designed to measure small amounts of liquid or dry ingredients like baking powder?", "Measuring spoon set"],
            ["Q2", "What equipment uses enclosed heat to bake, roast, or dry food items?", "Oven"],
            ["Q3", "To prevent cross-contamination between raw chicken and ready-to-eat vegetables, what practice should be followed regarding cutting boards?", "Use color-coded cutting boards"],
            ["Q4", "Classify the wire whisk into its primary functional category.", "Preparation / mixing tool"],
            ["Q5", "Why should wooden kitchen tools not be submerged in water for long periods?", "Prevents water absorption and bacterial growth"]
          ],
          assignment: [
            "Home kitchen audit: take an inventory of 5 kitchen tools in your home kitchen and fill out the Home Kitchen Tool Maintenance Checklist, noting material, present condition, and recommended maintenance action.",
            "Advance reading: Module 2 on Mensuration and Calculations in Commercial Cooking (pages 15–22)."
          ],
          references: [
            "Department of Education (DepEd). (2016). K to 12 Technology and Livelihood Education Learning Module: Commercial Cooking (Exploratory Course for Grade 7 & 8). Pasig City, Philippines.",
            "Bloom, B. S. (Ed.). (1956). Taxonomy of Educational Objectives: The Classification of Educational Goals. Handbook I: Cognitive Domain. New York: David McKay Co Inc.",
            "Gisslen, W. (2018). Professional Cooking (9th ed.). Hoboken, NJ: John Wiley & Sons, Inc.",
            "Technical Education and Skills Development Authority (TESDA). (2021). Training Regulations for Cookery NC II. Taguig City, Philippines.",
            "Lillicrap, D., & Cousins, J. (2014). Food and Beverage Service (9th ed.). London: Hodder Education."
          ]
        }
      }
    },
    {
      id: "04",
      title: "Image (Real Picture to AI Generated)",
      group: "ai",
      groupLabel: "AI & Digital",
      excerpt: "A real selfie restyled into an AI-generated teaching uniform portrait.",
      thumb: "assets/img/act-04-ai.jpg",
      context: "Using image generation, the original selfie was restyled into an AI-generated teaching portrait featuring smooth lighting and an educator uniform with an ID lanyard while retaining Dianna's likeness and the light green background.",
      reflection: "Turning a real photo into an AI-generated digital style is quick and playful for creative experiments or visual exploration, yet it also shows why checking likeness and style accuracy matters — subtle shifts in shading or facial rendering can easily change the feel of the original image.",
      media: {
        type: "before-after",
        before: { label: "Original photo", src: "assets/img/act-04-original.jpg", alt: "Original selfie portrait against a light green wall" },
        after: { label: "AI-generated portrait", src: "assets/img/act-04-ai.jpg", alt: "AI-generated portrait wearing a teaching uniform and ID lanyard against a light green wall" }
      }
    },
    {
      id: "05",
      title: "PowerPoint (AI Generated)",
      group: "ai",
      groupLabel: "AI & Digital",
      excerpt: "“Kitchen Tools Have a Job to Do” — a 10-slide Gamma deck.",
      context: "A 10-slide visual deck titled “Kitchen Tools Have a Job to Do” was created to support the Grade 8 lesson, covering learning targets, the Mystery-Box Challenge and Team Sorts activity, four tool families with care tips, and tool material performance.",
      reflection: "Gamma.com speeds up the move from an outline or lesson plan to a clean, visual deck by handling layout structure and slide styling automatically. As a teaching tool, it helps keep slides concise and visually engaging for students, though I still need to review generated visuals and layout balance carefully to make sure every image, label, and prompt accurately reflects the kitchen tools and safety practices being taught.",
      media: {
        type: "google-slides",
        embed: "https://docs.google.com/presentation/d/1AOoLHUP6dK-tu3TYv_keZiFUn14uPH9q/embed?start=false&loop=false&delayms=5000",
        url: "https://docs.google.com/presentation/d/1AOoLHUP6dK-tu3TYv_keZiFUn14uPH9q/edit?slide=id.p1#slide=id.p1",
        download: { label: "Download deck (.pptx)", href: "assets/docs/kitchen-tools-have-a-job-to-do.pptx" }
      }
    },
    {
      id: "06",
      title: "Application (AI Generated)",
      group: "ai",
      groupLabel: "AI & Digital",
      excerpt: "Larder Forge — an interactive web app for ingredient and meal planning.",
      context: 'The "Application" activity involves using a web-based tool to put concepts or workflows into practical use such as organizing ingredients, planning meals, or managing food/larder resources through an interactive digital interface. It bridges theoretical ideas and real-world utility by turning structured information into hands-on action.',
      reflection: 'Working on the "Application" activity shows how digital tools can turn everyday planning and resource management into a more structured, practical process. Exploring an interactive app helps build adaptability and problem-solving skills when testing how features work in real scenarios, while reminding us that technology is most effective when paired with clear organization and thoughtful judgment.',
      media: {
        type: "web-app",
        url: "https://larder-forge.ai.studio/",
        label: "Larder Forge — Web Application"
      }
    },
    {
      id: "07",
      title: "Oral Recitation",
      group: "classroom",
      groupLabel: "Classroom",
      excerpt: "Answering an open-ended prompt on the three roles of technology.",
      thumb: "assets/img/act-07-oral-recitation.jpg",
      context: "The photo captures an in-class oral recitation in a classroom setting where a student stands in front of the room facing a large smart display and whiteboard while classmates watch and listen. The screen shows a prompt asking to describe the three roles of technology outlined by Stosic (2015) — tutor, teaching tool, and learning tool — and explain how they work together, paired with a timer.",
      reflection: "Standing up to answer an open-ended question in front of peers, especially with a visible timer and a conceptual prompt, tests how well you truly understand an idea rather than just memorizing terms. Moments like this can feel nerve-wracking, yet they build confidence, clear communication, and quick thinking when connecting theory to real classroom practice.",
      media: {
        type: "images",
        items: [
          {
            src: "assets/img/act-07-oral-recitation.jpg",
            alt: "Dianna answering the Stosic (2015) three roles of technology prompt during oral recitation"
          }
        ]
      }
    },
    {
      id: "08",
      title: "Certificate",
      group: "modules",
      groupLabel: "Modules & Certificate",
      excerpt: "FutureLearn Certificate of Achievement from Arden University.",
      thumb: "assets/img/act-08-certificate.jpg",
      context: "This FutureLearn Certificate of Achievement recognizes the completion of Mindset for Success: Thriving as a Distance Learner Student, offered by Arden University. The course covered practical strategies for online learning, including cultivating a growth mindset, managing time effectively, staying motivated, handling stress, and building a sense of community to overcome isolation.",
      reflection: "Completing an online course on thriving as a distance learner strengthened my self-discipline and habits for independent study. Putting ideas like growth mindset, time management, and stress balance into practice makes navigating digital coursework more sustainable and keeps me connected even when learning remotely.",
      media: {
        type: "images",
        contain: true,
        items: [
          {
            src: "assets/img/act-08-certificate.jpg",
            alt: "FutureLearn Certificate of Achievement awarded to Dianna Rose Jabal by Arden University"
          }
        ]
      }
    },
    {
      id: "09",
      title: "Unit 6: Innovative Technologies for Teaching, Learning and Assessment",
      group: "modules",
      groupLabel: "Modules & Certificate",
      excerpt: "Knowledge check scored 6 of 6 on using AI feedback ethically.",
      thumb: "assets/img/act-09-unit6.jpg",
      context: "This interactive digital learning module focuses on using AI feedback ethically and effectively in the classroom. The screenshot shows a completed knowledge check (scoring 6 of 6) on protecting student privacy by removing names, IDs, and personal details before pasting student work into an AI tool, followed by a reflection task (“Activity 7: Your next step”) where the learner plans how to pilot a digital tool and assess the same learning outcome both online and offline.",
      reflection: "Working through this module reinforced that integrating AI and digital tools into teaching requires more than just technical convenience — it calls for safeguarding student privacy and ensuring fair, consistent assessment across both online and offline settings. Designing a concrete classroom pilot plan helps bridge theory and real teaching practice, making innovative tools practical and responsible for everyday instruction.",
      media: {
        type: "images",
        contain: true,
        items: [{ src: "assets/img/act-09-unit6.jpg", alt: "Unit 6 module screenshot showing a knowledge check score of 6 of 6" }]
      }
    },
    {
      id: "10",
      title: "World Café",
      group: "classroom",
      groupLabel: "Classroom",
      excerpt: "Small-group talks on television, cinema, and Filipino icons.",
      thumb: "assets/img/act-10-world-cafe.jpg",
      context: "The photo shows a small group of students gathered closely around desks in a classroom, reading handouts and discussing prompts together during a collaborative “World Café” activity. On the whiteboard behind them, guiding questions ask how television and cinema act as avenues of popular culture in the Philippines and which Filipino icon inspires or shapes their perspective.",
      reflection: "Participating in a World Café discussion makes sharing ideas feel more conversational and open than speaking solo in front of the whole class. Talking through prompts like popular culture and Filipino icons with classmates helps bring out different viewpoints, deepen listening, and build shared understanding through group dialogue.",
      media: {
        type: "images",
        items: [{ src: "assets/img/act-10-world-cafe.jpg", alt: "Students discussing prompts in small groups during the World Café activity" }]
      }
    },
    {
      id: "11",
      title: "Deal or No Deal",
      group: "classroom",
      groupLabel: "Classroom",
      excerpt: "Oral recitation turned into a game-show style review.",
      thumb: "assets/img/act-11-deal-or-no-deal.jpg",
      context: "This interactive classroom activity turns traditional oral recitation into a game show style experience modeled after Deal or No Deal. Displayed on a large interactive screen with briefcase prompts (About Game, Play Game, Quit), students select cases to reveal questions or speaking tasks, adding suspense, choice, and gamification to oral recitation.",
      reflection: "After doing this Deal or No Deal style oral recitation, I realized how much a playful game format changes the energy of speaking in front of the class. Instead of feeling purely pressured like in a standard recitation, the suspense of picking a briefcase kept me alert, engaged, and ready to think on my feet — showing me that adding a creative twist can ease anxiety while still testing real understanding.",
      media: {
        type: "images",
        items: [{ src: "assets/img/act-11-deal-or-no-deal.jpg", alt: "Dianna and the instructor beside the Week-Talk Deal or No Deal screen" }]
      }
    },
    {
      id: "12",
      title: "Unit 7: Social, Ethical, and Legal Responsibilities in Technology Use",
      group: "modules",
      groupLabel: "Modules & Certificate",
      excerpt: "Knowledge check scored 5 of 7 on the nine elements of digital citizenship.",
      thumb: "assets/img/act-12-unit7.jpg",
      context: "This interactive digital module covers key concepts of responsible technology use, organized into sections on two kinds of citizenship and the nine elements of digital citizenship. The screenshot shows a 7-item knowledge check (scoring 5 of 7) testing real-world scenarios — such as altruistic service through technology, environmental stewardship in recycling old electronics, and digital access for students without home internet.",
      reflection: "After finishing this activity, I realized how everyday choices with devices and connectivity connect to bigger ethical responsibilities — from disposing of old electronics thoughtfully to recognizing how unequal digital access affects learners. Missing a couple of items also reminded me to revisit the finer distinctions between digital citizenship principles so I can apply and model them more consistently in both school and daily life.",
      media: {
        type: "images",
        contain: true,
        items: [{ src: "assets/img/act-12-unit7.jpg", alt: "Unit 7 module screenshot showing a knowledge check score of 5 of 7" }]
      }
    },
    {
      id: "13",
      title: "Advocacy Campaign",
      group: "classroom",
      groupLabel: "Classroom",
      excerpt: "A campaign video on a pressing social, digital, or environmental issue.",
      context: "This activity involves planning and creating an advocacy campaign addressing a pressing social, digital, or environmental issue — such as online bullying, mental health, environmental concerns, the Safe Spaces Act, intellectual property, copyright law, digital citizenship, or related national issues. It centers on researching the issue, defining a clear message and target audience, and communicating awareness and practical action to promote positive community impact.",
      reflection: "Looking back after finishing the advocacy campaign, I realized how much more thought went into choosing the right angle and tone than I expected at the start. Working through the issue made me examine my own habits and awareness around topics like digital responsibility, fairness, and community impact, and showed me where my message could be clearer or more grounded in real examples. Overall, completing the activity left me more intentional about how I communicate on serious issues and more mindful of the everyday actions I can take beyond the task itself.",
      media: {
        type: "drive-video",
        embed: "https://drive.google.com/file/d/1zyVx-6XiJ7f8cETO17vHSnq6r0VgW2Ox/preview",
        url: "https://drive.google.com/file/d/1zyVx-6XiJ7f8cETO17vHSnq6r0VgW2Ox/view?usp=sharing"
      }
    }
  ],

  overall: {
    title: "Overall Reflection",
    text: "Looking back across all of these activities — from drafting a Grade 8 Cookery lesson plan with Gemini and building a visual presentation on Gamma.com, to restyling a portrait with AI, speaking in traditional and Deal or No Deal style oral recitations, joining a World Café group discussion, completing a distance-learning mindset course, and working through modules on AI feedback, digital citizenship, and an advocacy campaign — I see how much my growth as a learner and future educator relies on combining practical skills with thoughtful self-awareness. Each experience pushed me in a different way, whether by helping me organize structured lessons and visual materials faster, testing my ability to think clearly on my feet in front of peers, encouraging collaborative dialogue, or challenging me to consider ethics, privacy, fairness, and real-world impact when using technology and speaking up on important issues. More than just completing separate tasks, going through all of them together showed me the value of staying adaptable, verifying details carefully, and continually reflecting on how each activity shapes my confidence, responsibility, and readiness for real classroom practice."
  },

  about: {
    greeting: "Welcome! I’m Dianna Rose Jabal.",
    paragraphs: [
      "I’m 20 years old, and I am currently taking up Bachelor of Technology and Livelihood Education Major in Home Economics at the University of Camarines Norte. I was born and raised in San Pascual, Basud, Camarines Norte, and I have a passion for cooking and singing. Growing up, I was raised by my mother on how to be an independent woman because I am the eldest daughter of my parents.",
      "From then on, Mama and Papa have always had my back — they are the most supportive, loving, and caring to me and to my siblings. That’s why I am doing my best to make them proud and pay back all their sacrifices and efforts for me."
    ],
    quote: "Education is the Passport to Future, for tomorrow belongs to those who prepare for it today.",
    quoteNote: "Because education is power!",
    facts: [
      ["Full name", "Dianna Rose Jabal"],
      ["Program", "Bachelor of Technology and Livelihood Education, Major in Home Economics"],
      ["Year and block", "BTLED-HE 3A"],
      ["University", "University of Camarines Norte"],
      ["From", "San Pascual, Basud, Camarines Norte"],
      ["Loves", "Cooking and singing"]
    ],
    gallery: [
      {
        src: "assets/img/profile.jpg",
        alt: "Dianna Rose Jabal on campus",
        caption: "Campus portrait"
      },
      {
        src: "assets/img/act-10-world-cafe.jpg",
        alt: "Dianna and classmates discussing prompts during the World Café activity",
        caption: "World Café discussion"
      },
      {
        src: "assets/img/act-11-deal-or-no-deal.jpg",
        alt: "Dianna and her instructor beside the Week-Talk Deal or No Deal screen",
        caption: "Deal or No Deal recitation"
      },
      {
        src: "assets/img/act-04-original.jpg",
        alt: "Dianna Rose Jabal in school uniform",
        caption: "Student portrait"
      },
      {
        src: "assets/img/act-04-ai.jpg",
        alt: "Dianna Rose Jabal in educator uniform portrait",
        caption: "Teaching uniform portrait"
      },
      {
        src: "assets/img/act-01-survey.jpg",
        alt: "Group standing in front of the smart display presenting the AI survey",
        caption: "Survey group presentation"
      },
      {
        src: "assets/img/act-07-oral-recitation.jpg",
        alt: "Dianna answering the Stosic (2015) three roles of technology prompt during oral recitation",
        caption: "Oral recitation in class"
      }
    ]
  }
};
