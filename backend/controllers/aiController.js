/**
 * AI Controller
 * Handles AI-powered recommendations using OpenRouter API
 * Features: Promotion Recommendation, Employee Ranking, Training Suggestions, AI Feedback
 */
const axios = require('axios');
const Employee = require('../models/Employee');

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const AI_MODELS = [
  'deepseek/deepseek-v4-flash:free',
  'google/gemma-4-31b-it:free',
  'nvidia/nemotron-3-super-120b-a12b:free',
  'minimax/minimax-m2.5:free',
];

/**
 * Helper function to call OpenRouter API with fallback models
 * Tries multiple free models if rate-limited (429 error)
 * @param {string} prompt - The prompt to send to the AI model
 * @returns {string} AI response text
 */
const callOpenRouterAPI = async (prompt) => {
  let lastError = null;

  for (const model of AI_MODELS) {
    try {
      const response = await axios.post(
        OPENROUTER_URL,
        {
          model: model,
          messages: [
            {
              role: 'system',
              content:
                'You are an expert HR analytics AI assistant. Provide detailed, actionable recommendations for employee performance management. Be specific and professional.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          max_tokens: 1000,
          temperature: 0.7,
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:3000',
            'X-Title': 'Employee Performance Analytics',
          },
          timeout: 30000,
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      lastError = error;
      console.log(`Model ${model} failed (${error.response?.status}), trying next...`);
      continue;
    }
  }

  throw lastError || new Error('All AI models failed');
};

/**
 * @desc    Get AI-powered promotion and training recommendations
 * @route   POST /api/ai/recommend
 * @access  Protected
 * @body    { employeeIds: [id1, id2, ...] } OR {} for all employees
 */
const getRecommendations = async (req, res, next) => {
  try {
    const { employeeIds } = req.body;

    let employees;
    if (employeeIds && employeeIds.length > 0) {
      employees = await Employee.find({ _id: { $in: employeeIds } });
    } else {
      employees = await Employee.find({});
    }

    if (!employees || employees.length === 0) {
      res.status(404);
      throw new Error('No employees found');
    }

    const employeeData = employees.map((emp) => ({
      name: emp.name,
      department: emp.department,
      skills: emp.skills.join(', '),
      performanceScore: emp.performanceScore,
      experience: emp.experience,
    }));

    const prompt = `Analyze the following employee data and provide recommendations for each employee. For each employee, determine:
1. Whether they should be recommended for PROMOTION (score >= 85 and experience >= 3)
2. What TRAINING they need based on their skill gaps
3. Specific IMPROVEMENT suggestions for lower performers (score < 50)

Employee Data:
${JSON.stringify(employeeData, null, 2)}

Provide your response in a structured format with clear sections for each employee.`;

    const aiResponse = await callOpenRouterAPI(prompt);

    res.status(200).json({
      success: true,
      message: 'AI recommendations generated successfully',
      data: {
        recommendations: aiResponse,
        employeesAnalyzed: employees.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get AI-powered employee rankings
 * @route   POST /api/ai/rank
 * @access  Protected
 * @body    { department: "optional department filter" }
 */
const getRankings = async (req, res, next) => {
  try {
    const { department } = req.body;

    let filter = {};
    if (department) {
      filter.department = { $regex: department, $options: 'i' };
    }

    const employees = await Employee.find(filter).sort({ performanceScore: -1 });

    if (!employees || employees.length === 0) {
      res.status(404);
      throw new Error('No employees found');
    }

    const employeeData = employees.map((emp) => ({
      name: emp.name,
      department: emp.department,
      skills: emp.skills.join(', '),
      performanceScore: emp.performanceScore,
      experience: emp.experience,
    }));

    const prompt = `Rank the following employees from best to worst based on their overall performance, considering:
- Performance Score (primary factor)
- Years of Experience
- Skill diversity
- Department contribution

Employee Data:
${JSON.stringify(employeeData, null, 2)}

Provide a numbered ranking with justification for each position. Include an overall team assessment.`;

    const aiResponse = await callOpenRouterAPI(prompt);

    res.status(200).json({
      success: true,
      message: 'Employee rankings generated successfully',
      data: {
        rankings: aiResponse,
        employeesRanked: employees.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get AI-powered performance feedback for a specific employee
 * @route   POST /api/ai/feedback
 * @access  Protected
 * @body    { employeeId: "id" }
 */
const getFeedback = async (req, res, next) => {
  try {
    const { employeeId } = req.body;

    if (!employeeId) {
      res.status(400);
      throw new Error('Employee ID is required');
    }

    const employee = await Employee.findById(employeeId);

    if (!employee) {
      res.status(404);
      throw new Error('Employee not found');
    }

    const prompt = `Generate a detailed performance feedback report for the following employee:

Name: ${employee.name}
Department: ${employee.department}
Skills: ${employee.skills.join(', ')}
Performance Score: ${employee.performanceScore}/100
Years of Experience: ${employee.experience}

Provide:
1. Overall Performance Assessment
2. Key Strengths
3. Areas for Improvement
4. Recommended Training Programs
5. Career Growth Path Suggestions
6. ${employee.performanceScore >= 85 ? 'Promotion Readiness Assessment' : 'Steps needed before promotion consideration'}

Be specific, constructive, and actionable in your feedback.`;

    const aiResponse = await callOpenRouterAPI(prompt);

    res.status(200).json({
      success: true,
      message: 'AI feedback generated successfully',
      data: {
        employee: {
          name: employee.name,
          department: employee.department,
          performanceScore: employee.performanceScore,
        },
        feedback: aiResponse,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecommendations,
  getRankings,
  getFeedback,
};
