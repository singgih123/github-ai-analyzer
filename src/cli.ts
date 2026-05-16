#!/usr/bin/env node

import { Command } from 'commander';
import { config } from 'dotenv';
import { GitHubAnalyzer } from './analyzer';
import chalk from 'chalk';

config();

const program = new Command();

program
  .name('github-ai-analyzer')
  .description('AI-powered GitHub repository analyzer')
  .version('1.0.0');

program
  .command('analyze')
  .description('Analyze a GitHub repository')
  .argument('<repo-url>', 'GitHub repository URL (e.g., https://github.com/owner/repo)')
  .action(async (repoUrl: string) => {
    try {
      // Parse GitHub URL
      const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/);
      if (!match) {
        console.error(chalk.red('❌ Invalid GitHub URL'));
        process.exit(1);
      }

      const [, owner, repo] = match;
      const repoName = repo.replace(/\.git$/, '');

      // Check environment variables
      const githubToken = process.env.GITHUB_TOKEN;
      const aiApiKey = process.env.AI_API_KEY || 'demo-key';

      if (!githubToken) {
        console.error(chalk.red('❌ GITHUB_TOKEN not found in environment'));
        console.log(chalk.yellow('Set it with: export GITHUB_TOKEN=your_token'));
        process.exit(1);
      }

      // Run analysis
      const analyzer = new GitHubAnalyzer(githubToken, aiApiKey);
      const analysis = await analyzer.analyzeRepository(owner, repoName);
      
      // Display results
      console.log(analyzer.formatOutput(analysis));
      
      console.log(chalk.green('\n✨ Analysis complete!'));
    } catch (error: any) {
      console.error(chalk.red(`❌ Error: ${error.message}`));
      process.exit(1);
    }
  });

program.parse();
