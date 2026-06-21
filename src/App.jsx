import ProjectSidebar from './components/ProjectSidebar';
import NewProject from './components/NewProjects';

function App() {
  return (
    <>
      <main className="h-screen my-8 flex gap-8">
        <ProjectSidebar />
        <NewProject />
      </main>
    </>
  );
}

export default App;
