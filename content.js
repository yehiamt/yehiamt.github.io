window.portfolio = {
  "name": "Yehia Mohamed Talaat",
  "positioning": "Mechatronics and automation engineering student building robots, embedded controls and production systems.",
  "location": "Cairo, Egypt",
  "email": "yehiamohamedt777@gmail.com",
  "linkedin": "https://www.linkedin.com/in/yehia-mohamed-talaat/",
  "education": "Dual degree in Mechatronics and Automation Engineering · Expected June 2027",
  "degrees": [
    "B.Sc. · Ain Shams University",
    "BEng (Hons) · University of East London"
  ],
  "skills": [
    [
      "Software & robotics",
      "C/C++, Python, Embedded C, ROS 2, Linux, Gazebo, RViz, computer vision"
    ],
    [
      "Control & automation",
      "MATLAB/Simulink, Stateflow, TIA Portal, WinCC, ESP32, Raspberry Pi"
    ],
    [
      "Design & manufacturing",
      "SolidWorks, Inventor, ANSYS, Fusion 360 CAM, CNC"
    ],
    [
      "Languages",
      "Arabic (native), English (fluent)"
    ]
  ],
  "racing": [
    "ASURT",
    "Rolling Chassis & Ergonomics · 2026",
    "Designing and manufacturing race car components, including CNC programming. Represented ASURT at the EVs Electrify Egypt Summit."
  ],
  "internships": [
    [
      "Aug–Sep 2026",
      "LEONI Egypt",
      "Production Intern · Badr City",
      "During the six-week Rising Stars program, I coordinated staffing with segment leaders and tracked hourly output on automotive wiring harness lines. I surveyed operators about complex connector instructions, then built and tested the Terminal Insertion Visual-Aid (T.I.V.) to show which connector position each wire belonged in. I presented the prototype to plant management and secured their approval for the project.",
      "Top Performer Intern"
    ],
    [
      "Sep 2025",
      "Methode Electronics Egypt",
      "Technical Intern",
      "Rotated between TPM and Engineering. Assisted with production-line sensor and actuator troubleshooting and observed SMT PCB assembly. On the shop floor, I learned how PLCs control equipment and how the team checks quality during production of Volkswagen overhead control panels and Mercedes-Benz and BMW busbar modules. A senior hardware engineer walked me through the design decisions and manufacturing constraints that shape a PCB before layout."
    ],
    [
      "Jul–Aug 2025",
      "Elsewedy Helal Energya",
      "Mechanical Maintenance Intern",
      "Performed preventive and corrective maintenance on pumps, motors, gear systems and hydraulics in steel fabrication."
    ]
  ],
  "projects": [
    {
      "id": "vending",
      "title": "Sardina Mobile Vending Robot",
      "period": "Spring 2026",
      "summary": "A mobile vending machine recognizes orders, navigates around obstacles and dispenses the selected item.",
      "role": "Mechanical design, ROS 2 architecture, machine vision and low-level embedded programming.",
      "challenge": "Coordinate a Mecanum drivetrain, order recognition and a physical dispenser.",
      "result": "Integrated navigation and order fulfillment on a working robot.",
      "tools": "ROS 2 · Raspberry Pi 5 · RTOS · Computer vision",
      "media": {
        "CAD": [
          "exploded.jpg",
          "vending339.jpg",
          "vending343.jpg",
          "vending241.jpg"
        ],
        "Photos": [
          "team.jpg",
          "display.jpg"
        ],
        "Documentation": [
          "engineering-report.pdf"
        ],
        "Video": [
          "avoidance.mp4"
        ]
      }
    },
    {
      "id": "cartesian",
      "title": "Three-Axis Cartesian Robot Line",
      "period": "Fall 2025",
      "summary": "A Cartesian robot picks, transfers and sorts parts on an automated production line.",
      "role": "Mechanical design, PID motion control and system integration.",
      "challenge": "Synchronize pneumatic feeding, a vacuum gripper and sensor-based sorting.",
      "result": "Built a physical production line with a real-time monitoring dashboard.",
      "tools": "PID · Pneumatics · Vacuum handling",
      "media": {
        "Photos": [
          "post-1.jpg",
          "post-2.jpg",
          "post-3.jpg",
          "post-4.jpg",
          "cartesian150.jpg",
          "cartesian151.jpg",
          "post-11.jpg"
        ],
        "Video": [
          "demo.mp4"
        ],
        "CAD": [
          "cartesian121.jpg"
        ]
      },
      "source": "https://lnkd.in/p/eyDUESkR",
      "photoGrid": true,
      "photoCaptions": {
        "post-11.jpg": "Blowing off steam during integration hell 😂"
      }
    },
    {
      "id": "competition",
      "title": "Autonomous Robot Competition",
      "period": "Design of Autonomous Systems · Fall 2026",
      "summary": "A ground robot modeled in CAD and brought into a ROS 2 simulation.",
      "role": "Ground robot design and systems integration.",
      "challenge": "Carry the mechanical assembly into a simulation model and evaluate lane perception.",
      "result": "Our team recorded one of the five fastest times in the competition.",
      "tools": "SolidWorks · ROS 2 · URDF · Gazebo",
      "media": {
        "Video": [
          "dashboard-and-run.mp4",
          "run.mp4"
        ],
        "CAD": [
          "model.jpg",
          "gazebo_rendered.png"
        ],
        "Photos": [
          "team.jpg"
        ]
      },
      "videoLabels": [
        "Dashboard + upright track view",
        "Competition run"
      ]
    },
    {
      "id": "pendulum",
      "title": "Rotary Inverted Pendulum",
      "period": "Fall 2026",
      "summary": "A rotary arm swings a pendulum upright and balances it under real-time feedback.",
      "role": "Modeled the dynamics, implemented hybrid control and tested the physical system.",
      "challenge": "Switch from energy-based swing-up to upright stabilization on an embedded controller.",
      "result": "Compared PID, pole placement and LQR under disturbances on hardware.",
      "tools": "MATLAB/Simulink · Stateflow · ESP32",
      "media": {
        "Video": [
          "trial.mp4",
          "telemetry.mp4"
        ],
        "Photos": [
          "test.jpg"
        ]
      },
      "videoLabels": [
        "Full hardware demo · 2:14",
        "Telemetry recording · 0:47"
      ]
    },
    {
      "id": "feeder",
      "title": "Vibratory Bowl Feeder Design",
      "period": "Industrial Mechanisms and Robotics · Spring 2026",
      "summary": "Four vibratory bowls orient brackets, wheels, axles and endcaps for downstream assembly.",
      "role": "Designed part-specific orientation tracks and evaluated vibratory conveying conditions.",
      "challenge": "Each geometry needs a different way to reject misaligned parts and present the correct orientation.",
      "result": "Modeled all four feeders and simulated their integration into an optional caster-wheel assembly line.",
      "tools": "SolidWorks · Motion Analysis · Mechanical design",
      "media": {
        "Video": [
          "bracket.mp4",
          "wheel.mp4",
          "axle.mp4",
          "endcap.mp4",
          "assembly.mp4"
        ],
        "Documentation": [
          "engineering-report.pdf"
        ]
      },
      "videoLabels": [
        "Bracket feeder",
        "Wheel feeder",
        "Axle / pin feeder",
        "Endcap feeder",
        "Bonus assembly"
      ]
    },
    {
      "id": "arm",
      "title": "Six-Degree-of-Freedom Robotic Arm",
      "period": "Industrial Robotics · Ain Shams University",
      "summary": "A six-degree-of-freedom robotic arm developed during the Industrial Robotics course.",
      "role": "Course project in industrial robotics.",
      "challenge": "Integrating the mechanical arm with its control electronics.",
      "result": "Built a physical prototype, shown in the gallery.",
      "tools": "Robotic manipulators · Control electronics",
      "media": {
        "Photos": [
          "extra1.jpg",
          "extra2.jpg"
        ]
      }
    },
    {
      "id": "arcade",
      "title": "Automated Arcade Toy",
      "period": "Basics of Mechatronics",
      "summary": "A team-built arcade machine automatically lifts, launches and sorts game pieces.",
      "role": "Team project integrating mechanical design, electronics and software.",
      "challenge": "Synchronize three mechanisms with serial communication between an ESP32 and Arduino Mega.",
      "result": "Built a working arcade system with Bluetooth app control, a custom PCB, laser-cut MDF and 3D-printed parts.",
      "tools": "Inventor · SolidWorks · ESP32 · Arduino Mega · Proteus",
      "source": "https://www.linkedin.com/posts/yehia-mohamed-talaat_mechatronics-engineering-stem-ugcPost-7344468218687754241-h0sp/",
      "media": {
        "Photos": [
          "project-1.jpg",
          "project-2.jpg",
          "project-3.jpg",
          "project-4.jpg"
        ]
      }
    },
    {
      "id": "plc",
      "title": "Siemens S7-1500 Production Line",
      "period": "Spring 2026",
      "summary": "A simulated line adjusts conveyor speed to the queue at each station.",
      "role": "PLC programming and HMI development.",
      "challenge": "Coordinate stations and surface faults for the operator.",
      "result": "Implemented interlocks, queue-based speed control and WinCC alarms.",
      "tools": "TIA Portal · Factory I/O · WinCC",
      "media": {
        "Photos": [
          "plc57.jpg",
          "plc69.jpg",
          "plc118.jpg"
        ]
      }
    }
  ],
  "racingPost": "https://www.linkedin.com/posts/yehia-mohamed-talaat_asurt-formulastudent-engineering-share-7541260174913622016-CRM6/",
  "photoStories": [
    {
      "target": ".job:last-child",
      "title": "Inside the Energya internship",
      "photos": [
        [
          "energya--plant1.jpg",
          "Equipment disassembled on the maintenance bench."
        ],
        [
          "energya--plant2.jpg",
          "Exploded assembly drawing used to review bearings and oil seals."
        ],
        [
          "energya--plant4.jpg",
          "Steel fabrication machinery on the plant floor."
        ]
      ]
    },
    {
      "target": "#racing",
      "title": "EVs Electrify Egypt Summit",
      "photos": [
        [
          "racing--summit-1.jpg",
          "ASURT at the EVs Electrify Egypt Summit"
        ]
      ]
    },
    {
      "target": "#experience .job:nth-of-type(2)",
      "title": "Methode internship",
      "photos": [
        [
          "methode--internship-4.jpg",
          "On the shop floor for Volkswagen production."
        ],
        [
          "methode--internship-5.jpg",
          "Engineering workstation during the manufacturing rotation."
        ]
      ]
    },
    {
      "target": "#experience .job:nth-of-type(1)",
      "title": "LEONI internship",
      "photos": [
        [
          "leoni--internship-2.jpg",
          "Terminal Insertion Visual-Aid prototype at the wiring station."
        ],
        [
          "leoni--internship-3.jpg",
          "Presenting the prototype and its intended benefits to plant management."
        ],
        [
          "leoni--internship-1.jpg",
          "Receiving recognition at the Rising Stars program close."
        ]
      ]
    }
  ],
  "coverSlides": [
    [
      "cover/hard-hat.jpg",
      "Energya steel fabrication plant"
    ],
    [
      "vending/team.jpg",
      "Sardina mobile vending robot"
    ],
    [
      "cover/leoni-team.jpg",
      "LEONI Rising Stars"
    ],
    [
      "cover/presentation.jpg",
      "Presenting the Terminal Insertion Visual-Aid"
    ],
    [
      "cover/shop-floor.jpg",
      "On the production floor"
    ]
  ]
};