import express from 'express';
import { GitHubService } from '../services/github.service.js';
import { llmService } from '../services/llm.service.js';



const router = express.Router();

// Review code from a specific file
router.get('/:repo/file', async (req, res) => {
  try {
    const owner = req.user.owner; 
    const { repo } = req.params;
    const { path } = req.query;

    if (!path) {
      return res.status(400).json({
        success: false,
        error: 'File path is required'
      });
    }

    // Use the authenticated user's githubToken
    const githubToken = req.user.githubToken;
    const githubService = new GitHubService(githubToken);
    // Get file content from GitHub
    const fileContent = await githubService.getFileContent(owner, repo, path);
    // Get AI review
    const review = await llmService.reviewCode(fileContent);

    res.json({
      success: true,
      data: {
        file: path,
        review
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;