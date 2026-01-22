
import { GoogleGenAI } from "@google/genai";
import { Student, RiskAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateCounsellingScript(student: Student, risk: RiskAnalysis) {
  const prompt = `
    You are an academic mentor in the CSD (Computer Science & Design) branch at VCE. 
    You are preparing for a counselling session with student ${student.name} (Roll No: ${student.rollNo}).
    
    Status at Day 60 (Milestone):
    - Attendance: ${risk.currentAttendancePercentage.toFixed(1)}% (${student.daysPresent} days present out of 60).
    - Remaining Semester: 30 days left (Total 90 days).
    - Max possible attendance: ${risk.maxPossibleAttendance.toFixed(1)}%.
    - Marks (Max 30 for CATs, 10 for AAT):
      - CAT1: ${student.cat1}/30
      - CAT2: ${student.cat2}/30
      - AAT: ${student.aat}/10
    - Weighted Academic Score: ${risk.averageMarks.toFixed(1)}%.
    - Overall Risk Category: ${risk.overallRisk}.
    
    Task: Generate a high-quality, professional counselling script for a mentor to read/use.
    
    The script should:
    1. Introduction: Friendly check-in on the student's wellbeing.
    2. Attendance: If risk is HIGH (cannot reach 75%) or MEDIUM (needs effort), explain the math clearly. If they need 27 more days, tell them they only have 30 days left!
    3. Academics: Discuss CAT performance. Suggest specific ways to improve CAT/AAT scores.
    4. Action Plan: Concrete steps for the next 30 days to survive the semester.
    5. Closing: Motivating and encouraging.
    
    Tone: Mentoring, firm but supportive, academic-focused.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Failed to generate script. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI script generation currently unavailable. Please proceed with manual counselling based on the risk metrics displayed.";
  }
}

export async function generateBulkReportSummary(mentorName: string, mentees: Student[]) {
  const menteeSummary = mentees.map(m => `${m.name} (${m.daysPresent}/60 days)`).join(", ");
  const prompt = `
    As Mentor ${mentorName}, provide a brief executive summary of your mentee group performance.
    Mentees: ${menteeSummary}.
    Summarize trends in attendance and performance for the group.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Summary unavailable.";
  } catch (error) {
    return "Error generating summary.";
  }
}
