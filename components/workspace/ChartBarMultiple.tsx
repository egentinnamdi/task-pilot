"use client";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "A multiple bar chart";

const chartData = [
  { month: "January", tasks: 100, desktop: 186, mobile: 80 },
  { month: "February", tasks: 140, desktop: 305, mobile: 200 },
  { month: "March", tasks: 180, desktop: 237, mobile: 120 },
  { month: "April", tasks: 220, desktop: 73, mobile: 190 },
  { month: "May", tasks: 260, desktop: 209, mobile: 130 },
  { month: "June", tasks: 300, desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Support",
    color: "var(--color-primary-500)",
  },
  mobile: {
    label: "Development",
    color: "var(--color-warning-500)",
  },
} satisfies ChartConfig;

export function ChartBarMultiple({ title }: { title: string }) {
  return (
    <Card className="inline-block border-none">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer className="h-96 min-w-96" config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              dataKey="tasks"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              //   tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <ChartLegend content={<ChartLegendContent />} />

            <Bar
              dataKey="desktop"
              fill="var(--color-desktop)"
              radius={4}
              className="w-10!"
            />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
