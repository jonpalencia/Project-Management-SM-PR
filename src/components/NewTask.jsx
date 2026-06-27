import { useRef } from 'react';

export default function NewTask({ onAddTask, currId }) {
  const inputTaskRef = useRef();

  const handleClick = function () {
    if (!inputTaskRef.current.value.trim()) return;
    const taskValue = inputTaskRef.current.value.trim();
    onAddTask({
      taskId: Math.floor(Math.random() * 999 + 1),
      taskProjId: currId.id,
      task: taskValue,
    });
    inputTaskRef.current.value = '';
  };

  return (
    <div className="flex items-center gap-4">
      <input
        ref={inputTaskRef}
        className="w-65 bg-stone-200 px-4 py-1 rounded-sm"
        type="text"
      />
      <button
        className="text-stone-700 hover:text-stone-950"
        onClick={handleClick}
      >
        Add Task +
      </button>
    </div>
  );
}
