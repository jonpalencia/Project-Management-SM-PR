import NewTask from './NewTask';

export default function Tasks(props) {
  const { projectState, currProjectId, onAdd, onDeleteTask } = props;
  const findTaskProject = projectState.tasks.filter(
    task => task.taskProjId === currProjectId.id,
  );

  const renderTaskList =
    findTaskProject.length >= 1 ? (
      <ul className="p-4 mt-8 bg-stone-100 rounded-md">
        {findTaskProject.map(task => (
          <li key={task.taskId} className="flex justify-between my-4">
            <span>{task.task}</span>
            <button
              className="text-stone-700 hover:text-red-500"
              onClick={() => onDeleteTask(task.taskId)}
            >
              Clear
            </button>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-stone-800 my-4">
        This project does not have any tasks yet.
      </p>
    );

  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-700 mb-4">Task</h2>
      <NewTask onAddTask={onAdd} currId={currProjectId} />
      {renderTaskList}
    </section>
  );
}
