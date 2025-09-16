import React, { useState } from "react";
import { MoreVertical } from "lucide-react";

const TaskCard = ({ task, moveTask }) => {
  const [dropDown, setDropDown] = useState(false);

  const handleStatus = (s) => () => {
    moveTask(task.id, s);
    setDropDown(false);
  };

  const statusAll = ["todo", "progress", "review", "done"];

  const getStatusColor = (status) => {
    switch (status) {
      case "todo":
        return "text-gray-500 bg-gray-100";
      case "progress":
        return "text-[#4A89DC] bg-[#E8F1FC]";
      case "review":
        return "text-gray-500 bg-gray-100";
      case "done":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-500 bg-gray-100";
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 relative">
      <h3 className="font-semibold text-base text-[#434A54]">{task.title}</h3>
      <p className="text-[#6C7A89] text-sm mt-1">{task.description}</p>
      
      <div className="flex items-center gap-2 mt-3">
        <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
          {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
        </div>
      </div>

      <div className="absolute top-2 right-2">
        <button
          onClick={() => setDropDown(!dropDown)}
          className="text-[#6C7A89] hover:text-[#434A54] focus:outline-none p-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          <MoreVertical size={20} />
        </button>

        {dropDown && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E6E9EE] rounded-md shadow-lg z-10 overflow-hidden">
            {statusAll.map((s) => (
              <button
                key={s}
                onClick={handleStatus(s)}
                className={`
                  block w-full text-left px-4 py-2 text-sm transition-colors
                  hover:bg-gray-100
                  ${task.status === s ? 'bg-gray-100 font-semibold text-[#434A54]' : 'text-[#434A54]'}
                `}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
