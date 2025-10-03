import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Home from './pages/players/home/Home'
import BrowseGames from './pages/players/home/BrowseGames'
import Ourtournaments from './pages/players/home/Ourtournaments'
import BecomePlayer from './pages/players/home/BecomePlayer'
import Games from './pages/players/games/Games'
import Overview from './pages/players/games/Overview'
import FullDetails from './pages/players/games/FullDetails'

function App() {

  const createRouter = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: (
            <>
            <Home/>
            <Ourtournaments/>
            <BrowseGames/>
            <BecomePlayer/>
            </>
          )
        },
        {
          path:"game",
          element:<Games/>,
        },
        {
          path:"game/:id",
          element:<FullDetails/>
        }
      ]
    }
  ])

  return (
    <>
      <main>
        <RouterProvider router={createRouter} />
      </main>
    </>
  )
}

export default App
