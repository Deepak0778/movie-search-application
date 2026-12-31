import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./Layout";
import MovieDetails from "./pages/MovieDetails";


const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "movie/:imdbID",
        element: <MovieDetails />,
      },
      
    ],
  },
]);

export default router;
