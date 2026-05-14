import { DiagnosisResult } from '../types/repair';

export const MOCK_PHONE_CRACK: DiagnosisResult = {
  overallSeverity: 'caution',
  confidenceScore: 0.92,
  summary: "Spiderweb crack detected in the top-right quadrant. Touch functionality seems partially affected.",
  timestamp: Date.now(),
  issues: [
    {
      id: 'issue_1',
      title: "Display Glass Fracture",
      description: "External glass is shattered but the OLED panel underneath appears functional. High risk of glass splinters.",
      severity: 'caution',
      confidence: 0.95,
      estimatedTime: "45-60 mins",
      toolsNeeded: ["Heat gun", "Suction cup", "Plastic pry tool", "New glass panel", "Loca glue"],
      warningMessage: "Wear eye protection. Fine glass shards can cause injury.",
      repairSteps: [
        {
          id: 'step_1',
          title: "Preparation",
          description: "Back up your data and power off the device completely."
        },
        {
          id: 'step_2',
          title: "Softening Adhesive",
          description: "Apply heat around the edges of the display to soften the adhesive holding the glass."
        },
        {
          id: 'step_3',
          title: "Glass Removal",
          description: "Use the suction cup and pry tool to carefully lift the shattered glass."
        }
      ]
    }
  ]
};

export const MOCK_LAPTOP_OVERHEAT: DiagnosisResult = {
  overallSeverity: 'danger',
  confidenceScore: 0.88,
  summary: "Extreme thermal throttling detected. Fan vents appear significantly clogged with dust.",
  timestamp: Date.now(),
  issues: [
    {
      id: 'issue_2',
      title: "Thermal System Failure",
      description: "The CPU is reaching temperatures above 95°C. Continued use may cause permanent motherboard damage.",
      severity: 'danger',
      confidence: 0.90,
      estimatedTime: "30 mins",
      toolsNeeded: ["Compressed air", "Precision screwdriver set", "Thermal paste", "Alcohol wipes"],
      warningMessage: "DO NOT turn on the laptop until cleaning is complete.",
      repairSteps: [
        {
          id: 'step_1',
          title: "Casing Removal",
          description: "Unscrew the bottom panel of the laptop to access the cooling assembly."
        },
        {
          id: 'step_2',
          title: "Fan Cleaning",
          description: "Use compressed air to blow out dust from the fan blades and heat sink fins."
        },
        {
          id: 'step_3',
          title: "Paste Replacement",
          description: "Remove old thermal paste and apply a pea-sized amount of new high-quality paste."
        }
      ]
    }
  ]
};

export const MOCK_LEAKING_PIPE: DiagnosisResult = {
  overallSeverity: 'danger',
  confidenceScore: 0.96,
  summary: "Active pinhole leak found in copper supply line. Risk of significant water damage to flooring.",
  timestamp: Date.now(),
  issues: [
    {
      id: 'issue_3',
      title: "Copper Pipe Pinhole Leak",
      description: "Corrosion has caused a small hole in the main cold water line.",
      severity: 'danger',
      confidence: 0.98,
      estimatedTime: "20 mins (temporary fix) / 2 hours (permanent)",
      toolsNeeded: ["Pipe cutter", "Sandpaper", "Soldering torch", "Solder", "Flux", "Replacement copper pipe"],
      warningMessage: "Shut off the main water valve IMMEDIATELY.",
      repairSteps: [
        {
          id: 'step_1',
          title: "Water Shutoff",
          description: "Locate and turn the main water shut-off valve clockwise until it stops."
        },
        {
          id: 'step_2',
          title: "Drain Lines",
          description: "Open the lowest faucet in the house to drain the remaining water in the pipes."
        },
        {
          id: 'step_3',
          title: "Pipe Replacement",
          description: "Cut out the damaged section and solder a new coupling or pipe segment."
        }
      ]
    }
  ]
};

export const MOCK_BROKEN_FAN: DiagnosisResult = {
  overallSeverity: 'safe',
  confidenceScore: 0.85,
  summary: "Loose oscillating knob. The motor and blades are functioning normally.",
  timestamp: Date.now(),
  issues: [
    {
      id: 'issue_4',
      title: "Oscillation Mechanism Loose",
      description: "The plastic pull-tab for oscillation has detached from the internal gearing.",
      severity: 'safe',
      confidence: 0.92,
      estimatedTime: "5 mins",
      toolsNeeded: ["Small Phillips screwdriver"],
      repairSteps: [
        {
          id: 'step_1',
          title: "Power Off",
          description: "Unplug the fan from the wall outlet."
        },
        {
          id: 'step_2',
          title: "Rear Cover Removal",
          description: "Remove the single screw on the back of the motor housing."
        },
        {
          id: 'step_3',
          title: "Reseat Knob",
          description: "Align the plastic tab with the gear shaft and press firmly until it clicks."
        }
      ]
    }
  ]
};

export const MOCK_DATA_LIST = [
  MOCK_PHONE_CRACK,
  MOCK_LAPTOP_OVERHEAT,
  MOCK_LEAKING_PIPE,
  MOCK_BROKEN_FAN
];
