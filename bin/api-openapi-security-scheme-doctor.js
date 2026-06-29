#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditOpenapiSecuritySchemeDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-openapi-security-scheme-doctor

Audit OpenAPI security scheme docs for securitySchemes, operation security, OAuth flows/scopes, bearer/JWT validation, API key locations, errors, rotation, docs consistency, and CI linting.

Usage:\n  api-openapi-security-scheme-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditOpenapiSecuritySchemeDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-openapi-security-scheme-doctor: ${e.message}`);process.exit(2)}
