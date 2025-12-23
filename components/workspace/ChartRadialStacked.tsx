"use client";
import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

export const description = "A radial chart with stacked sections";

const chartData = [
  { month: "january", completed: 15, pending: 35, upcoming: 12 },
];

const chartConfig = {
  completed: {
    label: "Completed",
    color: "var(--color-info-500)",
  },
  pending: {
    label: "Pending",
    color: "var(--color-warning-500)",
  },
  upcoming: {
    label: "Upcoming",
    color: "var(--color-error-500)",
  },
} satisfies ChartConfig;

export function ChartRadialStacked({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const totalTasks =
    chartData[0].completed + chartData[0].pending + chartData[0].upcoming;

  const totalTasksCompleted = (chartData[0].completed / totalTasks) * 100;

  return (
    <Card className="flex flex-col flex-1 ">
      <CardHeader className="items-center pb-0">
        <CardTitle className="flex justify-between items-center">
          <span>{title}</span>
          {children}
        </CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 items-center ">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-[250px]"
        >
          <RadialBarChart
            data={chartData}
            endAngle={180}
            innerRadius={80}
            outerRadius={130}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <ChartLegend content={<ChartLegendContent />} />

            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 16}
                          className="fill-foreground text-2xl text-info-500! font-bold"
                        >
                          {Math.round(totalTasksCompleted)}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 4}
                          className="fill-muted-foreground"
                        >
                          Completed
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
            <RadialBar
              dataKey="completed"
              stackId="a"
              cornerRadius={5}
              fill="var(--color-info-500)"
              className="stroke-transparent stroke-2"
            />
            <RadialBar
              dataKey="pending"
              fill="var(--color-warning-500)"
              stackId="a"
              cornerRadius={5}
              className="stroke-transparent stroke-2"
            />
            <RadialBar
              dataKey="upcoming"
              fill="var(--color-error-500)"
              stackId="a"
              cornerRadius={5}
              className="stroke-transparent stroke-2"
            />
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex justify-between text-sm">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-medium">{totalTasks}</span>
          <span>Total Tasks</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-medium text-info-500">
            {chartData[0].completed}
          </span>
          <span>Completed</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-medium text-warning-500">
            {chartData[0].pending}
          </span>
          <span>Pending</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-medium text-error-500">
            {chartData[0].upcoming}
          </span>
          <span>Upcoming</span>
        </div>
      </CardFooter>
    </Card>
  );
}
