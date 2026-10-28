import apps from './playground-apps.json';
import curated from './playground-curated.json';

export interface PlaygroundApp { id?: number; name: string; logo?: string; endpoint?: string; docs?: string; kind?: string }

// Editorial prominence order, not measured usage statistics.
const featured: PlaygroundApp[] = [
  { name: 'GitHub', endpoint: 'https://api.githubcopilot.com/mcp/', docs: 'https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md' },
  { name: 'Slack', endpoint: 'https://mcp.slack.com/mcp', docs: 'https://docs.slack.dev/ai/slack-mcp-server/developing/' },
  { name: 'Notion', endpoint: 'https://mcp.notion.com/mcp', docs: 'https://developers.notion.com/guides/mcp/build-mcp-client' },
  { name: 'Figma', endpoint: 'https://mcp.figma.com/mcp', docs: 'https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/' },
  { name: 'Stripe', endpoint: 'https://mcp.stripe.com', docs: 'https://docs.stripe.com/mcp' },
  { name: 'PayPal', endpoint: 'https://mcp.paypal.com/http', docs: 'https://developer.paypal.com/ai-tools/mcp-server' },
  { name: 'Vercel', endpoint: 'https://mcp.vercel.com', docs: 'https://vercel.com/docs/agent-resources/vercel-mcp' },
  { name: 'Supabase', endpoint: 'https://mcp.supabase.com/mcp', docs: 'https://supabase.com/docs/guides/ai-tools/mcp' },
  { name: 'HubSpot', endpoint: 'https://mcp.hubspot.com', docs: 'https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server' },
  { name: 'Airtable', endpoint: 'https://mcp.airtable.com/mcp', docs: 'https://airtable.com/developers/agents/mcp/other' },
  { name: 'Wix', endpoint: 'https://mcp.wix.com/mcp', docs: 'https://www.wix.com/studio/developers/mcp-server' },
  { name: 'WordPress.com', logo: '/images/app-logos/wordpress.svg', endpoint: 'https://public-api.wordpress.com/wpcom/v2/mcp/v1', docs: 'https://developer.wordpress.com/docs/mcp/' },
  { name: 'Webflow', endpoint: 'https://mcp.webflow.com/mcp', docs: 'https://help.webflow.com/hc/en-us/articles/52536616701971-Connect-your-AI-tools-to-the-Webflow-MCP-server' },
  { name: 'Netlify', endpoint: 'https://netlify-mcp.netlify.app/mcp', docs: 'https://docs.netlify.com/build/build-with-ai/netlify-mcp-server' },
  { name: 'Intercom', endpoint: 'https://mcp.intercom.com/mcp', docs: 'https://developers.intercom.com/docs/guides/mcp' },
  { name: 'Context7', endpoint: 'https://mcp.context7.com/mcp', docs: 'https://github.com/upstash/context7/blob/master/docs/resources/all-clients.mdx' },
  { name: 'Tavily AI', endpoint: 'https://mcp.tavily.com/mcp/', docs: 'https://docs.tavily.com/documentation/mcp' },
];

const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');
const featuredNames = new Set(featured.map(app => normalize(app.name)));
export const playgroundApps: PlaygroundApp[] = [
  ...curated,
  ...apps.filter(app => !new Set(curated.map(row => normalize(row.name))).has(normalize(app.name)) && !featuredNames.has(normalize(app.name))).sort((a,b) => a.name.localeCompare(b.name)),
];