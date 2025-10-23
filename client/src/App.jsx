import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Home from './pages/players/home/Home'
import BrowseGames from './pages/players/home/BrowseGames'
import Ourtournaments from './pages/players/home/Ourtournaments'
import BecomePlayer from './pages/players/home/BecomePlayer'
import Games from './pages/players/games/Games'
import FullDetails from './pages/players/games/FullDetails'
import Space from './pages/players/space/Space'
import About from './pages/aboutus/About'
import Contact from './pages/players/contact/Contact'
import DashBoard from './pages/admin/DashBoard'
import ProtectedRoute from './components/ProtectedRoute'
import Users from './pages/admin/Users'
import CreateRoom from './pages/admin/CreateRoom'
import Setting from './pages/admin/Setting'
import NotFoundPage from './pages/NotFoundPage'
import DashboardHome from './pages/admin/DashboardHome'
import { useEffect } from "react";
import { initGA } from "./analytics";

function App() {

    useEffect(() => {
    initGA();
  }, []);
  const createRouter = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: (
            <>
              <Home />
              <Ourtournaments />
              <BrowseGames />
              <BecomePlayer />
            </>
          )
        },
        {
          path: "game",
          element: <Games />,
        },
        {
          path: "game/:id",
          element: <FullDetails />
        },
        {
          path: "space",
          element: <Space />
        },
        {
          path: "about",
          element: <About />
        },
        {
          path: "contactus",
          element: <Contact />
        },
      ]
    },
    {
      path: "dashboard",
      element: <ProtectedRoute adminOnly>
        <DashBoard />
      </ProtectedRoute>,
      children: [
        {
          path: "/dashboard",
          element: <DashboardHome />
        },
        {
          path: "users",
          element: <Users />
        },
        {
          path: "room",
          element: <CreateRoom />
        },
        {
          path: "settings",
          element: <Setting />
        }
      ]
    }, {
      path: "*",
      element: <NotFoundPage />
    }
  ])

  return (
    <>
      <main className='max-w-[1600px] m-auto'>
        <RouterProvider router={createRouter} />
      </main>
    </>
  )
}

export default App
