import { NextRequest, NextResponse } from 'next/server';

type Issue = {
  category: string;
  symptom: string;
  additionalInfo: string;
};

type DiagnosticResult = {
  diagnosis: string;
  possibleCauses: string[];
  solutions: string[];
  urgency: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: string;
  diyPossible: boolean;
};

// AI-powered diagnostic logic
function analyzeProblem(issue: Issue): DiagnosticResult {
  const { category, symptom, additionalInfo } = issue;
  const lowerSymptom = symptom.toLowerCase();
  const lowerAdditional = additionalInfo.toLowerCase();

  // Pattern matching for common AC issues
  const patterns = {
    refrigerantLeak: /low refrigerant|warm air|not cold|hissing sound|ice on (coils|pipes)/i,
    dirtyFilter: /weak airflow|reduced air|dusty|dirty filter|hasn't been changed/i,
    thermostatIssue: /(thermostat|temperature) (wrong|incorrect|not working)|won't (start|turn on)/i,
    compressorFailure: /compressor|clicking|humming but not cooling|won't start/i,
    frozenCoil: /frozen|ice|frost on (coils|unit)|not cooling/i,
    electricalIssue: /breaker|fuse|no power|won't turn on|electrical/i,
    condensateDrain: /water leak|dripping|overflow|clogged drain/i,
    fanMotor: /fan not (spinning|running)|blade|motor noise/i,
  };

  // Determine the most likely issue
  if (category === 'not-cooling' || patterns.refrigerantLeak.test(lowerSymptom)) {
    if (patterns.frozenCoil.test(lowerSymptom) || lowerSymptom.includes('ice')) {
      return {
        diagnosis: "Your AC unit appears to have frozen evaporator coils. This is often caused by restricted airflow or low refrigerant levels, preventing the coils from absorbing heat properly.",
        possibleCauses: [
          "Dirty or clogged air filter restricting airflow",
          "Low refrigerant due to a leak",
          "Blocked or closed supply vents",
          "Malfunctioning blower fan",
          "Dirty evaporator coils",
        ],
        solutions: [
          "Turn off the AC immediately and let the ice melt completely (2-4 hours)",
          "Check and replace the air filter if dirty",
          "Ensure all vents are open and unobstructed",
          "Once thawed, turn the system back on and monitor",
          "If the problem persists, call an HVAC technician to check for refrigerant leaks",
        ],
        urgency: 'high',
        estimatedCost: "$150-$600 (filter replacement to refrigerant leak repair)",
        diyPossible: true,
      };
    } else if (lowerSymptom.includes('warm air') || lowerSymptom.includes('not cold')) {
      return {
        diagnosis: "Your AC is running but not cooling effectively. This is commonly caused by low refrigerant, a dirty air filter, or a failing compressor.",
        possibleCauses: [
          "Low refrigerant due to a leak",
          "Dirty air filter reducing airflow",
          "Dirty condenser coils on outdoor unit",
          "Faulty compressor",
          "Incorrect thermostat settings",
        ],
        solutions: [
          "Check and replace the air filter",
          "Clean debris around the outdoor condenser unit",
          "Verify thermostat is set to 'cool' mode and temperature is lower than room temp",
          "Check that the outdoor unit fan is spinning",
          "Contact an HVAC professional to check refrigerant levels and system pressure",
        ],
        urgency: 'medium',
        estimatedCost: "$75-$1,500 (depending on the issue)",
        diyPossible: true,
      };
    }
  }

  if (category === 'not-turning-on' || patterns.electricalIssue.test(lowerSymptom)) {
    return {
      diagnosis: "Your AC unit is not receiving power or has an electrical issue preventing it from starting.",
      possibleCauses: [
        "Tripped circuit breaker",
        "Blown fuse",
        "Faulty thermostat or wiring",
        "Safety switch activated (drain pan full)",
        "Failed capacitor or contactor",
      ],
      solutions: [
        "Check your circuit breaker panel and reset any tripped breakers",
        "Verify the thermostat has power and batteries (if applicable)",
        "Check the emergency shutoff switch near the indoor unit",
        "Inspect the condensate drain pan for overflow",
        "If these don't work, call an HVAC technician to diagnose electrical components",
      ],
      urgency: 'high',
      estimatedCost: "$100-$500",
      diyPossible: true,
    };
  }

  if (category === 'strange-noises') {
    if (lowerSymptom.includes('grinding') || lowerSymptom.includes('squealing')) {
      return {
        diagnosis: "Grinding or squealing noises typically indicate a problem with the blower motor or fan bearings.",
        possibleCauses: [
          "Worn blower motor bearings",
          "Loose or damaged fan belt",
          "Debris caught in the blower fan",
          "Failing motor",
        ],
        solutions: [
          "Turn off the unit immediately to prevent further damage",
          "Inspect the outdoor unit for visible debris",
          "Check indoor blower access panel for obstructions",
          "Contact an HVAC technician for motor bearing lubrication or replacement",
        ],
        urgency: 'high',
        estimatedCost: "$150-$800",
        diyPossible: false,
      };
    } else if (lowerSymptom.includes('clicking') || lowerSymptom.includes('buzzing')) {
      return {
        diagnosis: "Clicking or buzzing sounds often indicate electrical component issues, such as a failing compressor contactor or capacitor.",
        possibleCauses: [
          "Failing compressor or contactor",
          "Electrical relay problems",
          "Capacitor failure",
          "Loose wiring or components",
        ],
        solutions: [
          "Turn off the AC to prevent damage to electrical components",
          "Check for loose panels or components",
          "Have an HVAC technician test the capacitor and contactor",
          "Inspect electrical connections for signs of arcing or burning",
        ],
        urgency: 'medium',
        estimatedCost: "$150-$450",
        diyPossible: false,
      };
    } else {
      return {
        diagnosis: "Unusual noises from your AC can indicate various mechanical issues that require attention.",
        possibleCauses: [
          "Loose components or mounting brackets",
          "Debris in the unit",
          "Worn bearings or belts",
          "Refrigerant issues",
        ],
        solutions: [
          "Identify where the noise is coming from (indoor or outdoor unit)",
          "Check for visible loose parts or debris",
          "Tighten any loose panels or screws",
          "Contact an HVAC professional for a thorough inspection",
        ],
        urgency: 'medium',
        estimatedCost: "$100-$600",
        diyPossible: true,
      };
    }
  }

  if (category === 'water-leaks' || patterns.condensateDrain.test(lowerSymptom)) {
    return {
      diagnosis: "Water leaking from your AC is typically caused by a clogged condensate drain line or a full drain pan.",
      possibleCauses: [
        "Clogged condensate drain line",
        "Dirty air filter causing frozen coils",
        "Cracked or rusted drain pan",
        "Low refrigerant causing ice formation",
        "Improper installation (drain line slope)",
      ],
      solutions: [
        "Turn off the AC to prevent water damage",
        "Locate the condensate drain line and clear any visible clogs",
        "Pour a cup of bleach or vinegar down the drain line to clear algae buildup",
        "Replace the air filter if dirty",
        "If the problem persists, call an HVAC technician to inspect the drain pan and line",
      ],
      urgency: 'high',
      estimatedCost: "$75-$350",
      diyPossible: true,
    };
  }

  if (category === 'bad-odors') {
    if (lowerSymptom.includes('musty') || lowerSymptom.includes('mold')) {
      return {
        diagnosis: "Musty or moldy odors indicate microbial growth in your AC system, usually in the evaporator coils or drain pan.",
        possibleCauses: [
          "Mold or mildew growth in the evaporator coil",
          "Stagnant water in the drain pan",
          "Dirty air filter",
          "Excess humidity in the system",
        ],
        solutions: [
          "Replace the air filter",
          "Clean the condensate drain pan with bleach solution",
          "Have the evaporator coils professionally cleaned",
          "Consider UV light installation to prevent future growth",
          "Ensure proper drainage to prevent standing water",
        ],
        urgency: 'medium',
        estimatedCost: "$100-$500",
        diyPossible: true,
      };
    } else if (lowerSymptom.includes('burning') || lowerSymptom.includes('electrical')) {
      return {
        diagnosis: "A burning smell is a serious issue that could indicate electrical problems or overheating components.",
        possibleCauses: [
          "Overheating motor or bearings",
          "Electrical short circuit",
          "Burnt wiring",
          "Failed capacitor",
          "Dust burning off heating elements",
        ],
        solutions: [
          "Turn off the AC immediately",
          "Check the circuit breaker",
          "Do NOT attempt to repair electrical issues yourself",
          "Call an HVAC technician or electrician immediately",
        ],
        urgency: 'critical',
        estimatedCost: "$200-$1,000+",
        diyPossible: false,
      };
    }
  }

  if (category === 'short-cycling') {
    return {
      diagnosis: "Short cycling (frequent on/off cycling) puts excessive wear on your AC and indicates an underlying problem.",
      possibleCauses: [
        "Oversized AC unit for the space",
        "Dirty air filter or coils",
        "Low refrigerant levels",
        "Faulty thermostat",
        "Frozen evaporator coil",
      ],
      solutions: [
        "Replace the air filter",
        "Check thermostat placement (away from heat sources)",
        "Ensure outdoor unit has adequate clearance and airflow",
        "Clean the outdoor condenser coils",
        "Have an HVAC technician check refrigerant levels and system sizing",
      ],
      urgency: 'medium',
      estimatedCost: "$100-$800",
      diyPossible: true,
    };
  }

  if (category === 'high-bills') {
    return {
      diagnosis: "High energy bills suggest your AC is working inefficiently, often due to maintenance issues or system age.",
      possibleCauses: [
        "Dirty air filter forcing the system to work harder",
        "Poor insulation or air leaks in the home",
        "Aging, inefficient system",
        "Thermostat set too low",
        "Dirty coils reducing efficiency",
      ],
      solutions: [
        "Replace air filters monthly during heavy use",
        "Seal air leaks around windows and doors",
        "Schedule professional maintenance for coil cleaning",
        "Consider programmable thermostat to optimize runtime",
        "Have energy audit performed to identify issues",
        "If system is 10+ years old, consider replacement with high-efficiency model",
      ],
      urgency: 'low',
      estimatedCost: "$50-$200 for maintenance, $3,000+ for replacement",
      diyPossible: true,
    };
  }

  // Default diagnosis
  return {
    diagnosis: "Based on your description, your AC unit requires professional inspection. The symptoms you've described could have multiple causes.",
    possibleCauses: [
      "Mechanical component wear or failure",
      "Refrigerant system issues",
      "Electrical problems",
      "Airflow restrictions",
    ],
    solutions: [
      "Document when the problem occurs and any patterns",
      "Check and replace air filter",
      "Ensure outdoor unit is clear of debris",
      "Verify thermostat settings",
      "Contact a licensed HVAC professional for diagnosis",
    ],
    urgency: 'medium',
    estimatedCost: "$100-$500+ (depending on diagnosis)",
    diyPossible: false,
  };
}

export async function POST(request: NextRequest) {
  try {
    const issue: Issue = await request.json();

    // Validate input
    if (!issue.category || !issue.symptom) {
      return NextResponse.json(
        { error: 'Category and symptom are required' },
        { status: 400 }
      );
    }

    // Get AI diagnosis
    const result = analyzeProblem(issue);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Troubleshoot API error:', error);
    return NextResponse.json(
      { error: 'Failed to process diagnostic request' },
      { status: 500 }
    );
  }
}
