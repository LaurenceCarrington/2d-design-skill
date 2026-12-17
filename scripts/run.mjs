// Command line entry point for the local recipe compiler and native project reader.
import { cli } from './project.mjs';
try {
  cli(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
