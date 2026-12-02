"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"



export function ChartBar({devicesFecha}: {devicesFecha: {fecha_asignacion: string | null}[]}) {
  const meses = [
  "Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic",]

const conteo = Array(12).fill(0)

devicesFecha?.forEach((device) => {
  if (!device.fecha_asignacion) return

  const mes = Number(device.fecha_asignacion.slice(5,7)) - 1

  conteo[mes]++
})
const chartData = meses.map((mes, index) => ({
  month: mes,
  dispositivos: conteo[index],
  fill: `var(--chart-${(index % 5) + 1})`,
}))
 const chartConfig: ChartConfig = {}
 chartData.forEach((item, index) => {
    chartConfig[item.month] = {
      label: item.month,
      color: `var(--chart-${(index % 5) + 1})`,
    }
  })
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dispositivos Asignados</CardTitle>
        <CardDescription>2026</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{
              right: 16,
            }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="month"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
              hide
            />
            <XAxis dataKey="dispositivos" type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar dataKey="dispositivos" fill="fill" radius={4}>
              <LabelList
                dataKey="month"
                position="insideLeft"
                offset={8}
                className="fill-(--color-label)"
                fontSize={12}
              />
              <LabelList
                dataKey="dispositivos"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Cada vez un Dispositivo mas <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando los ultimos 6 meses
        </div>
      </CardFooter>
    </Card>
  )
}
