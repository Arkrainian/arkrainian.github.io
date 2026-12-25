import imgNvidiaCert from '../img/nvidia_certificate.png';
import imgCyber17 from '../img/IMG_9339 (1).jpeg';
import imgCyber18 from '../img/Screenshot 2026-02-22 185905.png';
import imgHourPower from '../img/Screenshot 2026-02-22 185913.png';
import imgHB from '../img/Screenshot 2026-02-22 185920.png';
import imgDataAnalytics from '../img/Screenshot 2026-02-22 185925.png';
import imgAIML from '../img/Screenshot 2026-02-22 185929.png';
import imgBeStrong from '../img/Screenshot 2026-02-22 185935.png';
import imgIDTechLogo from '../img/img_logo_horizontalnotag_thumb_1_959ffd7b0b.jpg';
import imgUCIHall from '../img/uci_hall.jpg';
import imgCerritosHigh from '../img/cerritos_high.jpg';


export const resumeData = {
    personalInfo: {
        name: "Krish's Domain",
        title: "Software Engineer & Graphic Designer",
        email: "krishsathyan@gmail.com",
        location: "Los Angeles, CA",
        summary: "Results-oriented Software Engineer, Graphic Design Intern, and PULSE Astrophysics Regional Director with proven expertise in Python automation, C++ high-performance systems, machine learning models, and digital media design. Demonstrated success earning Certification of Completion at Los Angeles Metro, winning Capstone Research Awards in Machine Learning and Astrophysics at UC Irvine, competing as a CyberPatriot XVIII Gold Semifinalist, and earning Outstanding Delegate honors at UCLA BruinMUN 34 and Edison Model UN.",
        socials: {
            github: "github.com/Arkrainian",
        },
        meAtWork: {
            title: "Where Purpose Meets Practice",
            type: "video", // or "video"
            url: "https://www.youtube.com/embed/EmNeLbML1Z8",
            description: "This project is a physics-driven SU-57 jet simulation in Roblox that prioritizes mathematically modeled aerodynamics over arcade-style forces, using quadratic drag with a dynamically adjusted drag coefficient based on angle of attack and speed to enforce realistic energy loss at high velocities. The aircraft’s mass and inertia are tuned to reflect a heavy fifth-generation fighter, with motion governed by Newton’s laws so that momentum, turn rate, and energy retention reward smooth, disciplined flight. Thrust, lift, and drag are controlled through polynomial regression fits derived from test data, producing smooth and stable force transitions across low-speed, transonic, and high-speed regimes. Supermaneuverability is achieved through vector thrusting, where thrust is decomposed into directional components to generate both linear force and rotational torque, enabling post-stall control and rapid altitude changes inspired by real SU-57 airshow maneuvers. All forces are integrated per frame with numerical stability safeguards, while the Monument Valley–inspired environment and Top Gun: Maverick–influenced combat pacing emphasize speed, terrain-constrained maneuvering, and energy management, resulting in a continuous, equation-driven aerospace simulation rather than a scripted flight model."
        }
    },
    settings: {
        backgroundSpeed: 0.5, // 1.0 is default, lower is slower (e.g., 0.5 is half speed)
        backgroundElements: {
            words: ["കൃഷ്", "कृष", "クリシュ", "克里什", "كريش", "KRISH", "कृष्ण", "криш"],
            chars: ["0", "1", "<", ">", "/", "{", "}", "[", "]", "*", "&", "^", "%", "$", "#", "@", "!", "~", "ァ", "ィ", "イ", "ゥ", "ウ", "ガ", "卡", "കൃഷ്", "कृष्ण"]
        }
    },
    experience: [
        {
            id: 4,
            role: "Graphic Design Intern (Paid)",
            company: "LA Metro",
            period: "2026",
            description: [
                "Completed a paid Graphic Design Internship at LA Metro (Los Angeles County Metropolitan Transportation Authority), creating high-impact visual content, digital assets, and infographics for group projects.",
                "Collaborated closely with agency project leads and multidisciplinary teams to produce promotional materials, data graphics, and presentation decks adhering strictly to LA Metro brand identity guidelines.",
                "Utilized modern UI/UX design principles and Adobe Creative Suite to translate complex public transportation data into clear, accessible visual communications.",
                "Maintained design consistency across digital and print channels to enhance public engagement, stakeholder communication, and team project deliverables."
            ],
            details: {
                text: "During my paid internship at LA Metro (Los Angeles County Metropolitan Transportation Authority), I worked as a graphic designer within a collaborative project group. My primary focus was designing custom visual assets, infographics, and promotional materials for various group initiatives. This role deepened my experience in visual communication, team collaboration, branding compliance, and applying user-centric design principles in a fast-paced environment."
            }
        },
        {
            id: 5,
            role: "Regional Director",
            company: "PULSE Astrophysics Organization",
            period: "2026 - Present",
            description: [
                "Appointed Regional Director of the PULSE Astrophysics Organization, leading the organization's regional presence in astrophysics and STEM.",
                "Bridges interests in physics, astronomy, and computational science with STEM leadership and outreach."
            ],
            details: {
                text: "In 2026 I was appointed Regional Director of the PULSE Astrophysics Organization. The role connects my interests in physics, astronomy, and computational science with STEM leadership."
            }
        },
        {
            id: 1,
            role: "Freelance Game Developer",
            company: "Freelance",
            period: "2023 - Present",
            description: [
                "Engineered custom real-time physics models, vector thrust aerodynamics, and interactive gameplay systems in Luau for client Roblox Studio titles.",
                "Developed dynamic kinematic solvers and surface-normal friction algorithms to simulate realistic momentum, drag, and sliding mechanics beyond engine defaults.",
                "Built procedural animation frameworks that dynamically adjust character and vehicle rigs according to velocity vectors and surface angles.",
                "Collaborated directly with clients to translate creative vision into modular, scalable, and performance-optimized codebases."
            ],

        },
        {
            id: 2,
            role: "AI Development Consultant",
            company: "Freelance",
            period: "2024",
            description: [
                "Architected an autonomous decision-making bot in Java utilizing A* pathfinding and tactical algorithms for competitive Minecraft environments.",
                "Implemented predictive movement models and heuristic pattern recognition to forecast opponent behavior and dynamically adjust counter-strategies.",
                "Designed a modular, decoupled software architecture enabling seamless feature expansion, automated testing, and strategy tuning."
            ]
        },
        {
            id: 3,
            role: "Science Experiment Volunteer",
            company: "Cerritos Elementary",
            period: "2025",
            description: [
                "Facilitated hands-on physics and magnetism demonstrations for elementary students, translating scientific fundamentals into engaging interactive learning.",
                "Guided students through interactive experiments while managing small groups to foster curiosity in STEM fields."
            ],
            details: {
                text: "During this volunteer session at Cerritos Elementary, I worked alongside my classmates to bring science to life for younger students. My role involved explaining complex concepts like magnetism in simple, relatable terms and helping kids conduct their own experiments. It was a rewarding experience focused on STEM outreach and community engagement."
            }
        }
    ],
    leadership: [
        {
            slug: "creator-club", name: "Creator Club", role: "President", place: "Cerritos High School",
            line: "Helping students make and grow their own social media content",
            about: [
                ["What the club does", "Creator Club helps students turn an idea into something they can post. That covers the whole path: finding a topic, planning and filming it, editing, and writing the title, thumbnail or caption that gets someone to stop and look. It is for people starting from nothing as much as for people who already have a channel."],
                ["What I do", "As president I lead the club and set its direction. I help members work out what they want to make, give feedback on what they have made, and help when someone is stuck on the technical side."],
                ["What I bring to it", "I run my own YouTube channel, Acrowbatics100, where I publish my simulations and projects, and I worked as a graphic design intern at LA Metro. I try to pass on what I learned from both."]
            ]
        },
        {
            slug: "chikara", name: "Chikara", role: "Vice President", place: "Cerritos High School",
            line: "Connecting students with Japanese language and culture",
            about: [
                ["What the club does", "Chikara helps students connect with Japan: its language, its culture and the other people at school who care about them. You don’t need to speak Japanese or have a Japanese background. Being curious is enough."],
                ["What I do", "As vice president I work with the president to run the club, and step in to lead when needed. A big part of the role is making sure new members feel welcome and have someone to talk to."],
                ["Why it matters to me", "A culture is easier to understand through people than through a textbook. Chikara gives students a relaxed place to start."]
            ]
        },
        {
            slug: "jnhs", name: "Japanese National Honor Society", role: "Director of Publicity", place: "Cerritos High School",
            line: "Reinforcing what students learn about Japanese traditions",
            about: [
                ["What the society does", "The Japanese National Honor Society (JNHS) recognises students who do well in Japanese. Our chapter also reinforces the traditions behind the language, so that what people learn in class stays with them outside it."],
                ["What I do", "As director of publicity I get the word out. I let students know what the society is doing and how to take part, and I present it in a way that makes them want to come."],
                ["How it connects", "Good publicity here means explaining a tradition clearly and respectfully in very little space. It draws on the same design skills I used at LA Metro."]
            ]
        },
        {
            slug: "be-strong", name: "Be Strong", role: "Student State Representative", place: "Be Strong", period: "2025 to now",
            line: "Speaking up for student mental health and against bullying",
            about: [
                ["What Be Strong does", "Be Strong works to build resilience, promote inclusion and prevent bullying among students."],
                ["What I do", "I was appointed a Student State Representative on September 22, 2025. I advocate for mental health awareness, including regular check-ins, so that asking someone how they are really doing becomes normal. I also encourage students to look out for each other and include people who are being left out."],
                ["What a check-in is", "It is a simple, honest conversation about how someone is coping, before things get serious. I’m a student, not a counsellor, so part of the job is helping people reach a trusted adult or a professional when they need one."]
            ]
        }
    ],
    education: [
        {
            id: 3,
            degree: "Currently Enrolled",
            school: "Cerritos High School",
            year: "2024 – 2026 (Enrolled)",
            status: "enrolled",
            description: "High school coursework emphasizing Computer Science, Mathematics, and Physics.",
            url: "https://www.cerritoshs.us/",
            image: imgCerritosHigh
        },
        {
            id: 6,
            degree: "Certification of Completion of Internship",
            school: "Los Angeles Metro",
            year: "7/31/2026",
            status: "completed",
            url: "https://www.metro.net/",
            description: "Completed a paid Graphic Design Internship at Los Angeles County Metropolitan Transportation Authority (LA Metro), creating visual communications, digital assets, and transit infographics."
        },
        {
            id: 1,
            degree: "Certification in Machine Learning (Glioma Detection Capstone Award)",
            school: "UC Irvine ICS Summer Academy",
            year: "7/25/2025",
            status: "completed",
            url: "https://uci.edu/",
            description: "Attended the UC Irvine ICS Summer Academy, earning a certificate and Capstone Award in Machine Learning by developing dual-stream neural nets and predictive models in Python using Google Colab.",
            image: imgUCIHall
        },
        {
            id: 2,
            degree: "Certification in Data Science (Stellar Classification Capstone Award)",
            school: "UC Irvine ICS Summer Academy",
            year: "7/18/2025",
            status: "completed",
            url: "https://uci.edu/",
            description: "Earned a certificate and Capstone Award in Data Science through hands-on statistical modeling, data wrangling, visualization, and astrophysical inference in Python and R.",
            image: imgUCIHall
        },
        {
            id: 5,
            degree: "Certificate in Artificial Intelligence and Machine Learning",
            school: "NVIDIA / iD Tech",
            year: "6/30/2024",
            status: "completed",
            url: "https://www.nvidia.com/",
            description: "Participated in an intensive AI & Machine Learning program exploring GPU-accelerated computing and neural network optimization using the NVIDIA software stack.",
            image: imgIDTechLogo
        },
        {
            id: 4,
            degree: "CS50: Introduction to Computer Science",
            school: "Harvard University (Self-Study)",
            year: "2023",
            status: "completed",
            description: "Independently self-studied Python and C through Harvard’s CS50, mastering data structures, memory allocation, pointers, algorithms, and low-level program execution.",
            url: "https://cs50.harvard.edu/",
            image: "https://www.classcentral.com/report/wp-content/uploads/2022/05/cs50-2023-banner-e1673610020393.png"
        }
    ],
    skills: [
        {
            name: "Generative AI",
            level: 80,
            status: "learned",
            description: "Leveraging Generative AI models, prompt engineering, LLM integration, and RAG architectures for intelligent application development."
        },
        {
            name: "Graphic Design & UI/UX",
            level: 95,
            status: "learned",
            description: "Designing visual branding, promotional graphics, digital assets, and infographics adhering strictly to brand identity standards, as demonstrated during my paid internship at LA Metro."
        },
        {
            name: "Python",
            level: 100,
            status: "learned",
            description: "My primary language for automation, AI/ML, and backend development. I have extensive experience with libraries like NumPy, Pandas, TensorFlow, and PyTorch, as well as building complex scripts for data analysis and system orchestration."
        },
        {
            name: "HTML / CSS / JS",
            level: 95,
            status: "learning",
            description: "The core triad of web development. I focus on semantic HTML, modern CSS features (Grid/Flexbox, Animations), and ES6+ JavaScript to build responsive and interactive frontend experiences."
        },
        {
            name: "C++",
            level: 90,
            status: "learning",
            description: "Used for high-performance systems programming and game development. I work with pointers, memory management, and OOP principles to write optimized code for simulations and complex algorithms."
        },
        {
            name: "UI/UX Design",
            level: 85,
            status: "learning",
            description: "Designing intuitive and aesthetically pleasing interfaces. I focus on user flow, accessibility, and visual hierarchy to create engaging digital experiences."
        },
        {
            name: "Node.js",
            level: 80,
            status: "learning",
            description: "Building scalable backend services and RESTful APIs. I use Node.js for server-side logic, real-time applications with WebSockets, and managing database interactions."
        },
        {
            name: "R",
            level: 80,
            status: "learning",
            description: "Utilized for statistical analysis and data visualization. I use R to process large datasets, perform hypothesis testing, and generate insightful plots for research."
        },
        {
            name: "CUDA",
            level: 80,
            status: "learning",
            description: "Parallel computing on GPUs. I'm exploring CUDA to accelerate heavy computational tasks, particularly in machine learning and physics simulations, by leveraging the power of NVIDIA graphics cards."
        },
        {
            name: "Three.js",
            level: 75,
            status: "learning",
            description: "Creating immersive 3D experiences for the web. I use Three.js to render scenes like this portfolio background, working with geometries, materials, shaders, and lighting to bring 3D graphics to the browser."
        },
        {
            name: "TypeScript",
            level: 60,
            status: "learning",
            description: "Enhancing JavaScript with static typing. I use TypeScript to write more robust and maintainable code, catching errors early and improving the development workflow with better IDE support."
        },
        {
            name: "Next.js",
            level: 50,
            status: "learning",
            description: "React framework for production. I'm learning Next.js to build server-side rendered (SSR) and statically generated (SSG) web applications for better performance and SEO."
        },
        {
            name: "Cloud Architecture",
            level: 30,
            status: "learning",
            description: "Designing scalable cloud solutions. I'm starting to explore services like AWS and Google Cloud to understand how to deploy, manage, and scale applications in the cloud."
        }
    ],
    otherSkills: [
        {
            name: "Cooking",
            level: 85,
            status: "learning",
            description: "Cooking is a genuine passion of mine, and I take great pride in exploring a wide range of cuisines, recipes, and cooking techniques to craft meals that are both flavorful and nutritious. I am experienced in preparing a variety of dishes, including perfectly cooked salmon, well-seasoned burgers, fresh and balanced salads, and slow-cooked brisket, which is one of my specialties. In addition to savory dishes, I enjoy making traditional beverages such as Indian tea (chai), Krishna coffee, and classic South Indian filter coffee, paying close attention to authenticity, balance, and presentation. Through cooking, I continuously refine my skills while expressing creativity and care in every meal I prepare."
        }
    ],
    projects: [
        {
            id: 18,
            order: -8,
            title: "Cosmic Discovery",
            description: "A solar system you can fly through, land on and break, on Windows or in your browser.",
            details: "Cosmic Discovery is a gravity simulation of the solar system with 8 planets, 28 moons, 36 worlds you can walk on and a lab of 57 worked equations.",
            study: [
                ["The idea", "What happens if you swap the Sun for Betelgeuse? Mercury, Venus, Earth and Mars disappear inside it, and Jupiter only just survives. I wanted an app where you can ask that kind of question and watch the answer."],
                ["What you can do", "Fly past 8 planets and 28 moons, or press Land and walk on any of 36 worlds. On the Moon one jump lasts about four seconds. On Mars the sunset is blue. The stars overhead come from a real catalogue, in their real positions.\n\nThen break it. Add a black hole nine times heavier than the Sun, swap the star, or change a planet’s mass and see what the rest of the system does."],
                ["How it works", "Every planet, moon and star pulls on all the others, 144 times per simulated second, using Newton’s law of gravity and the leapfrog method. More than 200,000 ring and asteroid pieces move under that gravity too. The Windows version is C++ and OpenGL, with CUDA moving the particles on the graphics card. The browser version is JavaScript and WebGL, and also runs on phones."],
                ["The Lab", "There are 57 equations, filled in with published figures from NASA, JPL and NIST. Each one shows its working step by step, and checks units, so adding kilometres to seconds is refused."],
                ["Where it simplifies", "Distances between planets are squeezed so you can see them together, so a black hole run is not a forecast for the real solar system. The landscapes are invented to fit what is known about each world. They are not real maps."]
            ],
            tech: ["C++", "OpenGL", "CUDA", "JavaScript", "WebGL"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/v5BqUf6BWkw"
            },
            links: {
                demo: "https://cosmic-discovery-pearl.vercel.app",
                video: "https://youtu.be/v5BqUf6BWkw"
            }
        },
        {
            id: 16,
            order: -10,
            title: "Singularity: Black Hole Simulator",
            description: "A C++ and CUDA simulator that computes how light travels through curved spacetime around a black hole.",
            details: "Singularity integrates the null geodesic equation for every pixel with RK4 and curvature-adaptive steps. The bent light, the shadow, the Einstein ring and the lensed accretion disk are all direct output of that integration, not a screen-space effect.\n\nIt began as a single Schwarzschild black hole. It now has a rotating Kerr mode with frame dragging and an ergosphere, approximate binary black holes, tidal disruption of stars and planets, and a star map of about 35 real stars, black holes and galaxies at their real distances. You can also fly a ship through all of it, falling under the exact general-relativistic acceleration.\n\nThe GPU path is a CUDA port that shares its numerical core with the CPU version and is checked against it. The project has 201 automated checks against known closed-form results and published data. Where something is an approximation, such as lensing in binary mode, the app says so.",
            study: [
                ["The problem", "Most black hole visuals bend a finished picture with a shader. They look right without being right. I wanted the shadow, the Einstein ring and the lensed disk to come out of the equations by themselves."],
                ["What I built", "Singularity integrates the null geodesic equation for every pixel, with RK4 and steps that shrink where spacetime curves more. It began with one Schwarzschild black hole. It now has a rotating Kerr mode with frame dragging, approximate binary black holes, tidal disruption of stars and planets, and a star map of about 35 real objects at their real distances.\n\nThe GPU version is a CUDA port that shares its numerical core with the CPU version, so the two can be compared directly. You can also fly a ship through all of it, falling under the exact general-relativistic acceleration."],
                ["How I know it works", "201 automated checks compare it with closed-form results and published data, and all of them pass. One example is the critical impact parameter, the line between light that escapes and light that is captured. Two independent calculations agree on 5.196152423, matching to at least nine significant figures."],
                ["Where it approximates", "No exact solution exists for two black holes orbiting each other, so lensing in binary mode is an approximation. The app says so on screen, as it does wherever a visual is a stand-in."]
            ],
            tech: ["C++", "CUDA", "OpenGL", "General relativity", "Numerical methods"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/m5SHL4VReW8"
            },
            links: {
                video: "https://youtu.be/m5SHL4VReW8",
                code: "https://github.com/Arkrainian/BlackHoleProject"
            }
        },
        {
            id: 17,
            order: -5,
            title: "Su-57 Flight Model",
            description: "A Su-57 simulation in Roblox flown by equations of motion instead of arcade forces.",
            details: "Drag is quadratic, with a coefficient that changes with angle of attack and speed, so hard turns cost energy the way they do in a real aircraft. Mass and inertia are tuned for a heavy fifth-generation fighter, which rewards smooth flying.\n\nThrust, lift and drag come from polynomial regression fits, which keeps the forces continuous from low speed through transonic. Thrust vectoring splits engine thrust into linear force and torque, so the jet can keep manoeuvring past the stall like the Su-57 does at airshows.\n\nThe canyon setting is inspired by Monument Valley and the pacing by Top Gun: Maverick.",
            study: [
                ["The problem", "Arcade flight pushes the plane wherever you point it. I wanted a jet that has to manage its energy, where a hard turn costs speed you then have to earn back."],
                ["What I built", "Drag is quadratic, with a coefficient that changes with angle of attack and speed. Mass and inertia are tuned for a heavy fifth-generation fighter. Thrust, lift and drag come from polynomial regression fits to test data, which keeps the forces continuous from low speed through transonic."],
                ["Past the stall", "Thrust vectoring splits engine thrust into linear force and torque, so the jet can keep manoeuvring after the wings give up, like the real Su-57 does at airshows."],
                ["The result", "Every force is integrated each frame, with safeguards for numerical stability. The canyon setting is inspired by Monument Valley and the pacing by Top Gun: Maverick."]
            ],
            tech: ["Luau", "Roblox Studio", "Aerodynamics", "Regression"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/EmNeLbML1Z8"
            },
            links: {
                video: "https://youtu.be/EmNeLbML1Z8"
            }
        },
        {
            id: 2,
            order: -2,
            title: "Glioma Detection Capstone Project (UCI/ICS)",
            description: "This project involved using machine learning to detect glioma in MRI images and CSV data.",
            details: "This research-oriented project focuses on the application of deep learning architectures to the critical challenge of early glioma detection. I engineered a dual-stream neural network capable of concurrently processing high-resolution MRI volumetric data and structured patient clinical records. The image processing stream utilizes a custom-tuned Convolutional Neural Network (CNN) with residual connections to identify subtle micro-structural abnormalities in brain tissue, while the clinical stream employs gradient-boosted decision trees to contextualize imaging findings with metabolic markers.\n\nThe resulting diagnostic tool demonstrates significant improvements in classification sensitivity compared to traditional radiomic approaches. By fine-tuning the model through extensive hyperparameter optimization and cross-validation techniques, I achieved a robust F1-score that validates the model's reliability in clinical simulation environments. This project underscores the transformative potential of artificial intelligence in neuro-oncology, offering a pathway toward more precise, automated, and timely interventions for brain tumor patients.",
            tech: ["Python", "R"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/dGgaHxOpxM4"
            },
            links: {
                video: "https://www.youtube.com/watch?v=dGgaHxOpxM4",
                presentation: "https://docs.google.com/presentation/d/1pslboVa9bVIkX55sk2et7TP7foXc_t3iaI3u7hCWou4/edit?usp=sharing"
            }
        },
        {
            id: 13,
            order: -1.5,
            title: "Astrophysics Stellar Classification Capstone Project (UCI/ICS)",
            description: "A machine learning project that classifies stars based on their spectral characteristics using astrophysical data.",
            details: "This capstone project, completed as part of the UCI Data Science Summer Academy, focuses on the automated classification of stars. Utilizing a comprehensive dataset of stellar parameters—including temperature, luminosity, radius, and absolute magnitude—I developed a robust predictive model to categorize stars into their respective spectral classes (O, B, A, F, G, K, M). The project involved extensive data preprocessing, the generation of Hertzsprung-Russell diagrams for visual analysis, and the implementation of advanced classification algorithms. This work demonstrates the intersection of astrophysics and data science, applying computational methods to solve complex astronomical classification challenges.",
            tech: ["Python", "Machine Learning", "Astrophysics", "Data Science"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/KZWtHlS1epw"
            },
            links: {
                video: "https://youtu.be/KZWtHlS1epw"
            }
        },
        {
            id: 8,
            order: 19.8,
            title: "Roblox Sliding Physics",
            description: "Roblox Sliding Physics is a Lua-based system that uses realistic friction, acceleration, and velocity integration driven by RunService to simulate smooth, responsive character sliding using real-time physics updates.",
            details: "This project is implemented entirely in Roblox Lua and leverages RunService.Heartbeat for frame-accurate physics stepping, computing forces such as gravity, surface-normal friction, and velocity damping each frame while dynamically updating character linear velocity, accounting for slope angles, surface materials, mass-like tuning parameters, and input-based force application, resulting in smooth momentum-preserving slides that feel physically grounded, scalable across frame rates, optimized for performance, and designed to closely mirror real-world kinematics rather than relying on default humanoid movement.",
            tech: ["Roblox", "Lua", "Physics"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/rMN4JQJAC50"
            },
            links: {
                //        code: "https://github.com/acrowbatics100",
                video: "https://www.youtube.com/watch?v=rMN4JQJAC50"
            }
        },
        {
            id: 7,
            order: 1,
            title: "Raspberry Pi Secure VPN Gateway",
            description: "Engineered a private, encrypted VPN tunnel using a Raspberry Pi to ensure secure remote access and data privacy.",
            details: "This project involved the deployment of a hardened VPN gateway on Raspberry Pi hardware to facilitate secure, encrypted communication between remote clients and a local network. I utilized the WireGuard protocol for its superior performance and modern cryptographic primitives, implementing a robust peer-to-peer architecture that minimizes latency while maximizing throughput. The setup includes a custom firewall configuration using iptables to enforce strict traffic isolation and prevent DNS leaks.\n\nTo ensure enterprise-grade security, I implemented automated security audits and two-factor authentication for administrative access. The project also features a real-time monitoring dashboard to track connection status and bandwidth utilization. This implementation serves as a cost-effective, high-performance alternative to commercial VPN solutions, providing full control over data privacy and network sovereignty.",
            tech: ["Linux", "Raspberry Pi", "WireGuard", "Networking"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/bOiTHf8aeO8"
            },
            links: {
                //    code: "https://github.com/acrowbatics100",
                video: "https://youtu.be/bOiTHf8aeO8"
            }
        },
        {
            id: 11,
            order: 20,
            title: "Cozmo Voice-Activated Robot System",
            description: "A voice-controlled robotics project utilizing the Anki Cozmo SDK to create an intelligent, speech-responsive robot companion.",
            details: "In 2022, I developed an advanced voice-activated control system for the Anki Cozmo robot, integrating speech recognition technology with the Cozmo SDK to create a seamless human-robot interaction experience. This project combined natural language processing with robotics programming to enable hands-free control and intelligent responses.\\n\\nThe system utilizes Python's speech recognition libraries to capture and process voice commands in real-time, translating spoken instructions into executable robot behaviors. I implemented a custom command parser that maps natural language inputs to Cozmo's extensive API, enabling complex actions such as navigation, facial recognition, object manipulation, and emotional expressions. The robot can respond to commands like 'find your cube,' 'do a trick,' or 'recognize my face,' demonstrating sophisticated behavior coordination.\\n\\nBeyond basic command execution, I integrated contextual awareness, allowing Cozmo to maintain conversation state and respond intelligently to follow-up commands. The project features error handling for misrecognized speech, visual feedback through Cozmo's expressive face display, and adaptive learning to improve recognition accuracy over time. This project showcases the intersection of AI, robotics, and human-computer interaction, demonstrating how voice interfaces can make technology more accessible and engaging.",
            tech: ["Python", "Anki Cozmo SDK", "Speech Recognition", "Robotics", "AI"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/bvgXM9RaL4k"
            },
            links: {
                //   code: "https://github.com/acrowbatics100",
                video: "https://youtu.be/bvgXM9RaL4k"
            },
            year: "2022"
        },
        {
            id: 9,
            order: 30,
            title: "Minecraft Clone in Python",
            description: "A voxel-based 3D game engine built from scratch using Python, featuring procedural terrain generation and real-rendering.",
            details: "This ambitious project involved developing a fully functional voxel-based game engine using Python and OpenGL, replicating core Minecraft mechanics from the ground up. I implemented a chunk-based world generation system using Perlin noise algorithms to create realistic, procedurally generated terrain with biomes, caves, and natural formations.\\n\\nThe rendering pipeline utilizes vertex buffer objects (VBOs) and frustum culling to optimize performance, allowing smooth frame rates even with thousands of visible blocks. The engine supports first-person camera controls with collision detection, block placement and destruction with raycasting, and a texture atlas system for efficient GPU memory usage. Additional features include day-night cycles, basic lighting calculations, and support for multiple block types with unique properties. This project demonstrates deep understanding of 3D graphics programming, spatial data structures, and performance optimization techniques in game development.",
            tech: ["Python", "Pygame", "OpenGL", "3D Graphics", "Algorithms"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/NbZIGXhwXYg"
            },
            links: {
                video: "https://www.youtube.com/watch?v=NbZIGXhwXYg"
            }
        },
        {
            id: 15,
            order: 19.9,
            title: "EMP (Elite Media Player)",
            description: "A custom-built media player application designed for seamless playback and intuitive user experience.",
            details: "Elite Media Player (EMP) is a feature-rich media player application I developed to provide a streamlined and powerful media playback experience. The project focuses on creating an intuitive interface while maintaining robust functionality for various media formats.\\n\\nThe application includes custom playback controls, playlist management, and support for multiple audio and video codecs. I implemented a clean, modern UI with responsive design principles, ensuring smooth performance across different screen sizes. The player features advanced controls including playback speed adjustment, volume normalization, and keyboard shortcuts for power users. This project demonstrates my ability to create polished, user-focused applications with attention to both functionality and design aesthetics.",
            tech: ["Media Player", "UI/UX Design", "Application Development"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/OvE5AGsOIJg"
            },
            links: {
                //   code: "https://github.com/acrowbatics100",
                video: "https://youtu.be/OvE5AGsOIJg"
            }
        },
        {
            id: 3,
            order: -1,
            title: "Congressional App Challenge Submission",
            description: "A high-performance Solar System simulation engineered in C++ for the Congressional App Challenge.",
            details: "As my official submission for the Congressional App Challenge, this project represents a deep dive into celestial mechanics and high-performance computing. Engineered from the ground up in C++, the simulation employs advanced N-body algorithms to accurately calculate the gravitational interactions between planetary bodies in real-time. The architecture prioritizes computational efficiency, leveraging optimized data structures to maintain high precision even during complex orbital sequences. This submission showcases the fusion of rigorous mathematical modeling with software engineering, aimed at creating an educational and scientifically grounded digital experience.",
            tech: ["C++", "Physics", "Celestial Mechanics"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/9QV4w0NZG0o"
            },
            links: {
                video: "https://www.youtube.com/watch?v=9QV4w0NZG0o"
            }
        },
        {
            id: 14,
            order: -1,
            title: "Making of the Solar System",
            description: "A detailed dev log documenting the engineering journey of building a high-performance celestial simulation.",
            details: "This dev log provides a behind-the-scenes look at the technical challenges and breakthroughs encountered while building my Solar System simulation. I document the iterative process of implementing N-body physics, optimizing C++ code for real-time performance, and creating a visually compelling representation of celestial bodies. From the initial mathematical models to the final rendering optimizations, this log serves as a chronological record of my growth as a developer and my commitment to precision and engineering excellence. It highlights the 'how' and 'why' behind the simulation, offering insights into the complex interactions that bring the digital cosmos to life.",
            tech: ["C++", "Physics", "Celestial Mechanics", "Dev Log"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/og3xazgqunk"
            },
            links: {
                video: "https://youtu.be/og3xazgqunk"
            }
        },
        {
            id: 4,
            order: 70,
            title: "Roblox Studio Creations",
            description: "These Roblox Studio creations uses physics to make characters slide realistically across surfaces..",
            details: "This collection of projects pushes the boundaries of real-time physics simulation within the Roblox engine, utilizing the Luau scripting language to create highly nuanced character-environment interactions. I developed a custom kinematic solver that overrides standard movement behaviors to simulate realistic inertia, friction, and momentum-based sliding. By calculating surface normals and applying vector-based force injections, the system achieves a tactile, high-skill movement ceiling that feels distinct from generic game mechanics.\n\nIn addition to the core physics engine, these creations feature a procedural animation system that dynamically adjusts character rigs based on their velocity and the angle of the terrain. This attention to detail extends to environmental triggers and particle effects that provide visual feedback for physical interactions. The project serves as a masterclass in leveraging limited engine APIs to build premium, high-fidelity gameplay systems that prioritize mechanical depth and player immersion.",
            tech: ["Lua", "Roblox Studio"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/rlVMoYQdl0A"
            },
            links: {
                video: "https://www.youtube.com/watch?v=rlVMoYQdl0A&list=PLSruWmN7nbXRQHflOoKvk_ZqL3Lnd3iVz",

            }
        },
        {
            id: 5,
            order: 19.6,
            title: "IDTech Nvidia ML Class Project",
            details: "Participating in an intensive Machine Learning program at the University of California, Irvine, I explored the cutting edge of GPU-accelerated computing using the NVIDIA software stack. The curriculum involved deep dives into neural network architectures, where I utilized NVIDIA's specialized libraries to optimize the training of computer vision models. By leveraging Google Colab as a cloud-based development environment, I was able to iterate rapidly through complex model architectures, focusing on efficiency and high-throughput data processing.\n\nThe project portfolio culminated in the development of a suite of ML applications covering image recognition, sentiment analysis, and reinforced learning systems. I gained hands-on experience in gradient descent optimization, backpropagation mechanics, and the practical application of various loss functions. This intensive training provided a solid foundation in the mathematical and engineering principles that drive modern artificial intelligence, preparing me for complex challenges in the field of autonomous systems and data science.",
            description: "I did a two week program at University of California, Irvine for the topic of Machine Learning.",
            tech: ["Python", "Google Collab"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/j-lUg7wPf-w"
            },
            links: {
                video: "https://www.youtube.com/watch?v=j-lUg7wPf-w",

            }
        },
        {
            id: 6,
            order: 1000,
            title: "This Portfolio",
            description: "This is the portfolio I made.",
            details: "The black hole on the home page is ray traced in a fragment shader: every pixel integrates a light path through Schwarzschild spacetime and picks up Doppler and gravitational shift where it crosses the disk. The sky behind it is a real panorama of the Milky Way.\n\nThe F-22 and Su-57 are 3D models lit to match the disk. The site is built with React, Vite and Three.js.",
            tech: ["Three.js", "GLSL", "React", "Vite"],
            media: {},
            links: {
                demo: "https://arkrainian.github.io",
                code: "https://github.com/Arkrainian/arkrainian.github.io"
            }
        },

        {
            id: 10,
            order: 100,
            title: "Scratch Cat's Adventure",
            description: "An interactive platformer game built in Scratch featuring the iconic Scratch Cat character navigating through challenging levels.",
            details: "This project represents one of my earliest forays into game development, created with the dedication and passion that only a kid with a vision can have. I spent countless hours designing and implementing a multi-level platformer, teaching myself the fundamentals of game mechanics through trial, error, and pure determination.\\n\\nThe game features custom sprite animations, collision detection systems I built from scratch, and progressively challenging levels that I meticulously crafted and playtested. Each obstacle, collectible, and enemy behavior was the result of iterative refinement and creative problem-solving. This project wasn't just about building a game—it was about discovering my love for programming and proving to myself that I could bring my ideas to life. The countless late nights and unwavering commitment to making this game work taught me persistence, creativity, and the joy of seeing others play something I created.",
            tech: ["Scratch", "Game Design", "Animation", "Logic"],
            media: {
                type: "video",
                url: "https://www.youtube.com/embed/YNy_16Ibwbg"
            },
            links: {
                code: "https://scratch.mit.edu/projects/410585863/"
            }
        }
    ],
    about: {
        backstory: [
            "My coding journey helps answer the question: 'How do things move?' Starting with basic script loops, I quickly became obsessed with the math behind motion. I spent years reverse-engineering movement mechanics, leading me from simple Python scripts to complex C++ simulations.",
            "I specialize in engineering custom physics engines and kinematic solvers. Whether it's calculating surface vectors for realistic character movement or simulating aerodynamic drag for flight models, I love translating the laws of physics into code. I've built systems that handle real-time collision detection, rigid body dynamics, and procedural animation.",
            "Today, I'm diving deeper into high-performance computing, optimizing solvers to run at frame-perfect speeds. If it involves vectors, forces, or momentum, I'm probably writing code for it."
        ],
        timeline: [
            {
                year: "2026",
                title: "LA Metro Graphic Design Internship & Certification",
                description: "Completed a paid Graphic Design Internship at Los Angeles Metro (7/31/2026), producing high-impact visual communications, digital assets, and transit infographics.",
                image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2026",
                title: "PULSE Astrophysics Regional Director & MUN Honors",
                description: "Appointed Regional Director of the PULSE Astrophysics Organization and earned Outstanding awards at UCLA's BruinMUN 34 (11/8/2026) and Edison Advanced Conference (10/11/2026), plus Huntington Beach Commendation (4/19/2026).",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2026",
                title: "CyberPatriot XVIII Gold / Semifinalist",
                description: "Advanced to Gold Tier Semifinalist (1/17/2026) and Gold (1/18/2026) with the Cypress College P.A.C.E. team in the Air & Space Forces Association National Youth Cyber Defense Competition.",
                image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2025",
                title: "Modern Interactive Interfaces",
                description: "Specializing in premium web experiences by integrating Three.js and custom GLSL shaders to create immersive, 3D-driven user interfaces and animations.",
                image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2025",
                title: "AI Research & Implementation",
                description: "Collaborated with experts at the UCI ICS Summer Academy to explore neural networks and machine learning models, earning Capstone Awards in Glioma Detection (7/25/2025) and Stellar Classification (7/18/2025).",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2024",
                title: "Physics-Driven Game Design",
                description: "Mastered game development within Roblox Studio, utilizing the Luau scripting language to engineer complex environments featuring sophisticated, real-world physics simulations and character interactions.",
                image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2024",
                title: "Computational Physics & Simulations",
                description: "Developed a deep interest in the intersection of math and code, exploring physical laws through custom-built simulations and mathematical models to understand real-world systems.",
                image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2024",
                title: "Professional C++ Development",
                description: "Deepened my expertise in Object-Oriented Programming (OOP) by adopting C++, focusing on optimization and efficient resource utilization for complex applications.",
                image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2023",
                title: "Game Engine Architecture",
                description: "Began architecting interactive 3D environments and gameplay systems within Unity, utilizing C# to implement high-performance character controllers and physics solvers.",
                image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2020",
                title: "Computer Science Excellence",
                description: "Dedicated the pandemic period to rigorous self-study through Harvard's CS50, gaining a comprehensive understanding of algorithms, security, and web development.",
                image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2019",
                title: "Systems Programming in C",
                description: "Transitioned to low-level systems programming, mastering memory management, pointers, and data structures to understand the core mechanics of computing.",
                image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2019",
                title: "Anki SDK & Robotics",
                description: "Advanced into hardware interaction by leveraging the Anki SDK to program complex autonomous behaviors and AI routines for the Cozmo robotics platform.",
                image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2018",
                title: "Python Foundations",
                description: "Transitioned to text-based coding with Python, developing a strong foundation in syntax and problem-solving through automation scripts and early data analysis.",
                image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80"
            },
            {
                year: "2016",
                title: "Visual Programming with Scratch",
                description: "Ignited my passion for computer science at the age of 7 by building interactive stories and games using Scratch, mastering the fundamentals of logic and loops.",
                image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80"
            }
        ],
        hobbies: [
            {
                name: "3D Art & Animation",
                description: "I love creating immersive 3D worlds using Blender and Three.js. It's the perfect intersection of art and code.",
                icon: "🎨"
            },
            {
                name: "Space Exploration",
                description: "Deeply interested in astrophysics and the future of human space travel. I often spend nights stargazing.",
                icon: "🚀"
            },
            {
                name: "Game Development",
                description: "Building interactive experiences and exploring game physics in my free time.",
                icon: "🎮"
            }
        ]
    },
    awards: [
        {
            id: 14,
            title: "Outstanding — UCLA's BruinMUN 34 Advanced Conference",
            issuer: "UCLA's BruinMUN 34 Advanced Conference (Model UN)",
            year: "11/8/2026",
            description: "Awarded Outstanding Delegate at UCLA's 34th annual BruinMUN Advanced Model United Nations Conference.",
            icon: "trophy",
            details: {
                text: "Earned the Outstanding Delegate award at UCLA's BruinMUN 34 Advanced Conference (Model UN) on November 8, 2026, recognized for excellence in diplomatic negotiation, policy analysis, caucus leadership, and resolution drafting."
            }
        },
        {
            id: 12,
            title: "Outstanding — Edison High School Advanced Conference",
            issuer: "Edison High School Advanced Conference (Model UN)",
            year: "10/11/2026",
            description: "Awarded Outstanding Delegate at the Edison High School Advanced Model United Nations Conference.",
            icon: "trophy",
            details: {
                text: "Received the Outstanding Delegate award at the Edison High School Advanced Conference (Model UN) on October 11, 2026, demonstrating strong parliamentary debate, coalition building, and strategic resolution authorship."
            }
        },
        {
            id: 13,
            title: "Certification of Completion of Internship",
            issuer: "Los Angeles Metro",
            year: "7/31/2026",
            description: "Awarded Certification of Completion for the paid Graphic Design Internship at Los Angeles County Metropolitan Transportation Authority.",
            icon: "award",
            details: {
                text: "Awarded the official Certification of Completion of Internship by Los Angeles Metro on July 31, 2026, recognizing successful delivery of high-impact visual branding, digital assets, and public transit infographics."
            }
        },
        {
            id: 6,
            title: "Commendation — Huntington Beach High School Advanced Conference",
            issuer: "Huntington Beach High School Advanced Conference (Model UN)",
            year: "4/19/2026",
            description: "Awarded Commendation for outstanding diplomatic performance and contributions at the Huntington Beach High School Advanced Conference (Model UN).",
            icon: "award",
            details: {
                text: "Awarded a Commendation at the Huntington Beach High School Advanced Model United Nations Conference (4/19/2026). Representing Albania in the Disarmament and International Security Committee (DISEC), I engaged in rigorous debate, diplomatic negotiation, and collaborative resolution drafting to address complex global security challenges.",
                media: [
                    { type: 'image', url: imgHB }
                ]
            }
        },
        {
            id: 4,
            title: "Gold — CyberPatriot XVII",
            issuer: "CyberPatriot XVII (Air & Space Forces Association), Cypress College P.A.C.E. team",
            year: "1/18/2026",
            description: "Earned Gold tier recognition in the Air & Space Forces Association's National Youth Cyber Defense Competition with the Cypress College P.A.C.E. team.",
            icon: "star",
            details: {
                text: "Earned Gold tier recognition in CyberPatriot XVII (1/18/2026) with the Cypress College P.A.C.E. team. Identified and mitigated cybersecurity vulnerabilities across Windows and Linux operating systems, hardening system configurations, managing user policies, and implementing firewall rules.",
                media: [
                    { type: 'image', url: imgCyber17 }
                ]
            }
        },
        {
            id: 5,
            title: "Gold / Semifinalist — CyberPatriot XVIII",
            issuer: "CyberPatriot XVIII (Air & Space Forces Association), Cypress College P.A.C.E. team",
            year: "1/17/2026",
            description: "Advanced to Gold / Semifinalist in the premier national high school cyber defense competition with the Cypress College P.A.C.E. team.",
            icon: "trophy",
            details: {
                text: "Advanced to Gold / Semifinalist in CyberPatriot XVIII (1/17/2026) serving on the Cypress College P.A.C.E. team. Collaborated with peers to secure complex virtual networks and defend against advanced cybersecurity vulnerabilities in system administration and incident response.",
                media: [
                    { type: 'image', url: imgCyber18 }
                ]
            }
        },
        {
            id: 11,
            title: "Student State Representative",
            issuer: "Be Strong",
            year: "9/22/2025",
            description: "Appointed as an official Be Strong Student State Representative to foster resilience, inclusion, and anti-bullying initiatives.",
            icon: "award",
            details: {
                text: "Appointed as an official Be Strong Student State Representative (9/22/2025), actively working to foster resilience, promote inclusion, and prevent bullying within the student community. Through this role, I advocate for mental health awareness and empower peers to create a supportive and positive school environment.",
                media: [
                    { type: 'image', url: imgBeStrong }
                ]
            }
        },
        {
            id: 10,
            title: "Glioma Detection Capstone Award",
            issuer: "UC Irvine ICS Summer Academy",
            year: "7/25/2025",
            description: "Recognized for engineering a dual-stream neural network for early glioma detection using MRI and clinical records.",
            icon: "trophy",
            details: {
                text: "Awarded on 7/25/2025 at the UC Irvine ICS Summer Academy for a research-oriented project focusing on deep learning architectures for brain tumor detection. The solution utilized a custom-tuned CNN with residual connections for high-resolution MRI data and gradient-boosted decision trees for metabolic markers, achieving a robust F1-score.",
                media: [
                    { type: 'image', url: imgAIML },
                    { type: 'video', url: 'https://www.youtube.com/embed/dGgaHxOpxM4' }
                ]
            }
        },
        {
            id: 9,
            title: "Stellar Classification Capstone Award",
            issuer: "UC Irvine ICS Summer Academy",
            year: "7/18/2025",
            description: "Awarded for developing a robust predictive model to categorize stars into spectral classes using astrophysical data.",
            icon: "star",
            details: {
                text: "Honored on 7/18/2025 at the UC Irvine ICS Summer Academy for the Astrophysics Stellar Classification Capstone Project. The project involved parsing vast datasets to classify stars, generating Hertzsprung-Russell diagrams, and optimizing predictive models to present clear, data-driven conclusions on stellar parameters.",
                media: [
                    { type: 'image', url: imgDataAnalytics },
                    { type: 'video', url: 'https://www.youtube.com/embed/KZWtHlS1epw' }
                ]
            }
        },
        {
            id: 8,
            title: "Tutor Recognition",
            issuer: "Hour Power",
            year: "5/12/2025",
            description: "Recognized for dedicating time to tutor peers across academic subjects during the Hour Power program at Cerritos High School.",
            icon: "award",
            details: {
                text: "Recognized with Tutor Recognition (5/12/2025) for dedicating countless hours to tutoring peers during the Hour Power program at Cerritos High School. This experience allowed me to foster a collaborative learning environment, help fellow students succeed academically, and develop strong mentorship skills.",
                media: [
                    { type: 'image', url: imgHourPower }
                ]
            }
        },
        {
            id: 7,
            title: "Certificate in Artificial Intelligence and Machine Learning",
            issuer: "NVIDIA",
            year: "6/30/2024",
            description: "Earned NVIDIA's Certificate in Artificial Intelligence and Machine Learning utilizing the NVIDIA GPU software stack.",
            icon: "star",
            certificate: {
                url: "https://images.credential.net/embed/ybcaihvu_1743533401973_77d057037d63cc318fb58f705f55d51d6f405af356f6b35442087da89c5bdfe9.png",
                caption: "Certificate in Artificial Intelligence and Machine Learning - NVIDIA"
            },
            details: {
                text: "Awarded the Certificate in Artificial Intelligence and Machine Learning by NVIDIA (6/30/2024). Explored GPU-accelerated computing and neural network architectures, utilizing NVIDIA's specialized libraries to optimize computer vision, sentiment analysis, and reinforcement learning models.",
                media: [
                    { type: 'video', url: 'https://www.youtube.com/embed/j-lUg7wPf-w' },
                    { type: 'image', url: imgNvidiaCert }
                ]
            }
        }
    ],
    pdfResumeData: {
        theme: {
            accentColor: "#38bdf8",
            primaryTextColor: "#0f172a",
            secondaryTextColor: "#475569",
            lightTextColor: "#64748b",
            backgroundColor: "#ffffff",
            itemBorderColor: "#e2e8f0"
        },
        layout: {
            columnRatio: "1.6fr 1fr", // "main-col side-col"
            fontSize: "9pt",
            headerFontSize: "22pt",
            sectionTitleFontSize: "10.5pt",
            margins: "10mm",
            paperSize: "letter"
        },
        content: {
            showSummary: true,
            showExperience: true,
            showEducation: true,
            selectedEducationIds: [3, 6, 1, 2, 5, 4],
            showSkills: true,
            showAwards: true,
            selectedAwardIds: [14, 12, 13, 6, 4, 5, 11, 10, 9, 8, 7],
            awardLimit: 11,
            showProjects: true,
            selectedProjectIds: [2, 13, 3],
            projectLimit: 3,
            experienceLimit: 3,
            // Manual page break controls (set to true to start section on a new page)
            pageBreakBefore: {
                experience: false,
                education: false,
                projects: false,
                skills: false,
                awards: false
            },
            showHighlights: true,
            summaryHighlights: [
                "LA Metro Paid Graphic Design Intern (7/31/2026): Certification of Completion of Internship.",
                "UCLA BruinMUN 34 (11/8/2026) & Edison MUN (10/11/2026): Outstanding Delegate Awards.",
                "UCI ICS Summer Academy (7/2025): Glioma Detection & Stellar Classification Capstone Awards.",
                "CyberPatriot XVIII Gold / Semifinalist (1/17/2026) & CyberPatriot XVII Gold (1/18/2026).",
                "NVIDIA Certificate in Artificial Intelligence and Machine Learning (6/30/2024).",
                "PULSE Astrophysics Regional Director & Be Strong Student State Representative (9/22/2025)."
            ],
            strengths: [
                "Analytical",
                "Innovative",
                "Problem Solver",
                "Detail-Oriented",
                "Collaborative",
                "Adaptable",
                "Systems Thinker",
                "Resourceful",
                "Fast Learner",
                "Creative",
                "Methodical",
                "Self-Motivated"
            ]
        }
    },
    secondResumeData: {
        name: "Krish Sathyan",
        subtitle: "Software Engineering, Machine Learning Research & Computational Physics",
        researchAndWorkExperience: [
            {
                role: "Graphic Design Intern (Paid Internship — Certification of Completion)",
                organization: "Los Angeles Metro (LA County Metropolitan Transportation Authority)",
                period: "Completed 7/31/2026",
                bullets: [
                    "Produced high-impact digital assets, data visualizations, and promotional infographics for collaborative agency initiatives.",
                    "Translated complex public transit data into accessible visual communications adhering strictly to LA Metro brand guidelines."
                ]
            },
            {
                role: "Student Researcher — Machine Learning & Astrophysics Capstones",
                organization: "UC Irvine (UCI) ICS Summer Academy",
                period: "7/2025",
                bullets: [
                    "Glioma Detection Research (7/25/2025): Engineered a dual-stream neural network (residual CNN + gradient-boosted trees) combining 3D MRI scans and clinical records.",
                    "Stellar Classification Research (7/18/2025): Built predictive models in Python and R using stellar spectral parameters and Hertzsprung-Russell diagrams."
                ]
            },
            {
                role: "Freelance Game Developer & Physics Simulation Engineer",
                organization: "Independent / Client Commissions",
                period: "2023 – Present",
                bullets: [
                    "Engineered custom real-time physics solvers, vector-thrust aerodynamics (SU-57 simulation), and surface-normal kinematics in Luau.",
                    "Built procedural animation frameworks and dynamic kinematic solvers that adjust character and vehicle rigs to velocity vectors and surface angles."
                ]
            },
            {
                role: "AI Development Consultant",
                organization: "Freelance",
                period: "2024",
                bullets: [
                    "Architected an autonomous decision-making agent in Java utilizing A* pathfinding, heuristic pattern recognition, and predictive movement modeling.",
                    "Designed a modular, decoupled software architecture enabling automated testing, strategy tuning, and real-time counter-strategy adaptation."
                ]
            },
            {
                role: "Independent Systems, Aerospace & Robotics Research",
                organization: "Personal Engineering Portfolio",
                period: "2022 – 2025",
                bullets: [
                    "Congressional App Challenge (C++): Engineered a real-time N-body gravitational Solar System simulation modeling celestial mechanics.",
                    "Cybersecurity & Robotics: Deployed a hardened Raspberry Pi WireGuard VPN gateway in Linux and built a voice-activated robot in Python with the Anki Cozmo SDK."
                ]
            }
        ],
        academicExperience: [
            {
                institution: "Cerritos High School",
                program: "High School Diploma Track (Computer Science, Advanced Mathematics & Physics)",
                period: "2024 – 2026 (Enrolled)",
                details: "Engineered a C++ N-Body Celestial Mechanics Solar System simulation for the Congressional App Challenge."
            },
            {
                institution: "UC Irvine ICS Summer Academy",
                program: "Intensive Academic Programs in Machine Learning & Data Science",
                period: "July 2025",
                details: "Completed university-level training in neural networks, statistical inference, data wrangling, and predictive modeling in Python and R."
            },
            {
                institution: "NVIDIA / iD Tech (Hosted at UC Irvine)",
                program: "Certificate Program in Artificial Intelligence and Machine Learning",
                period: "6/30/2024",
                details: "Trained computer vision, sentiment analysis, and reinforcement learning models using the NVIDIA GPU software stack and Google Colab."
            },
            {
                institution: "Harvard University (CS50x — Self-Study)",
                program: "CS50: Introduction to Computer Science",
                period: "2023",
                details: "Mastered C, Python, low-level memory allocation, pointers, data structures, and algorithmic complexity."
            }
        ],
        honorsAndAwards: [
            {
                title: "Outstanding — UCLA's BruinMUN 34 Advanced Conference (Model UN)",
                issuer: "UCLA's BruinMUN 34 Advanced Conference (Model UN)",
                year: "11/8/2026"
            },
            {
                title: "Outstanding — Edison High School Advanced Conference (Model UN)",
                issuer: "Edison High School Advanced Conference (Model UN)",
                year: "10/11/2026"
            },
            {
                title: "Certification of Completion of Internship",
                issuer: "Los Angeles Metro",
                year: "7/31/2026"
            },
            {
                title: "Commendation — Huntington Beach High School Advanced Conference (Model UN)",
                issuer: "Huntington Beach High School Advanced Conference (Model UN)",
                year: "4/19/2026"
            },
            {
                title: "Gold — CyberPatriot XVII",
                issuer: "CyberPatriot XVII (Air & Space Forces Association), Cypress College P.A.C.E. team",
                year: "1/18/2026"
            },
            {
                title: "Gold / Semifinalist — CyberPatriot XVIII",
                issuer: "CyberPatriot XVIII (Air & Space Forces Association), Cypress College P.A.C.E. team",
                year: "1/17/2026"
            },
            {
                title: "Student State Representative",
                issuer: "Be Strong",
                year: "9/22/2025"
            },
            {
                title: "Glioma Detection Capstone Award",
                issuer: "UC Irvine ICS Summer Academy",
                year: "7/25/2025"
            },
            {
                title: "Stellar Classification Capstone Award",
                issuer: "UC Irvine ICS Summer Academy",
                year: "7/18/2025"
            },
            {
                title: "Tutor Recognition",
                issuer: "Hour Power",
                year: "5/12/2025"
            },
            {
                title: "Certificate in Artificial Intelligence and Machine Learning",
                issuer: "NVIDIA",
                year: "6/30/2024"
            }
        ],
        skillsAndCertifications: {
            certifications: [
                "Certification of Completion of Internship — Los Angeles Metro (7/31/2026)",
                "Certification in Machine Learning — UC Irvine ICS Summer Academy (7/25/2025)",
                "Certification in Data Science — UC Irvine ICS Summer Academy (7/18/2025)",
                "Certificate in Artificial Intelligence and Machine Learning — NVIDIA (6/30/2024)",
                "CS50: Introduction to Computer Science — Harvard University (2023)"
            ],
            computerCompetencies: [
                {
                    category: "Programming Languages",
                    items: "Python (NumPy, Pandas, TensorFlow, PyTorch), C++, C, R, Java, Luau, JavaScript (ES6+), TypeScript, HTML5/CSS3, GLSL"
                },
                {
                    category: "Systems, Hardware & Frameworks",
                    items: "React, Node.js, Next.js, Three.js, OpenGL, CUDA (GPU Computing), Linux Administration, Raspberry Pi, WireGuard VPN, iptables, Anki Cozmo Robotics SDK, Git"
                },
                {
                    category: "Design & Media Competencies",
                    items: "Adobe Creative Suite, UI/UX Prototyping, Blender (3D Modeling & Animation), Data Visualization & Infographics"
                }
            ]
        },
        membershipsAndExtracurriculars: [
            {
                organization: "Cerritos High School Clubs",
                officeOrRole: "President, Creator Club; Vice President, Chikara; Director of Publicity, Japanese National Honor Society (JNHS)"
            },
            {
                organization: "PULSE Astrophysics Organization",
                officeOrRole: "Appointed Regional Director",
                dates: "2026 – Present",
                description: "Lead the organization's regional presence in astrophysics and STEM, bridging physics, astronomy, and computational science with youth outreach."
            },
            {
                organization: "Be Strong National Student Movement",
                officeOrRole: "Appointed Student State Representative",
                dates: "2025 – Present",
                description: "Serve as an official state representative (appointed 9/22/2025) leading peer outreach, mental health advocacy, inclusion initiatives, and anti-bullying programs."
            },
            {
                organization: "CyberPatriot (Air & Space Forces Association) — Cypress College P.A.C.E. Team",
                officeOrRole: "Gold / Semifinalist (XVIII, 1/17/2026) & Gold Tier Competitor (XVII, 1/18/2026)",
                dates: "2024 – 2026",
                description: "Secured Windows and Linux virtual networks, hardened OS configurations, audited user policies, and configured firewalls against simulated threats."
            },
            {
                organization: "Model United Nations (MUN)",
                officeOrRole: "Advanced Conference Delegate (UCLA BruinMUN 34 Outstanding, Edison Outstanding, HB Commendation)",
                dates: "2024 – 2026",
                description: "Earned Outstanding Delegate at UCLA BruinMUN 34 (11/8/2026) and Edison HS (10/11/2026), and Commendation at Huntington Beach HS (4/19/2026)."
            },
            {
                organization: "Independent Aerospace & Game Physics Engineering",
                officeOrRole: "Lead Creator & Simulation Developer",
                dates: "2022 – Present",
                description: "Designed equation-driven SU-57 fifth-generation fighter aerodynamics simulations, Python/OpenGL voxel game engines, and custom kinematic solvers."
            }
        ],
        volunteerism: [
            {
                role: "Hour Power Peer Tutor",
                organization: "Cerritos High School — Hour Power Program",
                dates: "2024 – 2025",
                description: "Volunteered after-school hours tutoring peers across STEM and academic subjects, fostering a collaborative learning environment and earning the Hour Power Tutor Recognition Award (5/12/2025)."
            },
            {
                role: "Science Experiment & STEM Outreach Volunteer",
                organization: "Cerritos Elementary School",
                dates: "2025",
                description: "Led interactive physics and magnetism experiments for elementary school students, translating scientific principles into engaging hands-on lessons."
            },
            {
                role: "Student Resilience & Community Inclusion Advocate",
                organization: "Be Strong",
                dates: "2025 – Present",
                description: "Organized peer-support initiatives and student wellness awareness campaigns within the school community."
            }
        ],
        hobbiesAndInterests: [
            {
                name: "Culinary Arts & Traditional Beverages",
                detail: "Preparing slow-cooked brisket, seared salmon, and artisanal dishes; brewing authentic Indian chai, Krishna coffee, and South Indian filter coffee."
            },
            {
                name: "Astrophysics & Space Exploration",
                detail: "Stargazing, studying orbital mechanics, and modeling N-body gravitational systems in C++."
            },
            {
                name: "3D Art & Procedural Animation",
                detail: "Creating interactive 3D environments and shaders using Blender, Three.js, and OpenGL."
            },
            {
                name: "Aerodynamics & Game Physics",
                detail: "Reverse-engineering flight dynamics, polynomial drag curves, and real-time kinematic solvers."
            }
        ]
    }
};
