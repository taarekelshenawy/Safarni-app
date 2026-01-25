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


  return (
    <>
    <Provider store={store}>
 <ToastContainer/>
    <RouterProvider router={router}/>
    </Provider>
   
 
    </>
  )
}

export default App
