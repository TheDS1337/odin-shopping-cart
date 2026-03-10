import './App.css';
import './Products';
import './Cart';
import { RouterProvider, createBrowserRouter } from 'react-router';
import Cart from './Cart';
import Products from './Products';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Cart/>
  },
  {
    path: '/products',
    element: <Products/>
  },
  {
    path: '/cart',
    element: <Cart/>
  }
]);

function App()
{
  return (
    <>
    <header>Header here</header>
    <main><RouterProvider router={router}/></main>
    <footer>Footer here</footer>
    </>
  );
}

export default App;
