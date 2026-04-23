import { Command } from 'commander';
import inquirer from 'inquirer';
import { addRevenue, listEntries, closeDb } from './db.js';
import { dashboard } from './dashboard.js';
import { listSources } from './list.js';

const program = new Command();

program
  .name('vibe-revenue')
  .description('Track revenue from vibe-coded products')
  .version('1.0.0');

program
  .command('add')
  .description('Add a new revenue entry')
  .option('-a, --amount <value>', 'Revenue amount in USD')
  .option('-s, --source <value>', 'Revenue source (e.g. Gumroad, LemonSqueezy)')
  .option('-n, --note <value>', 'Optional note')
  .action(async (options) => {
    if (!options.amount || !options.source) {
      const prompt = inquirer.createPromptModule();
      const answers = await prompt([
        {
          type: 'input',
          name: 'amount',
          message: 'Revenue amount (USD):',
          validate: (v) => !isNaN(parseFloat(v)) || 'Enter a valid number',
        },
        {
          type: 'input',
          name: 'source',
          message: 'Revenue source (e.g. Gumroad, LemonSqueezy):',
        },
        {
          type: 'input',
          name: 'note',
          message: 'Note (optional):',
        },
      ]);
      options = { ...options, ...answers };
    }

    addRevenue({
      amount: parseFloat(options.amount),
      source: options.source,
      note: options.note,
    });
    console.log(`✅ Revenue added: $${options.amount} from ${options.source}`);
    closeDb();
  });

program
  .command('list')
  .description('List all revenue entries')
  .option('-s, --source <value>', 'Filter by source')
  .action((options) => {
    const entries = listEntries(options);
    if (entries.length === 0) {
      console.log('No entries found.');
      return;
    }
    console.log('\n📋 Revenue Entries\n' + '─'.repeat(50));
    for (const e of entries) {
      const d = new Date(e.date).toLocaleDateString();
      console.log(`  ${d}  $${e.amount.toFixed(2)}  [${e.source}]${e.note ? ` — ${e.note}` : ''}`);
    }
    console.log('');
    closeDb();
  });

program
  .command('dashboard')
  .description('Show revenue dashboard')
  .action(() => {
    dashboard();
    closeDb();
  });

program.parse();
