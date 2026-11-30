export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  series: string;
  fullName: string;
  family: "V Tech Series" | "Latex Q Series";
  category: ("V Tech Series" | "Latex Q Series" | "Industrial Applications" | "Heavy-Duty Mounts" | "Precision Equipment" | "Mobile Applications")[];
  image: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  mainApplication: string;
  features: string[];
  specifications: ProductSpecification[];
  applications: string[];
  customizationOptions: string[];
}

export const PRODUCTS: Product[] = [
  // ================= LATEX Q SERIES =================
  {
    id: "lx-wedge-mounts",
    series: "LX Wedge Mounts",
    fullName: "Latex \"Q\" Wedge Mounts Series VW",
    family: "Latex Q Series",
    category: ["Latex Q Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/lx-wedge-mounts.png",
    tagline: "Precision Leveling & Industrial Machine Tool Vibration Isolation",
    shortDescription: "Latex \"Q\" Wedge Mounts, Series VW Designed for industrial machine tools that require precision levelling assembled with respective Latex \"Q\" insulation plates.",
    fullDescription: "Latex \"Q\" Wedge Mounts, Series VW are specially engineered for industrial machine tools and precision production equipment requiring accurate mechanical leveling combined with high-grade elastomeric vibration attenuation. Assembled with tailored Latex \"Q\" insulation plates, these mounts eliminate structural resonance, ensure tool accuracy, and maintain workpiece tolerances under dynamic industrial duty cycles.",
    mainApplication: "Precision Machine Tools & CNC Centers",
    features: [
      "Precision height adjustment mechanism for accurate leveling",
      "Assembled with specialized Latex \"Q\" damping insulation plates",
      "Superior damping against high-frequency tool vibrations",
      "Robust cast iron construction with slip-resistant base",
      "Prevents anchor drilling and reduces factory floor damage"
    ],
    specifications: [
      { label: "Series Code", value: "VW Series" },
      { label: "Product Family", value: "Latex \"Q\" Mountings" },
      { label: "Mounting Type", value: "Floor-standing precision wedge leveling" },
      { label: "Insulation Media", value: "Latex \"Q\" High-Damping Elastomer Plates" },
      { label: "Leveling Range", value: "Precision screw adjustable" },
      { label: "Material", value: "High-grade cast alloy housing & synthetic rubber composite" },
      { label: "Load Capacity", value: "Contact us for technical specifications" },
      { label: "Damping Characteristics", value: "High vibration attenuation for operational stability" }
    ],
    applications: [
      "CNC Lathes and Machining Centers",
      "Precision Surface & Cylindrical Grinding Machines",
      "Milling Machines & Boring Equipment",
      "Coordinate Measuring Machines (CMM)",
      "Industrial Printing & Converting Presses"
    ],
    customizationOptions: [
      "Custom insulation plate durometer and thickness",
      "Application-specific leveling thread pitches",
      "Oil and chemical resistant elastomer formulations",
      "Tailored foot dimensions for compact machine bases"
    ]
  },
  {
    id: "lx-hf-series",
    series: "LX HF Series",
    fullName: "Latex \"Q\" High Frequency Series Mountings",
    family: "Latex Q Series",
    category: ["Latex Q Series", "Mobile Applications", "Heavy-Duty Mounts"],
    image: "/images/products/lx-hf-series.png",
    tagline: "High Frequency Shock & Vibration Isolation for Mobile Applications",
    shortDescription: "Latex \"Q\" High Frequency series mountings can provide high degree of isolation against high frequency shocks and vibrations in mobile applications. It prevents inherent vibrations.",
    fullDescription: "Latex \"Q\" High Frequency (HF) series mountings deliver high-efficiency attenuation against high-frequency shocks and cyclic mechanical vibrations encountered in mobile and transport applications. By dampening dynamic forces right at the mounting points, the HF Series prevents inherent chassis vibrations from propagating to sensitive electronics, controls, and ancillary sub-assemblies.",
    mainApplication: "Mobile Equipment, Gensets & Transport Machinery",
    features: [
      "High degree of isolation against high frequency vibrations & shock pulses",
      "Engineered specifically for demanding mobile and vehicular duty",
      "Rugged flanged steel casing prevents excessive dynamic excursion",
      "Prevents inherent vibration resonance across operating RPM bands",
      "Compact structural footprint for constrained installations"
    ],
    specifications: [
      { label: "Series Code", value: "LX-HF Series" },
      { label: "Product Family", value: "Latex \"Q\" Mountings" },
      { label: "Mounting Type", value: "Two-hole flanged base with central threaded stud" },
      { label: "Material", value: "Engineered elastomer bonded to high-tensile steel flange" },
      { label: "Isolation Profile", value: "High Frequency Shock & Dynamic Vibration" },
      { label: "Load Capacity", value: "Contact us for technical specifications" },
      { label: "Operating Environment", value: "Mobile, transport, and harsh industrial environments" }
    ],
    applications: [
      "Mobile Power Generators & Welder Units",
      "Vehicle-Mounted Air Compressors",
      "Marine Engine Auxiliary Packages",
      "Military & Defence Transport Electronics",
      "Off-Highway Construction & Utility Vehicles"
    ],
    customizationOptions: [
      "Center stud diameter, thread pitch, and projection length",
      "High-damping synthetic or natural rubber compounds",
      "Zinc-plated or yellow-passivated steel hardware for corrosion resistance",
      "Dynamic stiffness tuning for mobile resonance avoidance"
    ]
  },
  {
    id: "lx-cf-mounts",
    series: "LX CF Mounts",
    fullName: "Latex \"Q\" Cushy Foot Mounts",
    family: "Latex Q Series",
    category: ["Latex Q Series", "Heavy-Duty Mounts", "Industrial Applications"],
    image: "/images/products/lx-cf-mounts.png",
    tagline: "Multi-Axis Vibration & Shock Insulation for Heavy Machinery",
    shortDescription: "Latex \"Q\" Cushy Foot Mounts give insulation against transverse, vertical and longitudinal stiffness, vibration & reduces transmission of vibrations, & shock from a wide range of machineries.",
    fullDescription: "Latex \"Q\" Cushy Foot Mounts are heavy-duty vibration isolators designed to absorb multidirectional dynamic stresses. By balancing transverse, vertical, and longitudinal stiffness ratios, these mounts dramatically suppress mechanical vibration transmission and protect foundation structures against severe impact shock from heavy reciprocating and rotating machines.",
    mainApplication: "Heavy Industrial Rotating & Reciprocating Equipment",
    features: [
      "Controlled transverse, vertical, and longitudinal dynamic stiffness",
      "Substantial vibration transmission reduction for high-amplitude machinery",
      "Protective cast hood shields rubber elements from lubricating oils and debris",
      "Excellent shock attenuation during start-up, shut-down, and shock loading",
      "Long service life under continuous heavy-duty industrial duty"
    ],
    specifications: [
      { label: "Series Code", value: "LX-CF Series" },
      { label: "Product Family", value: "Latex \"Q\" Mountings" },
      { label: "Mounting Type", value: "Multi-bolt pedestal base with protected rubber core" },
      { label: "Material", value: "Heavy-duty cast protective housing with bonded elastomer" },
      { label: "Multi-Axis Control", value: "Transverse, vertical, and longitudinal stiffness control" },
      { label: "Load Capacity", value: "Contact us for technical specifications" },
      { label: "Environmental Protection", value: "Enclosed design guards against oil, coolant, and debris" }
    ],
    applications: [
      "Large Diesel Generating Sets",
      "Heavy Reciprocating Industrial Compressors",
      "Centrifugal and Positive Displacement Pumps",
      "Industrial Chillers and Cooling Towers",
      "Textile Processing & Heavy Printing Equipment"
    ],
    customizationOptions: [
      "Specific vertical and horizontal deflection tuning",
      "Heavy-duty cast iron or ductile iron protective cover",
      "Oil, fuel, and ozone resistant elastomer grades",
      "High-load custom mounting hole configurations"
    ]
  },
  {
    id: "lx-compac",
    series: "LX Compac",
    fullName: "Latex \"Q\" Compac Machinery Mounts",
    family: "Latex Q Series",
    category: ["Latex Q Series", "Heavy-Duty Mounts", "Industrial Applications"],
    image: "/images/products/lx-compac.png",
    tagline: "Combined Compression & Shear Loading for High Shock Resistance",
    shortDescription: "Latex \"Q\" Compac machinery mounts uses rubber in compression and shear. The strong base metal withstands high shock loads without deformation.",
    fullDescription: "Latex \"Q\" Compac Machinery Mounts utilize rubber engineered in combined compression and shear loading modes to achieve superior vibration dampening along with exceptional shock absorption capacity. Built with high-tensile stamped steel base structures, they withstand extreme transient shock loads without structural deformation, providing dependable isolation for heavy machinery.",
    mainApplication: "Marine Propulsion, Industrial Drives & Construction Machinery",
    features: [
      "Engineered rubber loading in combined compression and shear mode",
      "High shock load resistance without metal deformation or yield",
      "Integrated fail-safe mechanical restraint design",
      "Low natural frequency for broad spectrum vibration suppression",
      "Resistant to diesel fuel, lubricating oils, and common industrial fluids"
    ],
    specifications: [
      { label: "Series Code", value: "LX Compac" },
      { label: "Product Family", value: "Latex \"Q\" Mountings" },
      { label: "Mounting Type", value: "Flanged base with central captive mounting nut" },
      { label: "Material", value: "High-strength pressed steel casing with bonded resilient rubber" },
      { label: "Loading Mode", value: "Combined compression and shear" },
      { label: "Load Capacity", value: "Contact us for technical specifications" },
      { label: "Shock Tolerance", value: "High shock resistance without permanent deformation" }
    ],
    applications: [
      "Marine Inboard Diesel Engines & Gearboxes",
      "Heavy Vibratory Screens & Feeders",
      "Industrial Centrifuges and Extractors",
      "Earthmoving and Construction Machinery",
      "Stationary Generator Sets and Power Units"
    ],
    customizationOptions: [
      "Elastomer hardness tailored to machinery static and dynamic load",
      "Marine-grade corrosion protection coatings",
      "Metric or Imperial mounting studs and bolts",
      "Integrated overload snubbing washers"
    ]
  },
  {
    id: "lx-gl-series",
    series: "LX GL Series",
    fullName: "Latex \"Q\" Ground Level Series Mounts",
    family: "Latex Q Series",
    category: ["Latex Q Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/lx-gl-series.png",
    tagline: "Low-Profile Circular Isolation for High-Speed Rotating Machines",
    shortDescription: "Latex \"Q\" Ground Level Series is suitable for high speed rotating machines having small or no axial forces.",
    fullDescription: "Latex \"Q\" Ground Level (GL) Series mounts feature an attractive, low-profile circular dome geometry ideal for smooth-running high-speed rotating equipment. Designed specifically for machines with minimal or negligible axial thrust forces, the GL Series delivers stable footprint isolation, preventing vibration transfer into supporting floor slabs or structural steelwork.",
    mainApplication: "High-Speed Rotating Machinery & Electric Drives",
    features: [
      "Optimized for high-speed rotating machinery with minimal axial thrust",
      "Low-profile ground-level design ensures low machine center of gravity",
      "Seamless circular elastomeric damping body with protective top shell",
      "Effective acoustic damping to reduce high-frequency motor hum",
      "Simple installation without deep foundation work"
    ],
    specifications: [
      { label: "Series Code", value: "LX-GL Series" },
      { label: "Product Family", value: "Latex \"Q\" Mountings" },
      { label: "Mounting Type", value: "Circular base mount with top tapped center hole" },
      { label: "Material", value: "Specially formulated vulcanized elastomer with steel reinforcing dome" },
      { label: "Applicable Forces", value: "Optimized for radial & vertical forces with small/no axial forces" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "High-Speed Electric Motors & Alternators",
      "Direct-Drive Centrifugal Fans & Industrial Blowers",
      "Laboratory High-Speed Centrifuges",
      "Precision Balancing Machines",
      "Rotary Vacuum Pumps & Rotary Air Compressors"
    ],
    customizationOptions: [
      "Custom polymer formulations for chemical laboratory exposure",
      "Damping hardness options for specific rotating RPM ranges",
      "Stainless steel hardware options for cleanroom machinery",
      "Custom outer diameter profiles"
    ]
  },
  {
    id: "lx-u-shear",
    series: "LX U-Shear",
    fullName: "Latex \"Q\" U-Shear Mountings",
    family: "Latex Q Series",
    category: ["Latex Q Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/lx-u-shear.png",
    tagline: "High Shear Deflection for Superior Low-Frequency Isolation",
    shortDescription: "Latex \"Q\" U-Shear Mountings Utilize bonded rubber in shear to permit relatively high deflections. Provides excellent isolation of low frequencies.",
    fullDescription: "Latex \"Q\" U-Shear Mountings are engineered with bonded rubber in pure shear loading between two rigid U-shaped channel plates. This configuration allows substantial elastic deflection under moderate loads, creating a very low natural frequency system capable of isolating low-frequency mechanical disturbances that conventional compression mounts cannot mitigate.",
    mainApplication: "Low-Frequency Vibration & Sensitive Instrument Isolation",
    features: [
      "Pure shear rubber loading delivers high deflection under light-to-medium loads",
      "Outstanding attenuation of low-frequency vibration harmonics",
      "Rigid metallic U-channel construction ensures linear deflection path",
      "Compact structural depth for wall-mounting or base brackets",
      "High isolation efficiency across variable low-speed operational cycles"
    ],
    specifications: [
      { label: "Series Code", value: "LX-U-Shear" },
      { label: "Product Family", value: "Latex \"Q\" Mountings" },
      { label: "Mounting Type", value: "Opposed U-channel bolt flange bracket" },
      { label: "Material", value: "Elastomeric rubber bonded between precision formed steel U-plates" },
      { label: "Loading Mode", value: "Bonded rubber in shear" },
      { label: "Deflection Profile", value: "High elastic deflection for low-frequency vibration isolation" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Low-Speed Compressors and Vacuum Pumps",
      "HVAC Air Handling Units (AHU) & Suspended Fan Units",
      "Vibration-Sensitive Precision Optical Racks",
      "Acoustic Test Rigs and Calibration Instruments",
      "Electronic Control Enclosures on Vibration-Prone Machinery"
    ],
    customizationOptions: [
      "U-channel flange hole spacing and diameter",
      "Variable elastomer shear wall thickness for target deflection",
      "High-damping silicone or neoprene compound options",
      "Powder coated or galvanized steel channel finishes"
    ]
  },

  // ================= V TECH SERIES =================
  {
    id: "vt-sa-series",
    series: "VT-SA Series",
    fullName: "VT-SA Series Shock Absorber & Sandwich Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Heavy-Duty Mounts", "Industrial Applications"],
    image: "/images/products/vt-sa-series.png",
    tagline: "Heavy-Duty Multi-Layer Sandwich Isolation for Severe Dynamic Impacts",
    shortDescription: "Heavy-duty sandwich and shock absorber mounts engineered for demanding industrial foundations and high-load equipment isolation.",
    fullDescription: "The V Tech VT-SA Series comprises multi-tier sandwich vibration isolators designed for heavy equipment installations. Combining resilient rubber elastomer cores bonded securely to reinforced structural steel plates, VT-SA mounts absorb intense dynamic impact shocks while insulating plant foundations from ground-transmitted vibrations.",
    mainApplication: "Heavy Machinery Foundations & Shock Absorption",
    features: [
      "Heavy-duty multi-layer sandwich construction",
      "High load-bearing capacity with predictable compression deflection",
      "Exceptional shock dissipation during severe mechanical impact cycles",
      "Square / rectangular flat plate design for direct base plate mounting",
      "Oil, moisture, and chemical resistant industrial elastomer"
    ],
    specifications: [
      { label: "Series Code", value: "VT-SA Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Multi-hole flat base sandwich isolator" },
      { label: "Material", value: "High-grade structural steel with vulcanized synthetic rubber core" },
      { label: "Deflection Character", value: "Progressive shock cushioning and dynamic damping" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Power Press Foundations and Stamping Lines",
      "Heavy Forging Equipment and Drop Hammers",
      "Primary Industrial Crushers & Shredders",
      "Large Transformers and High-Voltage Switchgear",
      "Continuous Ball Mills and Grinding Drums"
    ],
    customizationOptions: [
      "Custom footprint dimensions (width x length)",
      "Multi-layer plate stacking for higher static deflection",
      "Specific load ratings per mount position",
      "High-temperature resistant polymer blends"
    ]
  },
  {
    id: "vt-gb-series",
    series: "VT-GB Series",
    fullName: "VT-GB Series Generator & Bell Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Industrial Applications", "Mobile Applications"],
    image: "/images/products/vt-gb-series.png",
    tagline: "Captive Bell-Type Flange Isolation for Power Generation Sets",
    shortDescription: "Flanged bell-type vibration isolators designed for stationary and mobile diesel generator sets, engines, and motor-pump assemblies.",
    fullDescription: "The VT-GB Series is V Tech's premier solution for generator sets and industrial engine mounting. Featuring an interlocking oval 2-bolt flanged base with an integrated top bell cover, the VT-GB Series prevents vertical lift-off while attenuating engine torsional vibrations across varying load profiles.",
    mainApplication: "Diesel Generator Sets, Engines & Power Packages",
    features: [
      "Fail-safe interlocking mechanical architecture",
      "Two-hole oval mounting base for easy chassis or skid alignment",
      "Integrated metallic protective hood preventing fluid contamination",
      "High lateral stability during engine start and stop transients",
      "Smooth acoustic and structural vibration attenuation"
    ],
    specifications: [
      { label: "Series Code", value: "VT-GB Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Two-bolt flanged base with central vertical stud" },
      { label: "Material", value: "Zinc-plated stamped steel casing with oil-resistant bonded elastomer" },
      { label: "Fail-Safe Safety", value: "Integrated mechanical interlocking device" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Stationary & Mobile Diesel Generator Sets",
      "Industrial Gas Engines and Power Skids",
      "Engine-Driven Fire Fighting Pump Sets",
      "Marine Auxiliary Gensets",
      "Air Compressor Packages and Hydraulic Power Packs"
    ],
    customizationOptions: [
      "Threaded stud size (M10, M12, M16, M20 or custom Imperial)",
      "Durometer selections tailored to engine cylinder configuration",
      "Special marine corrosion-resistant hardware",
      "Custom base plate hole centers"
    ]
  },
  {
    id: "vt-b-series",
    series: "VT-B Series",
    fullName: "VT-B Series Cylindrical Bobbin Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/vt-b-series.png",
    tagline: "Versatile Cylindrical Anti-Vibration Bobbins in Male/Female Configurations",
    shortDescription: "Multi-purpose cylindrical rubber bobbins available in various male/male, male/female, and female/female stud combinations.",
    fullDescription: "The VT-B Series comprises high-utility cylindrical bobbin mounts designed for compact machine isolation. Manufactured with precision-threaded steel studs vulcanized directly to high-elasticity rubber cores, VT-B bobbins deliver reliable shock cushioning and acoustic isolation across a comprehensive range of dimensions.",
    mainApplication: "Pumps, Motors, Control Panels & Small Machinery",
    features: [
      "Available in Male-Male, Male-Female, and Female-Female configurations",
      "Compact footprint suited for tight machinery enclosures",
      "Excellent compression and shear dampening versatility",
      "High tear and tensile strength bonded rubber",
      "Economical and straightforward to install and replace"
    ],
    specifications: [
      { label: "Series Code", value: "VT-B Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Configuration", value: "Cylindrical bobbin with vulcanized threaded studs" },
      { label: "Stud Options", value: "Male-Male, Male-Female, Female-Female" },
      { label: "Material", value: "Mild steel zinc-plated studs with natural / chloroprene rubber" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Electric Motors and Small Centrifugal Pumps",
      "Electronic Instrument Cabinets & Control Consoles",
      "Air Conditioning Condensers and Fan Units",
      "Medical Diagnostics and Laboratory Shakers",
      "Agricultural and Light Construction Machinery"
    ],
    customizationOptions: [
      "Custom diameter and height dimensions",
      "Stainless steel (SS 304 / SS 316) studs for corrosive atmospheres",
      "Silicone or EPDM elastomer for extreme thermal exposure",
      "Custom thread sizes and pitch"
    ]
  },
  {
    id: "vt-rh-series",
    series: "VT-RH Series",
    fullName: "VT-RH Series Rubber Hanger Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/vt-rh-series.png",
    tagline: "Acoustic & Vibration Suspension Isolators for Suspended Equipment",
    shortDescription: "Ceiling and frame suspended rubber hangers designed to isolate noise and vibration from hanging ductwork, piping, and suspended HVAC units.",
    fullDescription: "The VT-RH Series offers engineered vibration hanger mounts for suspended equipment. Built inside a robust formed steel bracket, the high-damping elastomeric element isolates tensile loads from threaded drop rods, stopping structural sound and motor hum from transmitting into building ceilings and structural trusses.",
    mainApplication: "Suspended HVAC, Piping Networks & Ceiling Machinery",
    features: [
      "Formed steel bracket with heavy-duty drop-rod clearance hole",
      "High deflection elastomeric grommet cushions tensile loads",
      "Pre-compressed element simplifies on-site rod threading and leveling",
      "Prevents flanking noise and structural rumble through building frames",
      "High load safety margin for suspended industrial infrastructure"
    ],
    specifications: [
      { label: "Series Code", value: "VT-RH Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Ceiling hanger bracket with central threaded rod clearance" },
      { label: "Material", value: "Formed structural steel housing with high-damping rubber bushing" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Suspended Fan Coil Units (FCU) & Air Handling Units",
      "Chilled Water & Steam Pipe Distribution Headers",
      "Industrial Exhaust Ducts and Acoustic Silencers",
      "Suspended Acoustic Ceilings and Studio Enclosures",
      "Overhead Conveyor Drive Suspensions"
    ],
    customizationOptions: [
      "Drop rod diameter options (M10, M12, M16, M20)",
      "Heavy-duty double-deflection rubber elements",
      "Epoxy coated steel frames for outdoor / washdown use",
      "Seismic restraint snubber integration"
    ]
  },
  {
    id: "vt-m-series",
    series: "VT-M Series",
    fullName: "VT-M Series Marine Engine Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Mobile Applications", "Heavy-Duty Mounts"],
    image: "/images/products/vt-m-series.png",
    tagline: "High-Thrust Marine Propulsion & Harsh Environment Vibration Mounts",
    shortDescription: "Heavy-duty captive marine propulsion mounts engineered to withstand propeller thrust and severe marine pitching and rolling.",
    fullDescription: "V Tech's VT-M Series marine engine mounts are purpose-built for commercial vessels, patrol craft, and pleasure boats. Engineered to accept forward and reverse propeller thrust without excessive displacement, the VT-M Series incorporates an integrated fail-safe mechanical limiter and marine-grade corrosion coatings.",
    mainApplication: "Marine Propulsion Engines, Marine Gearboxes & Deck Machinery",
    features: [
      "Engineered to accept continuous forward and reverse propeller thrust",
      "Integrated mechanical rebound control for rough sea conditions",
      "High-grade oil, diesel fuel, and salt-mist resistant elastomer",
      "Slotted base holes for straightforward shaft alignment",
      "Exceptional isolation of engine firing frequencies"
    ],
    specifications: [
      { label: "Series Code", value: "VT-M Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Slotted four-hole base flange with high-tensile leveling pin" },
      { label: "Material", value: "Cast ductile iron / forged steel with marine grade rubber vulcanization" },
      { label: "Thrust Capability", value: "Accommodates dynamic propeller thrust loads" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Marine Inboard Diesel Engines (Main Propulsion)",
      "Marine Reduction Gearboxes and Power Take-Offs (PTO)",
      "Onboard Auxiliary Marine Generating Plants",
      "Shipboard Hydraulic Steering and Winch Units",
      "Offshore Platform Workstation Pumps"
    ],
    customizationOptions: [
      "Marine grade zinc nickel or hot-dip galvanized coating",
      "Fine pitch height adjustment stud with spherical washer",
      "Low durometer options for lightweight high-speed vessels",
      "Specific thrust-to-weight ratio tuning"
    ]
  },
  {
    id: "vt-a-series",
    series: "VT-A Series",
    fullName: "VT-A Series Anti-Vibration Cushy Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Heavy-Duty Mounts", "Industrial Applications"],
    image: "/images/products/vt-a-series.png",
    tagline: "Rugged Pedestal Rail Mounts for Industrial Machine Bases",
    shortDescription: "Heavy-duty rail and foot mounts designed to absorb high dynamic vibration and shock from continuous industrial machinery.",
    fullDescription: "The VT-A Series encompasses versatile pedestal rail mounts designed for broad industrial plant applications. Featuring robust metal clamping plates and high-energy elastomeric damping sections, the VT-A Series protects sensitive plant surroundings from harsh machinery tremors.",
    mainApplication: "Industrial Machine Bases, Compressors & Heavy Pumps",
    features: [
      "Sturdy cast metal housing with bonded elastomer core",
      "Substantial dynamic deflection under heavy static machinery loads",
      "Superior dampening across low and mid-frequency operational zones",
      "Resistant to industrial oils, cutting fluids, and dirt",
      "Slotted mounting holes for rapid equipment positioning"
    ],
    specifications: [
      { label: "Series Code", value: "VT-A Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Heavy-duty pedestal base mount" },
      { label: "Material", value: "Cast iron / steel base with vulcanized synthetic rubber" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Rotary Screw & Piston Air Compressors",
      "Industrial Textile Looms and Spinners",
      "Reciprocating Hydraulic Pumps and Valves",
      "Heavy Concrete Mixer Units",
      "Woodworking Saws and Planers"
    ],
    customizationOptions: [
      "Flange hole spacing and thread sizing",
      "Natural rubber or high-damping neoprene",
      "Hardness durometer options for variable machinery RPM",
      "Heavy-duty protective hoods"
    ]
  },
  {
    id: "vt-pc-series",
    series: "VT-PC Series",
    fullName: "VT-PC Series Precision Compac Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/vt-pc-series.png",
    tagline: "Compact Precision Mounts for Delicate Electronic & Laboratory Machinery",
    shortDescription: "Low-profile precision compact mounts providing ultra-stable isolation for sensitive electronic, optical, and laboratory systems.",
    fullDescription: "The VT-PC Series is designed for applications where installation envelope is restricted and vibration sensitivity is critical. By balancing soft deflection with firm lateral stability, VT-PC mounts safeguard delicate laboratory, medical, and semiconductor instruments from ambient building vibrations.",
    mainApplication: "Precision Instruments, Electronics & Medical Devices",
    features: [
      "Ultra-compact form factor for restricted equipment bases",
      "Excellent isolation of low-amplitude ambient disturbances",
      "High lateral stability prevents instrument rocking or drift",
      "Low natural frequency for broad spectrum disturbance isolation",
      "Cleanroom compatible finishes available"
    ],
    specifications: [
      { label: "Series Code", value: "VT-PC Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Flanged precision base with tapped center stud" },
      { label: "Material", value: "High-grade alloy shell with high-purity elastomer" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Precision Optical Inspection Benches",
      "Medical Diagnostic & Imaging Equipment",
      "Semiconductor Fabrication Sub-Assemblies",
      "Analytical Balances and Micro-Spectrometers",
      "Industrial Robotics and Pick-and-Place Stations"
    ],
    customizationOptions: [
      "Ultra-soft silicone elastomer for minimal static loads",
      "Stainless steel hardware for medical and sanitary compliance",
      "Custom tapped mounting thread sizes",
      "Vacuum and cleanroom bake-out compliance"
    ]
  },
  {
    id: "vt-wm-series",
    series: "VT-WM Series",
    fullName: "VT-WM Series Wedge Machine Leveling Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/vt-wm-series.png",
    tagline: "Heavy Industrial Machine Leveling Mounts with Threaded Stud Adjusters",
    shortDescription: "Precision machine leveling mounts featuring circular damping bases and heavy threaded adjustment studs for accurate alignment.",
    fullDescription: "The VT-WM Series provides robust leveling and vibration damping for stationary plant equipment. With an engineered elastomeric bottom pad bonded to a heavy steel base and a high-tensile threaded leveling spindle, operators can accurately level heavy machinery in minutes while isolating foundation floor slabs.",
    mainApplication: "Machine Tool Leveling, Lathes, Presses & Production Machinery",
    features: [
      "Heavy-duty threaded spindle allows millimeter-accurate leveling",
      "Deep elastomeric base pad grips concrete floors without anchor bolts",
      "Swiveling ball-and-socket socket compensates for uneven floor slabs",
      "Dampens machine vibration and prevents equipment wandering",
      "High static load capability with minimal creep over time"
    ],
    specifications: [
      { label: "Series Code", value: "VT-WM Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Circular leveling base with vertical threaded spindle" },
      { label: "Material", value: "Zinc-plated steel / ductile iron with oil-resistant nitrile base pad" },
      { label: "Adjustment Spindle", value: "Metric coarse thread with leveling locknut" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "CNC Milling Machines and Lathes",
      "Plastic Injection Molding Machines",
      "Mechanical Press Brakes and Guillotine Shears",
      "Packaging Lines and Bottling Machinery",
      "Industrial Conveyor Support Legs"
    ],
    customizationOptions: [
      "Spindle length (100mm to 300mm) and thread size (M12 to M36)",
      "High-friction or oil-submerged base elastomer formulations",
      "Stainless steel grade for pharmaceutical or food packaging plants",
      "Articulating ball joint angle range"
    ]
  },
  {
    id: "vt-j-series",
    series: "VT-J Series",
    fullName: "VT-J Series Heavy Machinery Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Heavy-Duty Mounts", "Industrial Applications"],
    image: "/images/products/vt-j-series.png",
    tagline: "Rugged Heavy-Duty Isolators for Severe Dynamic Processing Plants",
    shortDescription: "Heavy-duty vibration mounts built for harsh crushing, screening, and heavy industrial machinery experiencing severe dynamic loads.",
    fullDescription: "The VT-J Series represents V Tech's most durable heavy industrial isolator line. Engineered with extra-thick elastomer sections and reinforced steel mounting plates, VT-J mounts absorb violent shocks, cyclic pounding, and high dynamic oscillations generated in heavy mineral processing and industrial recycling plants.",
    mainApplication: "Vibratory Screens, Feeders, Crushers & Heavy Equipment",
    features: [
      "High shock load and energy dissipation capacity",
      "Reinforced heavy-gauge metal structure prevents stress cracks",
      "High dynamic endurance under continuous 24/7 operating cycles",
      "Thick bonded rubber section resists tearing and fatigue",
      "Excellent environmental resistance against dust, moisture, and slurry"
    ],
    specifications: [
      { label: "Series Code", value: "VT-J Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Heavy-duty flanged bracket mount" },
      { label: "Material", value: "Structural steel plates with high-modulus vulcanized natural rubber" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Quarry Vibratory Screening Decks",
      "Vibrating Feeders and Grizzly Screens",
      "Industrial Scrap Metal Shredders",
      "Concrete Block Casting Machines",
      "Foundry Shake-Out Tables and Sand Mills"
    ],
    customizationOptions: [
      "Special durometer elastomers for high-amplitude screens",
      "Slotted or circular bolt hole patterns to match legacy OEM machinery",
      "Corrosion-inhibiting epoxy mastic coating",
      "Polyurethane hybrid pads for extreme abrasive wear"
    ]
  },
  {
    id: "vt-rb-series",
    series: "VT-RB Series",
    fullName: "VT-RB Series Rubber Buffers & Conical Bumpers",
    family: "V Tech Series",
    category: ["V Tech Series", "Industrial Applications", "Mobile Applications"],
    image: "/images/products/vt-rb-series.png",
    tagline: "Conical & Cylindrical End-of-Stroke Impact Rubber Buffers",
    shortDescription: "High-energy absorption rubber buffers and conical bumpers designed for end-stop protection, cranes, and machine limit cushions.",
    fullDescription: "The VT-RB Series features progressive-rate rubber buffers and conical bumpers engineered to arrest moving mechanical components smoothly. By offering progressive resistance under compression, VT-RB buffers dissipate kinetic energy gradually, minimizing peak decelerative forces and preventing catastrophic metal-on-metal collisions.",
    mainApplication: "Overhead Cranes, End-of-Stroke Limit Stops & Rail Bumpers",
    features: [
      "Progressive deformation curve softens end-of-travel kinetic impact",
      "Conical and parabolic geometries prevent abrupt deceleration spikes",
      "High mechanical resilience with rapid shape recovery",
      "Heavy steel mounting base with robust vulcanized bond",
      "Reduces structural noise during industrial equipment stops"
    ],
    specifications: [
      { label: "Series Code", value: "VT-RB Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Configuration", value: "Conical / Cylindrical / Parabolic bumper with threaded stud" },
      { label: "Material", value: "High-damping natural / synthetic elastomer with zinc-plated steel plate" },
      { label: "Impact Absorption", value: "Progressive kinetic energy absorption" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Overhead Bridge Cranes and Gantry Travel Stops",
      "Automated Warehouse Stacker Cranes & Shuttles",
      "Elevator and Hoist Pit Buffers",
      "Pneumatic and Hydraulic Cylinder End Stops",
      "Vehicle Suspension Jounce Bumpers and Tailgate Cushions"
    ],
    customizationOptions: [
      "Conical, flat-face cylindrical, or parabolic tip shapes",
      "Stud length, diameter, and internal female thread options",
      "Hardness from 45 Shore A (soft) to 75 Shore A (stiff)",
      "High-energy polyurethane formulations"
    ]
  },
  {
    id: "vt-hf-series",
    series: "VT-HF Series",
    fullName: "VT-HF Series High Frequency Isolator Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Mobile Applications", "Precision Equipment"],
    image: "/images/products/vt-hf-series.png",
    tagline: "Engineered High-Frequency Harmonic Isolation for Mobile Assemblies",
    shortDescription: "Specialized vibration mountings engineered to isolate high-frequency mechanical shocks and harmonics in dynamic machinery.",
    fullDescription: "The VT-HF Series delivers targeted attenuation against high-frequency structural noise and high-RPM vibratory harmonics. Designed with compact geometry and high-tensile metal sleeves, VT-HF mounts ensure smooth mechanical operation and protect sensitive electronics from high-frequency fatigue.",
    mainApplication: "Dynamic Mobile Machinery, High-RPM Motors & Pumps",
    features: [
      "Superior dampening against high-frequency vibration harmonics",
      "Rugged metal shell guards elastomer against accidental damage",
      "Maintains isolation properties across fluctuating ambient temperatures",
      "Compact envelope simplifies integration into OEM equipment",
      "Long service life under continuous dynamic cycling"
    ],
    specifications: [
      { label: "Series Code", value: "VT-HF Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Flanged circular isolator with central mounting bore" },
      { label: "Material", value: "High-resilience synthetic rubber bonded to precision steel shell" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "High-Speed Centrifugal Pumps & Compressors",
      "Aircraft Ground Support Auxiliary Power Units",
      "Mobile Testing Benches and Instrumentation Vans",
      "Electric Vehicle Powertrain Inverter Mountings",
      "High-Precision Micro-Milling Spindles"
    ],
    customizationOptions: [
      "Specific natural frequency matching for equipment RPM",
      "Custom inner sleeve bore diameter",
      "Silicone elastomer for high temperature aircraft / automotive zones",
      "Corrosion-resistant plating options"
    ]
  },
  {
    id: "vt-c-series",
    series: "VT-C Series",
    fullName: "VT-C Series Circular / Bell Anti-Vibration Mounts",
    family: "V Tech Series",
    category: ["V Tech Series", "Industrial Applications", "Heavy-Duty Mounts"],
    image: "/images/products/vt-c-series.png",
    tagline: "Circular Bell Flange Isolators with Polished Metallic Finish",
    shortDescription: "Circular bell-type anti-vibration mountings featuring heavy chrome/plated metal hoods and high-resilience elastomeric cores.",
    fullDescription: "The VT-C Series offers classic circular bell mounts designed for general industrial machinery, pumps, fans, and compressors. Protected by a spun metal bell hood that shields the internal elastomer from UV, ozone, dripping oils, and water washdown, VT-C mounts offer consistent, trouble-free isolation across years of service.",
    mainApplication: "Stationary Motors, Pumps, Fans & General Plant Machinery",
    features: [
      "Spun steel protective bell cover shields rubber from oil and UV light",
      "Stable circular footprint with wide load dispersion",
      "Excellent attenuation of acoustic hum and structural vibration",
      "Available in multiple standard load ratings",
      "Proven reliability across thousands of industrial installations"
    ],
    specifications: [
      { label: "Series Code", value: "VT-C Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Circular base plate with central tapped hole / stud" },
      { label: "Material", value: "Zinc-plated / chrome-finished steel shell with resilient elastomer" },
      { label: "Environmental Protection", value: "Integrated protective hood guards against oil & washdown" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Industrial Electric Motors and Alternators",
      "Water Supply & Irrigation Centrifugal Pumps",
      "Industrial Ventilating Fans and Air Handling Units",
      "Hydraulic Power Packs and Oil Coolers",
      "Light-to-Medium Duty Machine Frames"
    ],
    customizationOptions: [
      "Base flange mounting hole count (2-hole or 4-hole)",
      "Stainless steel cover for food processing or pharmaceutical use",
      "Internal snubber for mobile equipment stability",
      "Custom elastomer durometer selection"
    ]
  },
  {
    id: "vt-g-series",
    series: "VT-G Series",
    fullName: "VT-G Series Grommet & Bushing Isolators",
    family: "V Tech Series",
    category: ["V Tech Series", "Precision Equipment", "Mobile Applications"],
    image: "/images/products/vt-g-series.png",
    tagline: "Vibration Isolating Rubber Grommets, Bushes & Cable Isolation Rings",
    shortDescription: "Resilient rubber grommets, sleeve bushings, and isolating rings for through-panel mounting, pipe supports, and delicate electronics.",
    fullDescription: "The VT-G Series encompasses precision-molded elastomeric grommets, bushings, and isolation rings designed to decouple fasteners, shafts, and through-chassis connections. By eliminating metal-to-metal bolt contact, VT-G grommets break acoustic bridges and isolate sensitive equipment from structural vibrations.",
    mainApplication: "Electronic Enclosures, Sheet Metal Cabinets & Piping Clamps",
    features: [
      "Eliminates metal-to-metal contact between fastening bolts and chassis",
      "Absorbs micro-vibrations and suppresses rattle in sheet metal housings",
      "Precision molded with clean parting lines and uniform wall thickness",
      "Flexible elastomeric material conforms easily into punched sheet holes",
      "Excellent resistance to ozone, aging, and industrial weather"
    ],
    specifications: [
      { label: "Series Code", value: "VT-G Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Configuration", value: "Flanged grommet / stepped bushing / sleeve isolator" },
      { label: "Material", value: "High-grade neoprene / EPDM / natural rubber" },
      { label: "Installation Method", value: "Snap-in through-chassis or clamped sleeve" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Industrial Control Panels and Operator Consoles",
      "Automotive Dashboards and Engine Firewall Pass-Throughs",
      "Piping Clamps and Hydraulic Hose Saddles",
      "Printed Circuit Board (PCB) Shock Mountings",
      "Sound Enclosure Panels and Acoustic Baffles"
    ],
    customizationOptions: [
      "Inner diameter, outer groove diameter, and panel thickness matching",
      "Flame-retardant (UL94-V0) rubber compounds",
      "Food-grade FDA silicone variants",
      "Metal inner spacer sleeves for controlled bolt torque"
    ]
  },
  {
    id: "vt-i-series",
    series: "VT-I Series",
    fullName: "VT-I Series Instrument & Damping Pad Isolators",
    family: "V Tech Series",
    category: ["V Tech Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/vt-i-series.png",
    tagline: "Ribbed & Waffle Elastomeric Damping Pads for Free-Standing Plant",
    shortDescription: "Engineered ribbed, cork-rubber, and waffle elastomeric damping pads for foundation underlay, precision scales, and transformers.",
    fullDescription: "The VT-I Series provides high-efficiency elastomeric damping sheets and pads designed for rapid installation beneath machine bases without anchoring. Featuring cross-ribbed or waffle surface profiles, VT-I pads suction securely to concrete floors while dissipating high-frequency noise and structural vibrations.",
    mainApplication: "Machine Bases, Transformers, Printing Presses & Floor Isolation",
    features: [
      "Cross-ribbed suction surface prevents equipment walking without anchor bolts",
      "Easily cut to custom dimensions on site or pre-cut to drawing",
      "Multi-layer cork-elastomer composite options for enhanced acoustic damping",
      "High static load capability with excellent creep resistance",
      "Impervious to water, machine oils, coolants, and standard factory fluids"
    ],
    specifications: [
      { label: "Series Code", value: "VT-I Series" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Configuration", value: "Elastomeric damping pad / continuous waffle sheet" },
      { label: "Surface Texture", value: "Bi-directional ribbed / waffle grip" },
      { label: "Material", value: "Oil-resistant synthetic elastomeric polymer blend" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Industrial Step-Down Transformers and Switchgear",
      "Commercial Refrigeration Compressors and Condensing Units",
      "Textile Spinning and Weaving Machinery Bases",
      "Precision Laboratory Weighing Benches",
      "Sheet Metal Stamping Presses and Guillotines"
    ],
    customizationOptions: [
      "Pre-cut pad sizes with center bolt clearance holes",
      "Laminated sandwich pads with internal steel load-spreading plates",
      "Durometers from 40 to 70 Shore A for varying machinery weight",
      "Oil-resistant nitrile or neoprene formulation"
    ]
  },
  {
    id: "vt-u-mount",
    series: "VT-U Mount",
    fullName: "VT-U Mount U-Shear Vibration Isolators",
    family: "V Tech Series",
    category: ["V Tech Series", "Precision Equipment", "Industrial Applications"],
    image: "/images/products/vt-u-mount.png",
    tagline: "Channel-Bracket Rubber-In-Shear Isolator for High Elastic Deflection",
    shortDescription: "Versatile U-channel shear mounts designed to achieve high deflections and low natural frequencies for sensitive installations.",
    fullDescription: "The V Tech VT-U Mount incorporates bonded rubber in pure shear between opposed U-shaped channel brackets. Engineered to permit substantial deflection under light and medium loads, the VT-U Mount offers superior isolation against low-speed mechanical disturbances and structure-borne acoustic vibration.",
    mainApplication: "Wall Suspensions, Light Compressors & Sensitive Instruments",
    features: [
      "Bonded rubber in shear enables high static deflection",
      "Low natural frequency provides superior isolation of low RPM equipment",
      "Symmetrical U-channel brackets allow easy mounting to walls or frames",
      "Robust bonding between metal flanges and rubber prevents delamination",
      "Smooth progressive stiffness under overload conditions"
    ],
    specifications: [
      { label: "Series Code", value: "VT-U Mount" },
      { label: "Product Family", value: "V Tech Series" },
      { label: "Mounting Type", value: "Opposed U-channel dual bracket" },
      { label: "Loading Mode", value: "Pure shear elastomeric deflection" },
      { label: "Material", value: "Formed high-tensile steel brackets with vulcanized elastomer" },
      { label: "Load Capacity", value: "Contact us for technical specifications" }
    ],
    applications: [
      "Wall-Mounted Air Conditioning Compressors & Condensers",
      "Suspended Acoustic Baffles and Exhaust Systems",
      "Precision Metrology and Electronic Test Rigs",
      "Laboratory Vacuum Pumps and Centrifuges",
      "Lightweight Engine Auxiliary Packages"
    ],
    customizationOptions: [
      "Mounting hole diameter and pitch on U-channels",
      "Elastomer thickness tailored for specific deflection requirements",
      "Stainless steel channel construction for cleanroom / marine duty",
      "High-damping synthetic polymer options"
    ]
  }
];

export const PRODUCT_CATEGORIES = [
  "All",
  "V Tech Series",
  "Latex Q Series",
  "Industrial Applications",
  "Heavy-Duty Mounts",
  "Precision Equipment",
  "Mobile Applications"
] as const;

export type ProductCategory = typeof PRODUCT_CATEGORIES[number];
