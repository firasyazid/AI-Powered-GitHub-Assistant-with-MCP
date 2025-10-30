MCP-Powered GitHub Assistant – One-Day MVP

Feature 1: Issue Triage & Summarization
Goal: Help developers understand and manage issues faster.
How it works:

1. MCP fetches all open issues from your GitHub repo.
2. LLM (via LM Studio) summarizes each issue into a short, clear description.
3. LLM suggests labels for each issue based on repo conventions.
4. Optional: MCP can apply suggested labels automatically.

Example Output:
Issue #1: Login page crashes on empty password → Labels: bug, frontend, high priority
Issue #2: Users requested dark mode toggle → Labels: enhancement, UI/UX
Issue #3: README missing Node.js version info → Labels: documentation, setup

Why impressive:

* Shows AI integration with real developer workflows.
* Demonstrates understanding of GitHub APIs and automation.

Feature 2: File-Level Code Review Assistant
Goal: Provide AI-powered feedback on specific files in a repo.
How it works:

1. You tell MCP which file to review (e.g., src/LoginForm.js).
2. MCP fetches the file content from GitHub.
3. LLM analyzes the code and provides:

   * Bug warnings
   * Code style improvements
   * Optimization suggestions
   * Missing documentation/tests

Example Output:
File: LoginForm.js

* Consider using async/await instead of .then for readability.
* Add PropTypes for type safety.
* Improve password validation for security.

Optional: MCP can comment directly on a PR with LLM feedback.

Why impressive:

* Shows end-to-end AI-powered code review.
* Demonstrates your skills in LLM integration, GitHub API, and developer productivity tools.

Summary:

* Feature 1: Fetch, summarize, and label issues automatically.
* Feature 2: AI-assisted code review for a specific file.
* Both features show practical, real-world AI applications in developer workflows.
