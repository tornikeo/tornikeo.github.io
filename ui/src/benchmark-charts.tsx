import { useState } from "react"
import { createRoot } from "react-dom/client"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

type Provider = "hetzner" | "opencode-go"
type Metrics = { seconds: number; cents: number }
type Row = { task: string } & Record<Provider, Metrics>
type Benchmark = { task_comparison: { streaming: Row[]; turns: Row[] } }

const providers: Provider[] = ["hetzner", "opencode-go"]
const config = {
  hetzner: { label: "Hetzner", color: "var(--benchmark-hetzner)" },
  "opencode-go": { label: "OpenCode Go Plus", color: "var(--benchmark-opencode)" },
} satisfies ChartConfig

const axisTick = { fill: "var(--muted-foreground)" }
const waitForResults = new Map<string, Promise<Benchmark>>()

function TaskChart({ rows }: { rows: Row[] }) {
  const [metric, setMetric] = useState<keyof Metrics>("seconds")
  const unit = metric === "seconds" ? "s" : "¢"
  const turns = rows.map(row => ({
    prompt: row.task,
    ...Object.fromEntries(providers.map(provider => [provider, Number(row[provider][metric].toFixed(metric === "seconds" ? 2 : 3))])),
  }))
  return (<>
    <label className="flex flex-wrap items-center gap-2 text-sm font-medium">Compare per task
      <select className="rounded border bg-background p-1" value={metric} onChange={event => setMetric(event.target.value as keyof Metrics)}>
        <option value="seconds">Completion time (seconds)</option>
        <option value="cents">Estimated PAYG price (US cents)</option>
      </select>
    </label>
    <div className="mt-3 flex flex-wrap gap-4 text-sm">{providers.map(provider => (
      <span key={provider}><span aria-hidden="true" style={{ color: config[provider].color }}>■ </span>{config[provider].label}</span>
    ))}</div>
    <ChartContainer config={config} className="aspect-auto h-60 w-full" aria-label={metric === "seconds" ? "Seconds per task" : "US cents per task"}>
      <BarChart layout="vertical" data={turns} margin={{ left: 0, right: 16, top: 4, bottom: 2 }} barGap={3}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" domain={[0, "auto"]} tickFormatter={value => String(value) + unit} tick={axisTick} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="prompt" width={98} tick={axisTick} tickLine={false} axisLine={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent nameKey="dataKey" labelFormatter={(_label, items) => items[0]?.payload.prompt} />} />
        {providers.map((provider) => (
          <Bar key={provider} dataKey={provider} fill={`var(--color-${provider})`} radius={3} maxBarSize={14} isAnimationActive={false} />
        ))}
      </BarChart>
    </ChartContainer>
  </>)
}

export async function mountBenchmarkChart(element: HTMLElement) {
  const { benchmarkChart, benchmarkSource } = element.dataset
  if (!benchmarkSource) return
  let request = waitForResults.get(benchmarkSource)
  if (!request) {
    request = fetch(benchmarkSource).then((response) => {
      if (!response.ok) throw new Error("Benchmark data could not be loaded.")
      return response.json() as Promise<Benchmark>
    })
    waitForResults.set(benchmarkSource, request)
  }
  const data = await request
  const rows = data.task_comparison[benchmarkChart === "streaming" ? "streaming" : "turns"]
  element.hidden = false
  createRoot(element).render(<TaskChart rows={rows} />)
}
