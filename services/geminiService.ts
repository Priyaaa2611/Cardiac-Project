
import { GoogleGenAI, Type } from "@google/genai";
import { ECGData, TMTData, PatientData, PredictionResult, RiskLevel } from "../types";

export const analyzeCardiacData = async (
  patient: PatientData,
  ecg: ECGData,
  tmt: TMTData
): Promise<PredictionResult> => {
  // Use a more robust way to retrieve the API key in a Vite environment
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API Key is missing. Please ensure VITE_GEMINI_API_KEY is set in your .env.local file.");
  }

  // Initializing AI client
  const genAI = new GoogleGenAI(apiKey);

  const systemInstruction = `You are a world-class Cardiac Diagnostic AI Specialist. 
Analyze integrated ECG and TMT data to predict cardiac disease risks. 
Provide an explainable AI (XAI) report.

Medical logic:
- High METS (>10) and duration (>9 min) are strong protective indicators.
- ST Segment changes (elevation/depression) are high-risk markers.
- Duke Treadmill Score: >=5 Low, -10 to 4 Moderate, <-10 High.

Return ONLY strict JSON. 
Risk Level must be: "Low", "Moderate", "High", or "Critical".`;

  const prompt = `
    TASK: Perform cardiac risk assessment.
    
    PATIENT INFO:
    - Age: ${patient.age}
    - Gender: ${patient.gender}
    - History: ${patient.smoker ? 'Smoker' : 'Non-smoker'}, ${patient.diabetic ? 'Diabetic' : 'Non-diabetic'}
    
    ECG DATA:
    - HR: ${ecg.heartRate} bpm
    - PR: ${ecg.prInterval}ms
    - QRS: ${ecg.qrsDuration}ms
    - QT: ${ecg.qtInterval}ms
    - ST: ${ecg.stSegment}
    
    TMT DATA:
    - Duration: ${tmt.duration} min
    - METS: ${tmt.mets}
    - Max HR: ${tmt.maxHeartRate} bpm
    - BP: ${tmt.systolicBP}/${tmt.diastolicBP}
    - Symptoms: ${tmt.chestPain ? 'Chest Pain reported' : 'No chest pain'}
    - Fatigue: ${tmt.fatigue}

    Response must include: riskScore (0-100), riskLevel, likelyConditions (array), explanations (array of {feature, contribution, reason}), and recommendations ({diet, lifestyle, remedies}).
  `;

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    systemInstruction,
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskScore: { type: Type.NUMBER },
          riskLevel: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Critical"] },
          likelyConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: {
            type: Type.OBJECT,
            properties: {
              diet: { type: Type.ARRAY, items: { type: Type.STRING } },
              lifestyle: { type: Type.ARRAY, items: { type: Type.STRING } },
              remedies: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['diet', 'lifestyle', 'remedies']
          },
          explanations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                feature: { type: Type.STRING },
                contribution: { type: Type.NUMBER },
                reason: { type: Type.STRING }
              },
              required: ['feature', 'contribution', 'reason']
            }
          }
        },
        required: ['riskScore', 'riskLevel', 'likelyConditions', 'recommendations', 'explanations']
      }
    }
  });

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    if (!text) throw new Error("Empty response from AI");

    const parsed = JSON.parse(text);
    // Ensure riskLevel matches enum
    if (parsed.riskLevel === "Low") parsed.riskLevel = RiskLevel.LOW;
    else if (parsed.riskLevel === "Moderate") parsed.riskLevel = RiskLevel.MODERATE;
    else if (parsed.riskLevel === "High") parsed.riskLevel = RiskLevel.HIGH;
    else if (parsed.riskLevel === "Critical") parsed.riskLevel = RiskLevel.CRITICAL;

    return parsed;
  } catch (error) {
    console.error("AI Diagnostic Error:", error);
    throw error;
  }
};
