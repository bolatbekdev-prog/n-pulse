/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Clubs from "./pages/Clubs";
import ClubDetails from "./pages/ClubDetails";
import Map from "./pages/Map";
import Search from "./pages/Search";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Register from "./pages/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/clubs", element: <Clubs /> },
      { path: "/clubs/:id", element: <ClubDetails /> },
      { path: "/map", element: <Map /> },
      { path: "/search", element: <Search /> },
      { path: "/booking/:clubId", element: <Booking /> },
    ],
  },
  {
    path: "/auth/login",
    element: <Login />,
  },
  {
    path: "/auth/register",
    element: <Register />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
