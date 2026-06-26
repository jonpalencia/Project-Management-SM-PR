import React, { useState, useRef } from 'react';

import NoProjectSelected from './components/NoProjectSelected';
import ProjectSidebar from './components/ProjectSidebar';
import NewProject from './components/NewProjects';
import SelectedProject from './components/SelectedProject';

function App() {
  const initialState = {
    currentProjectStatus: undefined,
    projects: [],
    currentProject: null,
  };
  const [projectState, setProjectState] = useState(initialState);

  const handleCurrentProjectStatus = function (status) {
    setProjectState(prevState => {
      return {
        ...prevState,
        currentProjectStatus: status,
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

  // const handleFindProject = function (id) {
  //   handleCurrentProjectStatus(id);
  // };

  const handleDeleteProject = function (id) {
    setProjectState(prevState => {
      return {
        ...prevState,
        currentProjectStatus: null,
        projects: [...prevState.projects.filter(proj => proj.id !== id)],
      };
    });
  };

  let content = (
    <SelectedProject
      projects={projectState.projects}
      currentProjId={projectState.currentProjectStatus}
      onDelete={handleDeleteProject}
    />
  );
  if (projectState.currentProjectStatus === undefined) {
    content = (
      <NoProjectSelected onAddProjectHandle={handleCurrentProjectStatus} />
    );
  }
  if (projectState.currentProjectStatus === null) {
    content = (
      <NewProject
        onAddNewProject={handleAddNewProject}
        onCancel={handleCurrentProjectStatus}
      />
    );
  }

  return (
    <>
      <main className="h-screen my-8 flex gap-8">
        <ProjectSidebar
          onAddProjectHandle={handleCurrentProjectStatus}
          projects={projectState}
          // onFindProject={handleFindProject}
          onFindProject={handleCurrentProjectStatus}
        />
        {content}
      </main>
    </>
  );
}

export default App;
