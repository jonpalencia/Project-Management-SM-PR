export default function SelectedProject({ projects, currentProjId, onDelete }) {
  const currentProject = projects.find(proj => proj.id === currentProjId);
  const formattedDate = new Date(currentProject.dueDate).toLocaleDateString(
    navigator.language,
    {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    },
  );

  console.log(currentProject.id);

  return (
    <>
      <div className="w-[35rem] mt-16">
        <header className="pb-4 mb-4 border-b-2 border-stone-300">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-stone-600 mb-2">
              {currentProject.title}
            </h1>
            <button
              onClick={() => onDelete(currentProject.id)}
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
        TASKS
      </div>
    </>
  );
}
