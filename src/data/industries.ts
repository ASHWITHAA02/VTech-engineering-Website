export interface Industry {
  id: string;
  name: string;
  description: string;
  iconName: string;
  keyChallenges: string;
  recommendedMounts: string[];
  typicalEquipment: string[];
}

export const INDUSTRIES: Industry[] = [
  {
    id: "industrial-machinery",
    name: "Industrial Machinery",
    description: "Robust vibration isolation solutions for heavy machine tools, stamping presses, milling centers, and automated manufacturing lines.",
    iconName: "Cog",
    keyChallenges: "Heavy cyclic shock loads, tool chatter, foundation degradation, and acoustic noise.",
    recommendedMounts: ["LX Wedge Mounts", "LX CF Mounts", "VT-SA Series", "VT-WM Series", "VT-J Series"],
    typicalEquipment: ["CNC Machining Centers", "Power Presses & Shears", "Industrial Compressors", "Milling & Grinding Machines"]
  },
  {
    id: "automotive",
    name: "Automotive",
    description: "Engine mounts, suspension bushings, and dynamic testing rig isolators that absorb harmonic frequencies and mechanical shocks.",
    iconName: "Car",
    keyChallenges: "Variable engine RPM harmonics, chassis road shocks, and tight engine bay thermal conditions.",
    recommendedMounts: ["VT-GB Series", "VT-B Series", "VT-RB Series", "LX HF Series"],
    typicalEquipment: ["Automotive Dynamometers", "Powertrain Test Benches", "Engine Assembly Lines", "Chassis Shaker Rigs"]
  },
  {
    id: "aerospace-defence",
    name: "Aerospace and Defence",
    description: "Mission-critical shock and vibration attenuation for avionics racks, tactical transport gear, and radar systems.",
    iconName: "Shield",
    keyChallenges: "Multi-axis shock pulses, severe g-forces, wide thermal fluctuations, and strict zero-failure tolerances.",
    recommendedMounts: ["LX HF Series", "VT-PC Series", "LX Compac", "VT-HF Series"],
    typicalEquipment: ["Avionics Navigation Racks", "Mobile Radar Platforms", "Tactical Communications Skids", "Armoured Vehicle Auxiliaries"]
  },
  {
    id: "marine",
    name: "Marine",
    description: "Captive thrust-tolerant mounts designed for propulsion engines, gearboxes, onboard gensets, and harsh saltwater environments.",
    iconName: "Anchor",
    keyChallenges: "High propeller thrust in forward/reverse, pitch and roll inertia, and corrosive marine atmosphere.",
    recommendedMounts: ["VT-M Series", "LX Compac", "LX CF Mounts", "VT-GB Series"],
    typicalEquipment: ["Main Marine Propulsion Engines", "Marine Auxiliary Generators", "Steering Gear Hydraulics", "Shipboard Air Compressors"]
  },
  {
    id: "construction",
    name: "Construction",
    description: "Heavy-duty isolators engineered for vibratory compaction equipment, screening decks, concrete machinery, and earthmovers.",
    iconName: "HardHat",
    keyChallenges: "Continuous high-amplitude vibration, abrasive dust, mud, and intense impact shocks.",
    recommendedMounts: ["VT-J Series", "LX Compac", "VT-SA Series", "VT-RB Series"],
    typicalEquipment: ["Vibratory Road Rollers", "Grizzly Screening Decks", "Concrete Batching Plants", "Hydraulic Breakers"]
  },
  {
    id: "hvac-systems",
    name: "HVAC Systems",
    description: "Specialized hanging and base mounts that decouple rotating chillers, cooling towers, and air handling fans from building structures.",
    iconName: "Wind",
    keyChallenges: "Structure-borne rumble, occupant acoustic complaints, and low-frequency motor hum.",
    recommendedMounts: ["VT-RH Series", "LX U-Shear", "LX GL Series", "VT-C Series"],
    typicalEquipment: ["Roof-Mounted Chillers", "Centrifugal Air Handling Units", "Cooling Towers", "Suspended Fan Coil Units"]
  },
  {
    id: "electronics-telecommunications",
    name: "Electronics & Telecommunications",
    description: "Precision micro-vibration damping isolators protecting telecom racks, sensitive circuit boards, and server cabinets.",
    iconName: "Cpu",
    keyChallenges: "Micro-vibration induced signal distortion, structural transmission from HVAC rooms, and seismic disturbances.",
    recommendedMounts: ["VT-PC Series", "VT-G Series", "VT-B Series", "LX U-Shear"],
    typicalEquipment: ["Cellular Base Station Skids", "Optical Rack Enclosures", "Satellite Uplink Dishes", "Data Center Backup UPS Units"]
  },
  {
    id: "medical-equipment",
    name: "Medical Equipment",
    description: "Ultra-low deflection and sanitary vibration isolation for diagnostic imaging, surgical lasers, and laboratory centrifuges.",
    iconName: "Activity",
    keyChallenges: "Strict zero-displacement stability, cleanroom compatibility, and biological reagent disturbance.",
    recommendedMounts: ["VT-PC Series", "LX GL Series", "VT-B Series", "VT-I Series"],
    typicalEquipment: ["MRI and CT Scanners", "Automated Blood Analyzers", "Surgical Laser Workstations", "Microscope Isolation Tables"]
  },
  {
    id: "power-generation",
    name: "Power Generation",
    description: "Engineered solutions for prime and standby diesel, gas, and turbine generator sets and high-voltage transformer substations.",
    iconName: "Zap",
    keyChallenges: "Torsional engine vibration, electrical hum resonance, foundation fatigue, and sudden load acceptance shocks.",
    recommendedMounts: ["VT-GB Series", "LX CF Mounts", "VT-SA Series", "VT-C Series"],
    typicalEquipment: ["Diesel Generator Sets (10kVA - 3000kVA)", "Gas Engine Power Modules", "Step-Down Substation Transformers", "Heavy Turbine Skid Sets"]
  },
  {
    id: "precision-engineering",
    name: "Precision Engineering",
    description: "Sub-micron vibration isolation mounts and precision leveling wedges for metrology laboratories and micro-manufacturing.",
    iconName: "Gauge",
    keyChallenges: "External building vibrations, footfall noise, ambient micro-tremors affecting sub-micron tolerances.",
    recommendedMounts: ["LX Wedge Mounts", "VT-WM Series", "VT-I Series", "LX U-Shear"],
    typicalEquipment: ["Coordinate Measuring Machines (CMM)", "Surface Roughness Testers", "Laser Interferometers", "Micro-EDM Machines"]
  }
];
