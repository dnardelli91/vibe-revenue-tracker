#!/usr/bin/env node

import inquirer from 'inquirer';
import { getRevenueEntries, getTotalRevenue, getRevenueBySource, getTrend } from './db.js';

async function dashboard() {
  const entries = getRevenueEntries();
  const total = getTotalRevenue();
  const bySource = getRevenueBySource();
  const trend = getTrend();

  console.log('\n📊 VIBE REVENUE DASHBOARD\n' + '─'.repeat(40));

  if (entries.length === 0) {
    console.log('No revenue tracked yet. Run `vibe-revenue add` to get started.\n');
    return;
  }

  console.log(`💰 Total Revenue:  $${total.toFixed(2)}\n`);
  console.log('📦 By Source:');
  for (const [source, amount] of Object.entries(bySource)) {
    console.log(`   ${source}: $${amount.toFixed(2)}`);
  }

  console.log('\n📈 Trend (last 7 days):');
  for (const day of trend) {
    console.log(`   ${day.date}: $${day.total.toFixed(2)}`);
  }

  console.log('\n');
}

dashboard();
