import { Navigate, Route, Routes } from "react-router-dom";
import DataProvider from "./context/DataProvider";
import Layout from "./components/Layout";
import OverviewPage from "./pages/OverviewPage";
import GenrePage from "./pages/GenrePage";
import NetworkPage from "./pages/NetworkPage";
import RankingsPage from "./pages/RankingsPage";

export default function App() {
  return (
    <DataProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<OverviewPage />} />
          <Route path="genre" element={<GenrePage />} />
          <Route path="network" element={<NetworkPage />} />
          <Route path="rankings" element={<RankingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </DataProvider>
  );
}
