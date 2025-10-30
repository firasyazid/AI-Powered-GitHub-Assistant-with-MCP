import express from 'express';
import { GitHubService } from '../services/github.service.js';
import { llmService } from '../services/llm.service.js';

const router = express.Router();


// Get all repos for the authenticated user
router.get('/user/repos', async (req, res) => {
  try {
    const githubToken = req.user.githubToken;
    const response = await fetch('https://api.github.com/user/repos?visibility=all&per_page=100', {
      headers: {
        'Authorization': `token ${githubToken}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    });
    if (!response.ok) {
      const error = await response.json();
      return res.status(response.status).json({ success: false, error: error.message || 'Failed to fetch repos' });
    }
    const repos = await response.json();
    res.json({ success: true, data: repos });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get and analyze issues
router.get('/:repo/issues', async (req, res) => {
  try {
    const owner = req.user.owner; 
    const { repo } = req.params;
    const githubToken = req.user.githubToken;
    const githubService = new GitHubService(githubToken);
    const issues = await githubService.getIssues(owner, repo);
    const analyzedIssues = await Promise.all(
      issues.map(async (issue) => {
        const analysis = await llmService.analyzeIssue(issue.body);
        return {
          number: issue.number,
          title: issue.title,
          url: issue.html_url,
          analysis
        };
      })
    );

    res.json({
      success: true,
      data: analyzedIssues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});




export default router;