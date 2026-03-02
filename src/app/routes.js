import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/pages/Home";
import { CreateCase } from "./components/pages/CreateCase";
import { HealthRecords } from "./components/pages/HealthRecords";
import { NearbyCamps } from "./components/pages/NearbyCamps";
import { GovernmentSchemes } from "./components/pages/GovernmentSchemes";
import { HealthVideos } from "./components/pages/HealthVideos";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "create-case", Component: CreateCase },
      { path: "health-records", Component: HealthRecords },
      { path: "nearby-camps", Component: NearbyCamps },
      { path: "government-schemes", Component: GovernmentSchemes },
      { path: "health-videos", Component: HealthVideos },
    ],
  },
]);
