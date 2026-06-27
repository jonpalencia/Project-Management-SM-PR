import React, { useState, useRef } from 'react';

import NoProjectSelected from './components/NoProjectSelected';
import ProjectSidebar from './components/ProjectSidebar';
import NewProject from './components/NewProjects';
import SelectedProject from './components/SelectedProject';

function App() {
  const initialState = {
    currentProjectStatus: undefined,
    projects: [],
    tasks: [],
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

  const handleDeleteProject = function (id) {
    setProjectState(prevState => {
      return {
        ...prevState,
        currentProjectStatus: null,
        projects: [...prevState.projects.filter(proj => proj.id !== id)],
        tasks: [...prevState.tasks.filter(task => task.taskProjId !== id)],
      };
    });
  };

  const handleAddTask = function (newTask) {
    setProjectState(prevState => {
      return {
        ...prevState,
        tasks: [...prevState.tasks, newTask],
      };
    });
  };

  const handleDeleteTask = function (id) {
    setProjectState(prevState => {
      return {
        ...prevState,
        tasks: [...prevState.tasks.filter(task => task.taskId !== id)],
      };
    });
  };

  let content = (
    <SelectedProject
      onProjectState={projectState}
      currentProjId={projectState.currentProjectStatus}
      onDelete={handleDeleteProject}
      onAddTask={handleAddTask}
      onDeleteTask={handleDeleteTask}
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
