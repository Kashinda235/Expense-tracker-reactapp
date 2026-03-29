import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "./ui/select";
import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";

const Expenses = ({ filteredExpenses, deleteExpense, total, setFilter, categories}) => {
    return (
        <Card className="rounded-2xl shadow-md col-span-2">
            <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Expenses</h2>
                <Select onValueChange={setFilter} defaultValue="All">
                    <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                        {cat}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                </div>

                <div className="space-y-3 max-h-72 overflow-y-auto">
                {filteredExpenses.map((exp) => (
                    <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm"
                    >
                    <div>
                        <p className="font-medium">{exp.title}</p>
                        <p className="text-sm text-gray-500">{exp.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="font-semibold">${exp.amount.toFixed(2)}</span>
                        <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteExpense(exp.id)}
                        >
                        <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                    </div>
                    </motion.div>
                ))}
                {filteredExpenses.length === 0 && (
                    <p className="text-gray-500 text-sm">No expenses yet.</p>
                )}
                </div>

                <div className="pt-4 border-t flex justify-between font-semibold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
                </div>
            </CardContent>
            </Card>
        )
};

export default Expenses;