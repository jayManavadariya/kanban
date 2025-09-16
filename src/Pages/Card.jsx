import React, { useState } from "react";
import TaskCard from "../components/TaskCard";
import { Plus } from "lucide-react";

const Card = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
  });
  const [tasks, setTasks] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.title.trim() !== "") {
      const newTask = {
        id: Date.now(),
        title: input.title,
        description: input.description,
        status: "todo",
      };
      setTasks([...tasks, newTask]);
      setInput({ title: "", description: "" });
    }
  };

  const moveTask = (taskId, newStatus) => {
    setTasks(
      tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const Column = ({ title, status, color }) => (
    <div className={`flex-1 p-4 rounded-xl shadow-md ${color} text-gray-800`}>
      <h2 className="font-semibold text-lg mb-4">{title}</h2>
      <div className="space-y-4">
        {tasks
          .filter((task) => task.status === status)
          .map((task) => (
            <TaskCard key={task.id} task={task} moveTask={moveTask} />
          ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F8FC] p-8 text-[#434A54]">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row justify-center gap-4 mb-12">
        <input
          type="text"
          name="title"
          value={input.title}
          onChange={handleChange}
          placeholder="Task Title"
          className="border border-[#96A8B4] rounded-lg p-3 text-[#434A54] focus:outline-none focus:ring-2 focus:ring-[#4A89DC] transition-colors flex-1"
        />
        <input
          type="text"
          name="description"
          value={input.description}
          onChange={handleChange}
          placeholder="Task Description"
          className="border border-[#96A8B4] rounded-lg p-3 text-[#434A54] focus:outline-none focus:ring-2 focus:ring-[#4A89DC] transition-colors flex-1"
        />
        <button
          type="submit"
          className="bg-[#4A89DC] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#3B72C2] transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <Plus size={20} /> Create Task
        </button>
      </form>

      <div className="flex flex-col md:flex-row justify-around gap-6 mt-10">
        <Column title="Todo" status="todo" color="bg-[#F5F7FA]" />
        <Column title="In Progress" status="progress" color="bg-[#E6E9EE]" />
        <Column title="Review" status="review" color="bg-[#D6D9E0]" />
        <Column title="Done" status="done" color="bg-[#D0D3D9]" />
      </div>
    </div>
  );
};

export default Card;
