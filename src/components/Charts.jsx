import { Card, CardContent } from "./ui/card";
import { Cell } from "recharts";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";

const Charts = ( {chartData } ) => {
    const COLORS = ["#4f46e5", "#16a34a", "#f59e0b", "#ef4444", "#0ea5e9"];

    return (
        <Card className="rounded-2xl shadow-md col-span-1 md:col-span-3">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Spending Breakdown</h2>
            <div className="w-full h-80">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={120}
                    label
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
    )
};

export default Charts;