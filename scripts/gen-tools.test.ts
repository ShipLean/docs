import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, copyFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

test('generator includes payload tools and escapes MDX in their descriptions', async () => {
  const root = await mkdtemp(join(tmpdir(), 'shiplean-tool-reference-'));
  try {
    const scripts = join(root, 'scripts');
    const pages = join(root, 'src/content/docs/agents');
    const product = join(root, 'product');
    const tools = join(product, 'src/ShipLean.WebApi/Features/Mcp/Tools/Capture');
    await Promise.all([mkdir(scripts, { recursive: true }), mkdir(pages, { recursive: true }),
      mkdir(tools, { recursive: true }), mkdir(join(product, 'docs'), { recursive: true }),
      mkdir(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads'), { recursive: true })]);
    await copyFile(resolve(import.meta.dirname, 'gen-tools.ts'), join(scripts, 'gen-tools.ts'));
    await writeFile(join(pages, 'tools.mdx'), '{/* GENERATED TOOL REFERENCE START */}\n{/* GENERATED TOOL REFERENCE END */}\n');
    await writeFile(join(product, 'docs/mcp.md'), '`capture_work`');
    await writeFile(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads/McpPayloadTargets.cs'),
      'class McpPayloadTargets { public const string ArgumentDescription = "The payload ID."; }');
    await writeFile(join(tools, 'CaptureTools.cs'), `
      [McpServerTool(Name = "capture_work"), McpScope(McpScopes.Write, PreviewScope = McpScopes.Read), McpPayload]
      [Description("Upload {items: []} with <file>.")]
      public async Task<CallToolResult> Capture([Description(McpPayloadTargets.ArgumentDescription)] string? payload = null) { }
    `);
    execFileSync(process.execPath, [join(scripts, 'gen-tools.ts'), `--product-dir=${product}`]);
    const page = await readFile(join(pages, 'tools.mdx'), 'utf8');
    assert.match(page, /#### `capture_work`/);
    assert.match(page, /&#123;items: \[\]&#125; with &lt;file&gt;/);
    assert.match(page, /A preview call uses read scope/);
    assert.match(page, /`payload` \(optional\): The payload ID/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('generator groups the Inspection tools and says they need Inspection', async () => {
  const root = await mkdtemp(join(tmpdir(), 'shiplean-tool-reference-'));
  try {
    const scripts = join(root, 'scripts');
    const pages = join(root, 'src/content/docs/agents');
    const product = join(root, 'product');
    const tools = join(product, 'src/ShipLean.WebApi/Features/Mcp/Tools/Inspection');
    await Promise.all([mkdir(scripts, { recursive: true }), mkdir(pages, { recursive: true }),
      mkdir(tools, { recursive: true }), mkdir(join(product, 'docs'), { recursive: true }),
      mkdir(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads'), { recursive: true })]);
    await copyFile(resolve(import.meta.dirname, 'gen-tools.ts'), join(scripts, 'gen-tools.ts'));
    await writeFile(join(pages, 'tools.mdx'), '{/* GENERATED TOOL REFERENCE START */}\n{/* GENERATED TOOL REFERENCE END */}\n');
    await writeFile(join(product, 'docs/mcp.md'), '`list_runs`');
    await writeFile(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads/McpPayloadTargets.cs'), 'class McpPayloadTargets { }');
    await writeFile(join(tools, 'InspectionTools.cs'), `
      [McpServerTool(Name = "list_runs"), McpScope(McpScopes.Read)]
      [Description("List the runs.")]
      public async Task<CallToolResult> ListRunsAsync([Description("The key.")] string item) { }
    `);
    execFileSync(process.execPath, [join(scripts, 'gen-tools.ts'), `--product-dir=${product}`]);
    const page = await readFile(join(pages, 'tools.mdx'), 'utf8');
    assert.match(page, /### Agent runs/);
    assert.match(page, /listed only when \[Inspection is turned on\]\(\/inspection\/overview\/\)/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('generator groups the agent session and Inspection metrics tools by their own headings', async () => {
  const root = await mkdtemp(join(tmpdir(), 'shiplean-tool-reference-'));
  try {
    const scripts = join(root, 'scripts');
    const pages = join(root, 'src/content/docs/agents');
    const product = join(root, 'product');
    const base = join(product, 'src/ShipLean.WebApi/Features/Mcp/Tools');
    await Promise.all([mkdir(scripts, { recursive: true }), mkdir(pages, { recursive: true }),
      mkdir(join(base, 'Agents'), { recursive: true }), mkdir(join(base, 'InspectionMetrics'), { recursive: true }),
      mkdir(join(product, 'docs'), { recursive: true }),
      mkdir(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads'), { recursive: true })]);
    await copyFile(resolve(import.meta.dirname, 'gen-tools.ts'), join(scripts, 'gen-tools.ts'));
    await writeFile(join(pages, 'tools.mdx'), '{/* GENERATED TOOL REFERENCE START */}\n{/* GENERATED TOOL REFERENCE END */}\n');
    await writeFile(join(product, 'docs/mcp.md'), '`get_agent_session` `inspection_metrics`');
    await writeFile(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads/McpPayloadTargets.cs'), 'class McpPayloadTargets { }');
    await writeFile(join(base, 'Agents/GetAgentSessionTool.cs'), `
      [McpServerTool(Name = "get_agent_session"), McpScope(McpScopes.Read)]
      [Description("One session.")]
      public async Task<CallToolResult> GetAsync([Description("The id.")] string? session = null) { }
    `);
    await writeFile(join(base, 'InspectionMetrics/InspectionMetricsTools.cs'), `
      [McpServerTool(Name = "inspection_metrics"), McpScope(McpScopes.Read)]
      [Description("Lead time.")]
      public async Task<CallToolResult> MetricsAsync([Description("The key.")] string? project = null) { }
    `);
    execFileSync(process.execPath, [join(scripts, 'gen-tools.ts'), `--product-dir=${product}`]);
    const page = await readFile(join(pages, 'tools.mdx'), 'utf8');
    assert.match(page, /### Agent sessions\n\n#### `get_agent_session`/);
    assert.match(page, /### Inspection metrics\n\n#### `inspection_metrics`/);
    assert.doesNotMatch(page, /### Other/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('generator puts Meetings, Prompts and Retros/Analysis tools in named groups, not Other', async () => {
  const root = await mkdtemp(join(tmpdir(), 'shiplean-tool-reference-'));
  try {
    const scripts = join(root, 'scripts');
    const pages = join(root, 'src/content/docs/agents');
    const product = join(root, 'product');
    const base = join(product, 'src/ShipLean.WebApi/Features/Mcp/Tools');
    await Promise.all([mkdir(scripts, { recursive: true }), mkdir(pages, { recursive: true }),
      mkdir(join(base, 'Meetings'), { recursive: true }), mkdir(join(base, 'Prompts'), { recursive: true }),
      mkdir(join(base, 'Retros/Analysis'), { recursive: true }), mkdir(join(product, 'docs'), { recursive: true }),
      mkdir(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads'), { recursive: true })]);
    await copyFile(resolve(import.meta.dirname, 'gen-tools.ts'), join(scripts, 'gen-tools.ts'));
    await writeFile(join(pages, 'tools.mdx'), '{/* GENERATED TOOL REFERENCE START */}\n{/* GENERATED TOOL REFERENCE END */}\n');
    await writeFile(join(product, 'docs/mcp.md'), '`list_meetings` `prompts` `get_retro_analysis`');
    await writeFile(join(product, 'src/ShipLean.WebApi/Features/Mcp/Payloads/McpPayloadTargets.cs'), 'class McpPayloadTargets { }');
    await writeFile(join(base, 'Meetings/MeetingTools.cs'), `
      [McpServerTool(Name = "list_meetings"), McpScope(McpScopes.Read)]
      [Description("Meetings.")]
      public async Task<CallToolResult> ListAsync([Description("The key.")] string? project = null) { }
    `);
    await writeFile(join(base, 'Prompts/PromptTools.cs'), `
      [McpServerTool(Name = "prompts"), McpScope(McpScopes.Read)]
      [Description("Prompts.")]
      public async Task<CallToolResult> PromptsAsync([Description("The key.")] string? project = null) { }
    `);
    await writeFile(join(base, 'Retros/Analysis/AnalysisTools.cs'), `
      [McpServerTool(Name = "get_retro_analysis"), McpScope(McpScopes.Read)]
      [Description("Analysis.")]
      public async Task<CallToolResult> GetAsync([Description("The key.")] string? project = null) { }
    `);
    execFileSync(process.execPath, [join(scripts, 'gen-tools.ts'), `--product-dir=${product}`]);
    const page = await readFile(join(pages, 'tools.mdx'), 'utf8');
    assert.match(page, /### Meetings\n\n#### `list_meetings`/);
    assert.match(page, /### Ways of working\n\n#### `prompts`/);
    assert.match(page, /### Retrospectives\n\n#### `get_retro_analysis`/);
    assert.doesNotMatch(page, /### Other/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
