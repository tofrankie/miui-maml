#!/usr/bin/env node
import { Command } from 'commander'
import { dev } from './commands/dev'

const program = new Command()

program.name('maml').description('HTML to MAML converter').version('0.1.0')

program
  .command('dev')
  .description('Start dev server with live preview')
  .argument('[dir]', 'Project directory', '.')
  .option('-p, --port <port>', 'Dev server port', '3000')
  .option('-f, --file <file>', 'HTML file to preview', 'index.html')
  .action(dev)

program.parse()
