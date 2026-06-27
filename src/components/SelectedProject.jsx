import { useRef } from 'react';
import Tasks from './Tasks';
import Modal from './Modal';

export default function SelectedProject(props) {
  const { onProjectState, currentProjId, onDelete, onAddTask, onDeleteTask } =
    props;
  const dialog = useRef();
  const currentProject = onProjectState.projects.find(
    proj => proj.id === currentProjId,
  );
  const formattedDate = new Date(currentProject.dueDate).toLocaleDateString(
    navigator.language,
    {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    },
  );

  const handleDelete = function () {
    onDelete(currentProject.id);
  };

  return (
    <>
      <div className="w-[35rem] mt-16">
        <header className="pb-4 mb-4 border-b-2 border-stone-300">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-stone-600 mb-2">
              {currentProject.title}
            </h1>
            <button
              onClick={handleDelete}
              className="text-stone-600 hover:text-stone-950"
            >
              Delete
            </button>
          </div>
          <p className="mb-4 text-stone-400">{formattedDate}</p>
          <p className="whitespace-pre-wrap text-stone-600">
            {currentProject.description}
          </p>
        </header>
        <Tasks
          projectState={onProjectState}
          currProjectId={currentProject}
          onAdd={onAddTask}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </>
  );
}
