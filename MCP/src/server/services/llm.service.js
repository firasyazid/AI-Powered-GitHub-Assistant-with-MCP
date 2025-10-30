import axios from 'axios';
import { config } from '../config/config.js';

class LLMService {
  constructor() {
    this.apiUrl = `${config.llm.url}/v1/chat/completions`;
  }

  async analyze(prompt) {
    try {
      const response = await axios.post(this.apiUrl, {
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        model: config.llm.model,
        temperature: config.llm.temperature,
        max_tokens: config.llm.maxTokens,
        stream: false
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('LLM Service Error:', error.message);
      throw new Error('Failed to get LLM response');
    }
  }

  async reviewCode(code) {
    const prompt = `You are an expert code reviewer. 
Please analyze the following code and respond in this exact JSON format:

{
  "summary": "<short summary of what the code does>",
  "potential_bugs": ["<list each bug or issue found>"],
  "style_improvements": ["<list each suggestion for code style>"],
  "optimization_suggestions": ["<list each suggestion for optimization>"],
  "missing_documentation_or_tests": ["<list missing documentation or tests if any>"]
}

Code:
${code}`;

    return this.analyze(prompt);
  }

  async analyzeIssue(issue) {
    const prompt = `You are an expert GitHub issue triage assistant.
Please analyze the following issue and respond in this exact JSON format:

{
  "summary": "<short summary of the issue>",
  "suggested_labels": ["<list of suggested labels>"],
  "priority": "<high|medium|low>",
  "action_items": ["<list of recommended next steps or actions>"]
}

Issue:
${issue}`;

    return this.analyze(prompt);
  }
}

export const llmService = new LLMService();