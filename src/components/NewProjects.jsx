import { useRef } from 'react';
import Input from './Input';
import Modal from './Modal';

export default function NewProject({ onAddNewProject, onCancel }) {
  const titleRef = useRef();
  const descRef = useRef();
  const dueRef = useRef();
  const dialog = useRef();

  const handleAdd = function () {
    if (!titleRef.current.value.trim()) {
      return dialog.current.open();
    }
    let titleValue = titleRef.current.value.trim();
    const descValue = descRef.current.value;
    const dueValue = dueRef.current.value;
    // Callback fn that will receive an object to add new project.
    onAddNewProject({
      id: Math.floor(Math.random() * 99999 + 1),
      title: titleValue || null,
      description: descValue || null,
      dueDate: dueValue || null,
    });
    // Clear input field values.
    titleRef.current.value = descRef.current.value = dueRef.current.value = '';
  };

  return (
    <>
      <Modal ref={dialog} btnText={'Close'}>
        <h2 className="text-center text-xl font-bold pb-2">Invalid input ⚠️</h2>
        <p>It seems you forgot to enter the title... 🤔</p>
        <p>Please make sure to provide a valid value for every input field.</p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              onClick={() => onCancel(undefined)}
              className="px-6 py-2 rounded-md text-stone-800 hover:text-stone-950 hover:bg-stone-200"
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
    </>
  );
}
