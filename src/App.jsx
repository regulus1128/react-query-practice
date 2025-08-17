import { createBrowserRouter } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Home from "./pages/Home"
import FetchRQ from "./pages/FetchRQ"
import { RouterProvider } from "react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import "./CSS/index.css"
import FetchIndividual from "./components/FetchIndividual"

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/rq",
        element: <FetchRQ/>
      },
      {
        path: "/rq/:id",
        element: <FetchIndividual/>
      },
    ]
  }
])

function App() {

  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}></RouterProvider>
      <ReactQueryDevtools initialIsOpen={false}/>
      </QueryClientProvider>
    </>
  )
}

export default App
