export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  client: string;
  executedThrough?: string;
  image: string;
  secondaryImage?: string;
  description: string;
  scope: string;
  verifiedHighlights: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
  isPortrait?: boolean;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "solar-rooftop-naac",
    title: "220 KW Solar Rooftop Power Plant",
    category: "Solar & Clean Energy",
    client: "National Assessment and Accreditation Council (NAAC), Bengaluru",
    executedThrough: "ITI Limited (MSP-KTK / Regional Office)",
    image: "/clients/photos/naac-solar-rooftop.jpg",
    secondaryImage: "/clients/photos/naac-solar-leadership.jpg",
    description:
      "Supplying, installing, testing, commissioning, and operations & maintenance of a 220 kWp grid-tied Rooftop Solar Power Plant at NAAC Bengaluru. The project adhered strictly to safety protocols and was completed ahead of the scheduled timeline.",
    scope:
      "Turnkey solar module mounting structure engineering, high-efficiency PV arrays, inverter synchronization, net metering grid tie-in, and ongoing O&M.",
    verifiedHighlights:
      "Official Project Appreciation Certificate awarded by NAAC and ITI Limited for exceptional project execution and dedication.",
  },
  {
    id: "modular-datacenter",
    title: "Modular Data Centre (MDC) Implementation",
    category: "Data Centre Solutions",
    client: "Institutional & Enterprise Computing Facility",
    image: "/clients/photos/uas-raichur-server-farm.jpg",
    secondaryImage: "/clients/photos/uas-raichur-datacenter-inauguration.jpg",
    description:
      "Turnkey establishment and commissioning of an institutional Modular Data Centre. Encompasses hot/cold aisle containment, precision climate control, server racks with intelligent PDUs, and environmental monitoring.",
    scope:
      "Modular containment assembly, server rack integration, redundant power distribution, fiber cable troughing, and operational handover.",
    verifiedHighlights:
      "Successfully inaugurated and handed over with complete operational documentation and ongoing maintenance support.",
  },
  {
    id: "campus-fiber-uas",
    title: "Campus Optical Fiber, Switching & Wi-Fi Network",
    category: "Networking & Infrastructure",
    client: "University of Agricultural Sciences (UAS), Raichur Campus",
    executedThrough: "KEONICS (Karnataka State Electronics Development Corporation Ltd.)",
    image: "/clients/photos/uas-raichur-noc-monitoring.jpg",
    secondaryImage: "/clients/photos/uas-raichur-datacenter-inauguration.jpg",
    description:
      "Supply, installation, and multi-year maintenance contract for campus-wide optical fiber networking, managed switching matrices, high-density Wi-Fi solutions, and integrated CCTV surveillance connecting 14 academic and administrative buildings.",
    scope:
      "Inter-building optical fiber backbone distribution, internal Cat6 structured cabling, enterprise wireless APs, and centralized CCTV security monitoring.",
    verifiedHighlights:
      "Awarded official Certificate of Appreciation by KEONICS and UAS Raichur Registrar for satisfactory multi-year performance.",
  },
  {
    id: "tumkur-university-auditorium",
    title: "Auditorium Acoustic Paneling, AV & False Ceiling",
    category: "Auditorium Solutions",
    client: "Tumkur University",
    image: "/clients/photos/tumkur-auditorium.jpg",
    secondaryImage: "/clients/photos/tumkur-inauguration.jpg",
    description:
      "Complete establishment of university auditorium facility encompassing specialized acoustic wall paneling, false ceilings, pro audio sound systems, and video conference infrastructure.",
    scope:
      "Acoustic modeling, civil false ceiling installation, stage sound reinforcement, and digital video integration.",
    verifiedHighlights:
      "Inaugurated and operational for university convocations, national seminars, and multi-party conferences.",
  },
  {
    id: "structured-cabling-dressing",
    title: "High-Density Structured Cabling & Rack Dressing",
    category: "Core Infrastructure",
    client: "Enterprise IT & Institutional Data Centers",
    image: "/projects/project-structured-cabling.png",
    secondaryImage: "/projects/project-cable-patching.png",
    description:
      "Standards-compliant structured cabling execution featuring neat horizontal/vertical cable organizers, certified port labeling, and high-density patch cord termination ensuring signal integrity and thermal efficiency.",
    scope:
      "Cat6/Cat6A termination, rack optimization, Velcro cable dressing, and Fluke link performance certification.",
    verifiedHighlights:
      "Showcased in company portfolio as the benchmark for professional rack dressing versus disorganized installations.",
  },
  {
    id: "command-room-video-wall",
    title: "Enterprise Command Room Video Wall & Surveillance Center",
    category: "Surveillance & Control Room",
    client: "High-Security Operations & Command Center",
    image: "/projects/project-command-room-video-wall.png",
    description:
      "Turnkey architectural design and installation of an enterprise Command & Control Room. Encompasses an ultra-narrow bezel multi-display video wall, dual multi-monitor operator stations, ergonomic console integration with New Link branding, and 24/7 security monitoring visualization.",
    scope:
      "Video wall mounting infrastructure, digital matrix controller, operator workstations, cable management, and integration with surveillance camera networks.",
    verifiedHighlights:
      "Custom branded New Link control console and operational command video wall deployment.",
  },
  {
    id: "campus-fiber-sjbit",
    title: "14-Building Campus Fiber Networking, Switching & Wi-Fi at SJBIT",
    category: "Campus Network & Switching",
    client: "SJB Institute of Technology (SJBIT) - Sri Adichunchanagiri Shikshana Trust",
    image: "/clients/photos/sjbit-campus-fiber-handover.jpg",
    description:
      "Turnkey supply, termination, and multi-building commissioning of campus-wide optical fiber networking, managed switching matrices, and high-density Wi-Fi solutions providing seamless connectivity across 14 academic and administrative buildings.",
    scope:
      "Inter-building optical fiber backbone, core/distribution switches, Cat6 structured cabling, enterprise Wi-Fi APs, and executive handover.",
    verifiedHighlights:
      "Executive felicitation and official handover ceremony with SJBIT trust leadership and New Link management.",
  },
];

export const INSTALLATION_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Professional Structured Cabling & Dressing",
    category: "Networking",
    image: "/projects/project-structured-cabling.png",
    caption: "Neat vertical and horizontal cable dressing adhering to international structured cabling standards.",
  },
  {
    id: "gal-2",
    title: "Managed Switch Patching & Port Labeling",
    category: "Networking",
    image: "/projects/project-cable-patching.png",
    caption: "Systematic port labeling, color-coded patch cords, and clean cable routing at server racks.",
  },
  {
    id: "gal-3",
    title: "Modular Data Centre Server Rack Inspection",
    category: "Data Centre",
    image: "/clients/photos/uas-raichur-server-farm.jpg",
    caption: "Technical inspection of modular server enclosures and power distribution units.",
  },
  {
    id: "gal-4",
    title: "Modular Data Centre Commissioning at UAS Raichur",
    category: "Data Centre",
    image: "/clients/photos/uas-raichur-datacenter-inauguration.jpg",
    caption: "Inauguration and client handover of turnkey modular data centre and Wi-Fi facility at UAS Raichur.",
  },
  {
    id: "gal-5",
    title: "Tumkur University Academic Computing Laboratory",
    category: "Campus Network",
    image: "/clients/photos/tumkur-computer-lab.jpg",
    caption: "High-density institutional computer laboratory deployment with structured Cat6 cabling and gigabit switching backbone.",
  },
  {
    id: "gal-6",
    title: "Tumkur University Auditorium & Facility",
    category: "Auditorium",
    image: "/clients/photos/tumkur-auditorium.jpg",
    caption: "Establishment of auditorium acoustics, wall paneling, and computer lab infrastructure.",
  },
  {
    id: "gal-7",
    title: "220 kWp Solar Rooftop Array at NAAC",
    category: "Clean Energy",
    image: "/clients/photos/naac-solar-rooftop.jpg",
    caption: "High-capacity rooftop solar photovoltaic installation executed through ITI Limited for NAAC.",
  },
  {
    id: "gal-8",
    title: "Enterprise Command Room Video Wall",
    category: "Surveillance",
    image: "/projects/project-command-room-video-wall.png",
    caption: "Centralized command room video wall with dual operator workstations and integrated security feeds.",
  },
  {
    id: "gal-9",
    title: "Armored Optical Fiber Infrastructure",
    category: "Campus Network",
    image: "/projects/project-optical-fiber-cable.png",
    caption: "Multi-core armored optical fiber cable infrastructure deployed for inter-building high-speed campus backbones.",
  },
  {
    id: "gal-10",
    title: "High-Density Color-Coded Patch Cabling & Trunk Dressing",
    category: "Networking",
    image: "/projects/project-color-patching-dressing.png",
    caption: "Professional bundle dressing, Velcro harness management, and machine-labeled color patch cables.",
  },
  {
    id: "gal-11",
    title: "14-Building Campus Fiber Handover at SJBIT",
    category: "Campus Network",
    image: "/projects/project-sjbit-campus-fiber.png",
    caption: "Official handover and felicitation ceremony for 14-building campus networking at SJB Institute of Technology.",
  },
  {
    id: "gal-12",
    title: "Turnkey EPC Infrastructure Site Supervision",
    category: "Turnkey EPC",
    image: "/projects/turnkey-epc-site-engineer.jpg",
    caption: "On-site civil and infrastructure engineering supervision for institutional and campus turnkey deployments.",
    isPortrait: true,
  },
  {
    id: "gal-13",
    title: "Civil & Infrastructure Blueprint Survey",
    category: "Turnkey EPC",
    image: "/projects/turnkey-epc-blueprint-survey.jpg",
    caption: "Precision laser-level site surveying, architectural blueprint planning, and structural readiness inspection.",
    isPortrait: true,
  },
  {
    id: "gal-14",
    title: "Cold-Aisle Containment Data Centre Corridor",
    category: "Data Centre",
    image: "/projects/datacenter-aisle-corridor.jpg",
    caption: "Symmetrical high-density server aisle with overhead cable trays and precision climate control.",
    isPortrait: true,
  },
  {
    id: "gal-15",
    title: "Modular Data Centre Enclosure Array",
    category: "Data Centre",
    image: "/projects/modular-datacenter-racks.jpg",
    caption: "Integrated 42U server rack enclosures with smart PDU power distribution and status lighting.",
    isPortrait: true,
  },
  {
    id: "gal-16",
    title: "High-Speed Optical Fiber Patch Matrix",
    category: "Networking",
    image: "/projects/fiber-patch-matrix.jpg",
    caption: "Enterprise core switch interconnects with high-throughput optical fiber patch cords.",
    isPortrait: true,
  },
  {
    id: "gal-17",
    title: "Enterprise Workstation & Analytics Deployment",
    category: "IT & Software",
    image: "/projects/enterprise-workstation-analytics.jpg",
    caption: "Modern executive workstation setup with real-time operational analytics and endpoint integration.",
    isPortrait: true,
  },
  {
    id: "gal-18",
    title: "Enterprise AI & Software Integration Hub",
    category: "Software & AI",
    image: "/projects/ai-software-integration.jpg",
    caption: "Intelligent automation workflows and multi-platform enterprise software integration.",
  },
  {
    id: "gal-19",
    title: "Human-Centric Technology & Consulting",
    category: "Consulting",
    image: "/projects/technology-connecting-values.jpg",
    caption: "Connecting engineering expertise with next-generation digital infrastructure under 'Connecting Values'.",
    isPortrait: true,
  },
  {
    id: "gal-20",
    title: "Digital Transformation & IT Consulting",
    category: "Consulting",
    image: "/projects/digital-consulting-analytics.jpg",
    caption: "Data-driven enterprise strategy, analytics, and digital growth consulting.",
    isPortrait: true,
  },
  {
    id: "gal-21",
    title: "High-Availability Modular Server Racks",
    category: "Data Centre",
    image: "/projects/server-rack-infrastructure.jpg",
    caption: "Enterprise server enclosure array with precision cooling and redundant power.",
  },
  {
    id: "gal-22",
    title: "Large-Scale Auditorium AV & Stage Lighting",
    category: "Auditorium AV",
    image: "/projects/auditorium-stage-lighting.jpg",
    caption: "Full-venue acoustic engineering, line-array sound, and concert-grade stage lighting.",
    isPortrait: true,
  },
  {
    id: "gal-23",
    title: "Smart Interior Fit-Out & Acoustic Design",
    category: "Interior & AV",
    image: "/projects/smart-interior-ceiling-design.jpg",
    caption: "Integrated false ceiling lighting, acoustic wall paneling, and executive display units.",
    isPortrait: true,
  },
  {
    id: "gal-24",
    title: "Architectural Engineering & Master Planning",
    category: "Turnkey EPC",
    image: "/projects/architectural-master-planning.jpg",
    caption: "End-to-end structural conceptualization and smart campus infrastructure planning.",
    isPortrait: true,
  },
  {
    id: "gal-25",
    title: "Corporate Convention Hall & LED Wall Production",
    category: "Event AV",
    image: "/projects/corporate-convention-led-wall.jpg",
    caption: "Turnkey truss lighting, widescreen LED backdrop, and conference audio for large corporate gatherings.",
    isPortrait: true,
  },
  {
    id: "gal-26",
    title: "AI & Intelligent Infrastructure Automation",
    category: "Software & AI",
    image: "/projects/ai-automation-robot.jpg",
    caption: "Next-generation AI-assisted monitoring, predictive maintenance, and automated system operations.",
    isPortrait: true,
  },
  {
    id: "gal-27",
    title: "Smart City & Campus Master Infrastructure",
    category: "Turnkey EPC",
    image: "/projects/smart-city-blueprint.jpg",
    caption: "Integrated smart building architecture, high-rise digital backbones, and urban campus planning.",
    isPortrait: true,
  },
  {
    id: "gal-28",
    title: "24/7 CCTV Command & Control Center",
    category: "Surveillance",
    image: "/services/cctv-command-center.jpg",
    caption: "Multi-display IP surveillance wall with real-time perimeter monitoring and central command consoles.",
  },
  {
    id: "gal-29",
    title: "Enterprise Compute & Hardware Architecture",
    category: "Hardware",
    image: "/projects/enterprise-hardware-processor.jpg",
    caption: "High-performance processor, server motherboard, and enterprise computing hardware integration.",
    isPortrait: true,
  },
  {
    id: "gal-30",
    title: "Interactive Smart Display & Collaboration Room",
    category: "Boardroom AV",
    image: "/projects/interactive-smart-whiteboard.jpg",
    caption: "Digital interactive whiteboard and collaborative presentation setup for modern teams.",
  },
  {
    id: "gal-31",
    title: "Smart Interactive Panel Boardroom Integration",
    category: "Boardroom AV",
    image: "/projects/smart-panel-boardroom.jpg",
    caption: "All-in-one 4K interactive touch display boardroom with acoustic ceiling and recessed lighting.",
  },
  {
    id: "gal-32",
    title: "U-Shape Executive Conference Suite",
    category: "Video Conferencing",
    image: "/projects/u-shape-conference-suite.jpg",
    caption: "Dual-display U-shape boardroom with tabletop touch controller and wireless microphones.",
  },
  {
    id: "gal-33",
    title: "Biometric Access Control & Data Centre Security",
    category: "Surveillance",
    image: "/projects/biometric-datacenter-security.jpg",
    caption: "Multi-factor biometric entry terminal and dome IP CCTV protecting critical server aisles.",
  },
  {
    id: "gal-34",
    title: "Triple-Display Executive War Room & Acoustics",
    category: "Boardroom AV",
    image: "/projects/triple-display-war-room.jpg",
    caption: "Three-screen executive decision room with wood acoustic paneling and conference audio.",
  },
  {
    id: "gal-35",
    title: "Luxury Wood-Paneled Video Conferencing Boardroom",
    category: "Video Conferencing",
    image: "/projects/luxury-boardroom-vc.jpg",
    caption: "Turnkey executive boardroom featuring central touch console, PTZ camera, and pro audio.",
  },
  {
    id: "gal-36",
    title: "Hybrid Collaboration & Interactive Whiteboard Suite",
    category: "Boardroom AV",
    image: "/projects/hybrid-meeting-whiteboard.jpg",
    caption: "Team collaboration room combining interactive digital whiteboarding with live remote video conferencing.",
  },
  {
    id: "gal-37",
    title: "Poly Dual-Display Executive Video Conferencing",
    category: "Video Conferencing",
    image: "/projects/poly-vc-boardroom.jpg",
    caption: "Dual-screen Poly video bar and tabletop touch controller in an acoustically treated boardroom.",
  },
  {
    id: "gal-38",
    title: "APC Precision UPS & Data Centre Power Array",
    category: "Data Centre",
    image: "/projects/apc-ups-datacenter-power.jpg",
    caption: "High-capacity uninterruptible power supply cabinets supporting mission-critical server loads.",
  },
  {
    id: "gal-39",
    title: "Enterprise Dual-Monitor Workstation Rollout",
    category: "Hardware",
    image: "/projects/enterprise-workstation-row.jpg",
    caption: "Large-scale corporate desktop and dual-display workstation provisioning with clean cable management.",
  },
  {
    id: "gal-40",
    title: "RFID Access Control & Server Room Security",
    category: "Surveillance",
    image: "/projects/rfid-datacenter-access.jpg",
    caption: "Smart card RFID and PIN access control securing high-availability data centre enclosures.",
  },
  {
    id: "gal-41",
    title: "Industrial Backup Power & Cooling Plant",
    category: "Data Centre",
    image: "/projects/datacenter-backup-generator.jpg",
    caption: "Heavy-duty standby power generation and HVAC ducting for zero-downtime institutional facilities.",
  },
  {
    id: "gal-42",
    title: "Enterprise UPS & Overhead Busbar Switchgear",
    category: "Data Centre",
    image: "/projects/mitsubishi-ups-switchgear.jpg",
    caption: "Industrial-grade modular UPS banks with overhead cable trays and power distribution switchgear.",
  },
  {
    id: "gal-43",
    title: "Automated Enterprise Tape & Archival Storage",
    category: "Data Centre",
    image: "/projects/automated-tape-storage-library.jpg",
    caption: "High-density automated robotic tape library for long-term institutional data backup and disaster recovery.",
  },
  {
    id: "gal-44",
    title: "Enterprise Mobile & Smart Systems Software",
    category: "IT & Software",
    image: "/projects/enterprise-super-app-ui.jpg",
    caption: "Unified mobile enterprise applications for smart campus operations, healthcare, and facility automation.",
    isPortrait: true,
  },
  {
    id: "gal-45",
    title: "Solar Hybrid Inverter & Battery Storage Bank",
    category: "Clean Energy",
    image: "/projects/solar-inverter-battery-bank.jpg",
    caption: "Wall-mounted hybrid solar inverter with rack-mounted lithium battery energy storage and AC/DC protection.",
    isPortrait: true,
  },
  {
    id: "gal-46",
    title: "360° Corporate Auditorium & Dual LED Stage",
    category: "Auditorium AV",
    image: "/projects/auditorium-360-led-stage.jpg",
    caption: "Wide-format dual conference screens, truss lighting, and center-stage audio for large institutional events.",
  },
  {
    id: "gal-47",
    title: "Enterprise Core Switching & Brocade Rack Matrix",
    category: "Networking",
    image: "/projects/brocade-core-switching-racks.jpg",
    caption: "Color-coded Cat6A and optical fiber trunk dressing across enterprise core and distribution switches.",
    isPortrait: true,
  },
  {
    id: "gal-48",
    title: "Institutional Rooftop Solar PV Plant",
    category: "Clean Energy",
    image: "/projects/rooftop-solar-pv-sunset.jpg",
    caption: "Large-scale grid-tied rooftop photovoltaic arrays engineered for high-yield institutional clean power.",
    isPortrait: true,
  },
  {
    id: "gal-49",
    title: "High-Density GPU & Compute Server Stack",
    category: "Hardware",
    image: "/projects/gpu-compute-server-stack.jpg",
    caption: "Multi-node high-performance compute and GPU server chassis engineered for AI and enterprise workloads.",
    isPortrait: true,
  },
  {
    id: "gal-50",
    title: "Precision Electrical Distribution & Switchgear Panel",
    category: "Power & Electrical",
    image: "/projects/electrical-distribution-panel.jpg",
    caption: "Neatly dressed industrial MCB/MCCB distribution board with structured phase wiring and safety labeling.",
  },
  {
    id: "gal-51",
    title: "Digital Connectivity & Enterprise Mobility",
    category: "IT & Software",
    image: "/projects/digital-connectivity-mobility.jpg",
    caption: "Connected enterprise platforms, cloud collaboration, and multi-channel digital engagement.",
    isPortrait: true,
  },
  {
    id: "gal-52",
    title: "High-Voltage Substation & Power Cable Termination",
    category: "Power & Electrical",
    image: "/projects/substation-hv-cable-termination.jpg",
    caption: "Heavy-duty armored HV/LV power cable terminations and outdoor substation switchgear.",
    isPortrait: true,
  },
  {
    id: "gal-53",
    title: "Structured Blue-Patch Data Centre Cold Aisle",
    category: "Data Centre",
    image: "/projects/datacenter-blue-patch-aisle.jpg",
    caption: "Symmetrical cold-aisle server containment with overhead fiber trays and uniform blue Cat6A patching.",
  },
  {
    id: "gal-54",
    title: "Android & Enterprise Mobility Solutions",
    category: "IT & Software",
    image: "/projects/android-enterprise-mobility.jpg",
    caption: "Custom mobile applications, device management, and enterprise Android ecosystems.",
    isPortrait: true,
  },
  {
    id: "gal-55",
    title: "Mission-Critical Server Aisle & Telemetry",
    category: "Data Centre",
    image: "/projects/server-aisle-telemetry.jpg",
    caption: "Real-time environmental monitoring, rack telemetry, and high-availability server corridors.",
    isPortrait: true,
  },
  {
    id: "gal-56",
    title: "Live Event Production & AV Stage Management",
    category: "Event AV",
    image: "/projects/event-production-checklist.jpg",
    caption: "On-site technical direction, acoustic checks, and live stage cue management.",
  },
  {
    id: "gal-57",
    title: "Industrial EPC Engineering & Infrastructure",
    category: "Turnkey EPC",
    image: "/projects/industrial-epc-engineer.jpg",
    caption: "End-to-end engineering, procurement, and commissioning for large-scale industrial facilities.",
  },
  {
    id: "gal-58",
    title: "MEP, HVAC & 3D BIM Infrastructure Planning",
    category: "Turnkey EPC",
    image: "/projects/mep-bim-engineering-team.jpg",
    caption: "Collaborative 3D BIM modeling for mechanical, electrical, plumbing, and network ducting.",
    isPortrait: true,
  },
  {
    id: "gal-59",
    title: "Grid-Tied Solar Photovoltaic Array",
    category: "Clean Energy",
    image: "/services/solar-pv-closeup.jpg",
    caption: "High-efficiency monocrystalline solar PV modules engineered for institutional clean power.",
    isPortrait: true,
  },
  {
    id: "gal-60",
    title: "Institutional Auditorium LED & Pro Audio",
    category: "Auditorium AV",
    image: "/services/auditorium-led-hall.jpg",
    caption: "Turnkey auditorium projection, widescreen LED display, and acoustic integration.",
    isPortrait: true,
  },
];

