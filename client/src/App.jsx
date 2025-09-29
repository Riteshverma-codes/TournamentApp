import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Home from './pages/players/home/Home'
import BrowseGames from './pages/players/home/BrowseGames'
import Ourtournaments from './pages/players/home/Ourtournaments'
import BecomePlayer from './pages/players/home/BecomePlayer'
import Games from './pages/players/games/Games'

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
          element:<Games/>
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
