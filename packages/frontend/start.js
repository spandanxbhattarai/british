#!/usr/bin/env node
const { spawn } = require('child_process');
const proc = spawn('npx', ['vite'], { stdio: 'inherit' });
proc.on('close', code => process.exit(code));
