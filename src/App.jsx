import React, { useState, useRef } from 'react';

import NoProjectSelected from './components/NoProjectSelected';
import ProjectSidebar from './components/ProjectSidebar';
import NewProject from './components/NewProjects';

function App() {
  const initialState = {
    currentProjectStatus: undefined,
    projects: [],
  };
  const [projectState, setProjectState] = useState(initialState);

  const handleStartProject = function () {
    setProjectState(prevState => {
      return {
        ...prevState,
        currentProjectStatus: null,
      };
    });
  };

  const handleAddNewProject = function (newProj) {
    setProjectState(prevState => {
      return {
        ...prevState,
        projects: [...prevState.projects, newProj],
      };
    });
  };

  console.log(projectState);

  let content;
  if (projectState.currentProjectStatus === undefined) {
    content = <NoProjectSelected onAddProjectHandle={handleStartProject} />;
  }
  if (projectState.currentProjectStatus === null) {
    content = <NewProject onAddNewProject={handleAddNewProject} />;
  }

  return (
    <>
      <main className="h-screen my-8 flex gap-8">
        <ProjectSidebar
          onAddProjectHandle={handleStartProject}
          projects={projectState}
        />
        {content}
      </main>
    </>
  );
}

export default App;
