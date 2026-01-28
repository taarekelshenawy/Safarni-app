import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import Layout from './layout/Layout';
import Welcomepage from './Components/Welcomepage/Welcomepage';
import Register from './Components/Register/Register';
import { ToastContainer } from 'react-toastify';
import OTP from './Components/Otp/Otp';
import { Provider } from 'react-redux';
import store from '../Store/store';
import Home from './Components/Home/Home';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Login from './Components/Login/Login';
import ForgetPassword from './Components/Forget Password/ForgetPassword';


function App() {

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
     children: [
      {
        index: true, 
        element: <Welcomepage/>,
      },
       {
        path:"/register",
        element: <Register/>,
      },
      {
        path:"/login",
        element: <Login/>,
      },
      {
        path:"/forget-password",
        element: <ForgetPassword/>,
      }
      ,
      {
        path:"/otp",
        element: <OTP/>,
      },
      {
        path:"/home",
        element: <Home/>,
      },
      
    ],
  },

])

  const queryClient = new QueryClient();

  return (
    <>

    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ToastContainer/>
      <RouterProvider router={router}/>
      </Provider>
    </QueryClientProvider>
   
 
    </>
  )
}

export default App
