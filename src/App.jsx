import React, { useState } from 'react';

import NoProjectSelected from './components/NoProjectSelected';
import ProjectSidebar from './components/ProjectSidebar';
import NewProject from './components/NewProjects';

function App() {
  const [hasProject, setHasProject] = useState(false);

  const newProjectHandle = function () {
    setHasProject(prev => !prev);
  };

  return (
    <>
      <main className="h-screen my-8 flex gap-8">
        <ProjectSidebar projectHandle={newProjectHandle} />
        {hasProject ? (
          <NewProject projectHandle={newProjectHandle} />
        ) : (
          <NoProjectSelected projectHandle={newProjectHandle} />
        )}
      </main>
    </>
  );
}

export default App;
