import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Home from './pages/players/home/Home'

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
