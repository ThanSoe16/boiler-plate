"use client"

import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { DatePickerWithRange } from "@/components/ui/date-picker-with-range"
import { useState } from "react"
import { DateRange } from "react-day-picker"
import { Flex } from "@radix-ui/themes"

const chartData = [
  { date: "2025-01-01", users: 186 },
  { date: "2025-01-02", users: 305 },
  { date: "2025-01-03", users: 237 },
  { date: "2025-01-04", users: 73 },
  { date: "2025-01-05", users: 209 },
]

const chartConfig = {
  users: {
    label: "Users",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const UserChart: React.FC = () => {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(2025, 0, 1),
    to: new Date(2025, 0, 5),
  })

  const handleDateRangeChange = (newRange: DateRange | undefined) => {
    console.log("UserChart onChange", newRange);
    setDateRange(newRange);
  };

  return (
    <Card>
      <CardHeader>
        <Flex  className="w-full items-center justify-between">
          <CardTitle>User Report</CardTitle>
          <DatePickerWithRange
            className="w-auto"
            value={dateRange}
            onChange={handleDateRangeChange}
          />
        </Flex>

      </CardHeader>
      <CardContent className="!pl-0">
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              right: 32,
              top: 12,
              bottom: 0
            }}
          >
            <CartesianGrid
              horizontal={true}
              vertical={false}
              strokeDasharray="4"
              stroke="rgb(156 163 175)"
              strokeOpacity={1}
            />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={0}
            // tickFormatter={(value) => {
            //   const date = new Date(value);
            //   return date.toLocaleDateString('default', { month: 'short' });
            // }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.toString()}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Line
              dataKey="users"
              type="linear"
              stroke="var(--color-users)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default UserChart;