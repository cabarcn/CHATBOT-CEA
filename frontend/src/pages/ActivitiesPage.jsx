import { Route, Routes } from "react-router-dom";

import ActivityDetail from "../components/Activities/ActivityDetail";
import ActivityList from "../components/Activities/ActivityList";

function ActivitiesPage() {
  return (
    <Routes>
      <Route index element={<ActivityList />} />
      <Route path=":slug" element={<ActivityDetail />} />
    </Routes>
  );
}

export default ActivitiesPage;
