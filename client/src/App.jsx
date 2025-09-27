import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Home from './pages/players/home/Home'
import BrowseGames from './pages/players/home/BrowseGames'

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
            <BrowseGames/>
            </>
          )
        },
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
