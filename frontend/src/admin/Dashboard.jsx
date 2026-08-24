import { lazy, Suspense } from "react";

const StudentChart = lazy(() => import("./components/Users"));

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Suspense fallback={<p>Loading chart...</p>}>
        <StudentChart />
      </Suspense>
    </div>
  );
}

export default Dashboard;