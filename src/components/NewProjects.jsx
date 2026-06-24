import { useRef } from 'react';
import Input from './Input';

export default function NewProject({ onAddNewProject, onCancel }) {
  const titleRef = useRef();
  const descRef = useRef();
  const dueRef = useRef();

  const handleAdd = function () {
    onAddNewProject({
      id: Math.floor(Math.random() * 99999 + 1),
      title: titleRef.current.value || null,
      description: descRef.current.value || null,
      dueDate: dueRef.current.value || null,
    });
  };

  return (
    <div className="w-[35rem] mt-16">
      <menu className="flex items-center justify-end gap-4 my-4">
        <li>
          <button
            onClick={() => onCancel(undefined)}
            className="text-stone-800 hover:text-stone-950"
          >
            Cancel
          </button>
        </li>
        <li>
          <button
            onClick={handleAdd}
            className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
          >
            Save
          </button>
        </li>
      </menu>
      <div>
        <Input ref={titleRef} label={'Title'} type="text" />
        <Input ref={descRef} label={'Description'} isTextArea />
        <Input ref={dueRef} label={'Due Date'} type="date" />
      </div>
    </div>
  );
}
