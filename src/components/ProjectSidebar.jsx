import { useRef } from 'react';
import Button from './Button';

export default function ProjectSidebar({ onAddProjectHandle, projects }) {
  const projectIdRef = useRef();
  const handleSelectProject = function () {
    console.log(projectIdRef.current.dataset);
  };

  return (
    <>
      <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">
          Your Projects
        </h2>
        <div>
          <Button onClick={() => onAddProjectHandle(null)}>
            + Add Project
          </Button>
        </div>
        <ul className="mt-8">
          {projects
            ? projects.projects.map(proj => {
                return (
                  <li ref={projectIdRef} key={proj.id} data-projid={proj.id}>
                    <button
                      onClick={handleSelectProject}
                      className="w-full text-left px-2 py-1 m-1 rounded-md text-stone-400 hover:text-stone-200 hover:bg-stone-800"
                    >
                      {proj.title}
                    </button>
                  </li>
                );
              })
            : ''}
        </ul>
      </aside>
    </>
  );
}
