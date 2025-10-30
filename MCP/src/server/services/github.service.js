
export class GitHubService {
  constructor() {
    this.initializeOctokit();
  }

  async initializeOctokit() {
    const { Octokit: OctokitClass } = await import('@octokit/rest');
    this.octokit = new OctokitClass({
      auth: process.env.GITHUB_TOKEN
    });
  }

  async getIssues(owner, repo) {
    try {
      await this.initializeOctokit();
      const { data } = await this.octokit.issues.listForRepo({
        owner,
        repo,
        state: 'open'
      });
      return data;
    } catch (error) {
      console.error('GitHub API Error:', error);
      throw new Error('Failed to fetch issues');
    }
  }

  async getFileContent(owner, repo, path) {
    try {
      await this.initializeOctokit();
      const { data } = await this.octokit.repos.getContent({
        owner,
        repo,
        path
      });
      return Buffer.from(data.content, 'base64').toString();
    } catch (error) {
      console.error('GitHub API Error:', error);
      throw new Error('Failed to fetch file content');
    }
  }
}

export const githubService = new GitHubService();