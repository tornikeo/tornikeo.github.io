import { createRoot } from "react-dom/client"
import { Bar, BarChart, CartesianGrid, Scatter, ScatterChart, XAxis, YAxis, ZAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

type Provider = "hetzner" | "opencode-go"
type Phase = "short" | "cold" | "warm"

type Benchmark = {
  streaming: {
    summary: { provider: Provider; phase: Phase; median_first_visible_ms: number }[]
    requests: { name: Provider; phase: Phase; firstTextMs: number }[]
  }
  agentic: {
    turns: { provider: Provider; prompt: number; wallMs: number }[]
  }
}

const providers: Provider[] = ["hetzner", "opencode-go"]
const config = {
  hetzner: { label: "Hetzner", color: "var(--benchmark-hetzner)" },
  "opencode-go": { label: "OpenCode Go Plus", color: "var(--benchmark-opencode)" },
} satisfies ChartConfig

const phases: Phase[] = ["warm", "cold", "short"]
const phaseLabels = { short: "Short", cold: "Cold ~10k", warm: "Warm ~10k" }
const promptLabels = ["Build", "Filters + booking", "Mobile + confirm", "Save + cancel"]
const axisTick = { fill: "var(--muted-foreground)" }
const timeTicks = [0.25, 0.5, 1, 2, 5, 10, 20, 40]
const waitForResults = new Map<string, Promise<Benchmark>>()

function StreamingChart({ data }: { data: Benchmark["streaming"] }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-56 w-full" aria-label="Time to first visible text in seconds on a logarithmic scale">
      <ScatterChart margin={{ left: 0, right: 16, top: 8, bottom: 2 }}>
        <CartesianGrid horizontal={false} />
        <XAxis
          type="number"
          dataKey="position"
          name="First visible text"
          ticks={timeTicks.map(Math.log10)}
          domain={[Math.log10(0.20), Math.log10(50)]}
          tickFormatter={(value: number) => String(Number((10 ** value).toPrecision(3)))}
          tick={axisTick}
          tickLine={false}
          axisLine={false}
          minTickGap={10}
        />
        <YAxis
          type="number"
          dataKey="row"
          domain={[-0.5, 2.5]}
          ticks={[0, 1, 2]}
          tickFormatter={(row: number) => phaseLabels[phases[row]]}
          width={78}
          tick={axisTick}
          tickLine={false}
          axisLine={false}
        />
        <ZAxis type="number" dataKey="size" domain={[0, 1]} range={[43, 127]} />
        <ChartTooltip cursor={false} content={({ active, payload }) => (
          <ChartTooltipContent
            active={active}
            payload={payload.slice(0, 1)}
            hideLabel
            formatter={(_value, _name, item) => (
              <div className="grid gap-1">
                <span className="font-medium">{config[item.payload.provider as Provider].label}</span>
                <span>{item.payload.phaseLabel} · {item.payload.kind} · {item.payload.seconds.toFixed(2)} s</span>
              </div>
            )}
          />
        )} />
        {providers.map((provider, index) => {
          const direction = index === 0 ? 1 : -1
          const color = `var(--color-${provider})`
          const shape = index === 0 ? "circle" : "diamond"
          const samples = phases.flatMap((phase, row) =>
            data.requests
              .filter((request) => request.name === provider && request.phase === phase)
              .map((request, index) => ({
                provider, phaseLabel: phaseLabels[phase], kind: "Request", size: 0,
                seconds: request.firstTextMs / 1000,
                position: Math.log10(request.firstTextMs / 1000),
                row: row + direction * (0.20 + index * 0.05),
              })),
          )
          const medians = data.summary.filter((entry) => entry.provider === provider).map((entry) => ({
            provider, phaseLabel: phaseLabels[entry.phase], kind: "Median", size: 1,
            seconds: entry.median_first_visible_ms / 1000,
            position: Math.log10(entry.median_first_visible_ms / 1000),
            row: phases.indexOf(entry.phase),
          }))
          return [
            <Scatter key={`${provider}-requests`} name={config[provider].label} data={samples} shape={shape} fill={color} fillOpacity={0.46} isAnimationActive={false} />,
            <Scatter key={`${provider}-medians`} name={config[provider].label} data={medians} shape={shape} fill={color} stroke="var(--background)" strokeWidth={1.5} isAnimationActive={false} />,
          ]
        })}
      </ScatterChart>
    </ChartContainer>
  )
}

function TurnsChart({ data }: { data: Benchmark["agentic"] }) {
  const turns = promptLabels.map((prompt, index) => ({
    prompt,
    ...Object.fromEntries(
      data.turns
        .filter((turn) => turn.prompt === index + 1)
        .map((turn) => [turn.provider, Math.round(turn.wallMs / 10) / 100]),
    ),
  }))
  return (
    <ChartContainer config={config} className="aspect-auto h-60 w-full" aria-label="Pi elapsed time in seconds for each website prompt">
      <BarChart layout="vertical" data={turns} margin={{ left: 0, right: 16, top: 4, bottom: 2 }} barGap={3}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" ticks={[0, 15, 30, 45, 60]} domain={[0, 60]} tick={axisTick} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="prompt" width={98} tick={axisTick} tickLine={false} axisLine={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent nameKey="dataKey" labelFormatter={(_label, items) => items[0]?.payload.prompt} />} />
        {providers.map((provider) => (
          <Bar key={provider} dataKey={provider} fill={`var(--color-${provider})`} radius={3} maxBarSize={14} isAnimationActive={false} />
        ))}
      </BarChart>
    </ChartContainer>
  )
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
  const chart = benchmarkChart === "streaming"
    ? <StreamingChart data={data.streaming} />
    : <TurnsChart data={data.agentic} />
  element.hidden = false
  createRoot(element).render(chart)
}
