import { useState, useMemo } from "react";
import Form from "./components/Form";
import Expenses from "./components/Expenses";
import Charts from "./components/Charts";

export default function ExpenseTrackerApp() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");

  const categories = ["Food", "Transport", "Shopping", "Bills", "Other"];

  const addExpense = () => {
    if (!title || !amount) return;
    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
    };
    setExpenses([newExpense, ...expenses]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const filteredExpenses = useMemo(() => {
    if (filter === "All") return expenses;
    return expenses.filter((exp) => exp.category === filter);
  }, [expenses, filter]);

  const total = useMemo(() => {
    return filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [filteredExpenses]);

  const chartData = useMemo(() => {
    const data = {};
    expenses.forEach((exp) => {
      data[exp.category] = (data[exp.category] || 0) + exp.amount;
    });
    return Object.keys(data).map((key) => ({ name: key, value: data[key] }));
  }, [expenses]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form Section */}
        <Form title={title} setTitle={setTitle} amount={amount} setAmount={setAmount} category={category} setCategory={setCategory} addExpense={addExpense} categories={categories}/>

        {/* Expense List */}
        <Expenses filteredExpenses={filteredExpenses} deleteExpense={deleteExpense} total={total} setFilter={setFilter} categories={categories}/>

        {/* Chart Section */}
        <Charts chartData={chartData}/>
      </div>
    </div>
  );
}
