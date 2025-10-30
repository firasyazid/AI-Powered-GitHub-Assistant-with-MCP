import readline from 'readline';
import axios from 'axios';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, answer => resolve(answer.trim())));
}

async function main() {
  console.log('Welcome to MCP GitHub Assistant CLI');
  const action = await ask('Choose action: [1] Analyze Issues, [2] Review File: ');

  const owner = await ask('Enter repository owner: ');
  const repo = await ask('Enter repository name: ');

  if (action === '1') {
    // Analyze issues
    try {
      const res = await axios.get(`http://localhost:3000/api/github/${owner}/${repo}/issues`);
      console.log('\n--- Issue Analysis ---');
      res.data.data.forEach(issue => {
        console.log(`\n#${issue.number}: ${issue.title}`);
        console.log(issue.analysis);
        console.log('URL:', issue.url);
      });
    } catch (err) {
      console.error('Error:', err.response?.data?.error || err.message);
    }
  } else if (action === '2') {
    // Review file
    const path = await ask('Enter file path in repo (e.g. src/index.js): ');
    try {
      const res = await axios.get(`http://localhost:3000/api/review/${owner}/${repo}/file?path=${encodeURIComponent(path)}`);
      console.log('\n--- Code Review ---');
      console.log('File:', res.data.data.file);
      console.log(res.data.data.review);
    } catch (err) {
      console.error('Error:', err.response?.data?.error || err.message);
    }
  } else {
    console.log('Invalid action.');
  }
  rl.close();
}

main();
