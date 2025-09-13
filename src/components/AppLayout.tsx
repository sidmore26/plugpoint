import { Outlet } from 'react-router-dom';
import TabBar from './TabBar';

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-neutral-50 max-w-md mx-auto relative flex flex-col">
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <TabBar />
    </div>
  );
};

export default AppLayout;
