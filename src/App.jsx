import "./App.css";
import { useDispatch, useSelector } from "react-redux";

import { withLoading } from "./HOC/withLoading";
import { DataDisplay } from "./Counter/DataDisplay";

import { WithApiData } from "./HOC/WithApiData";

import UserList from "./Counter/UserList";
import React, { Suspense, useState } from "react";
import { Loader } from "./Component/Loader";
import { CartProvider } from "./Context/CartContext";
import Cart from "./Component/Cart";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FavItem from "./Context/FavItem";
import Fav from "./Component/Fav";
import BuyNow from "./Component/BuyNow";
import UserForm from "./Context/UserForm";
import Login from "./Context/Login";
import AppLayout from "./Layout/Applayout";
import Contact from "./Component/Contact";

const DataWithLoading = withLoading(DataDisplay);

const ApiCallOne = WithApiData(UserList, "https://fakestoreapi.com/products");


const HeavyComponent = React.lazy(() => import('./Lazyloading/ExampleOne'))

function App() {
  const count = useSelector((state) => state.count);
  const [showHeavy, setShowHeavy] = useState(false)

  const dispatch = useDispatch();



  return (
    <>
      {/* <h2>Redux Counter Example</h2>
      <h3>Count:{count}</h3>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button> */}
      {/* <EnhancedClickCounter name="hi how are you" /> */}

      {/* <DataWithLoading isLoading={false} data="ho how are you" /> */}
      {/* <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button> */}
      {/* <CartProvider>
        <ApiCallOne />
      </CartProvider> */}

      {/* <Suspense fallback={<div><Loader /></div>}>
        {showHeavy && <HeavyComponent />}
      </Suspense> */}


      <CartProvider>
        <FavItem>
          <Router>
            <Routes>
              {/* Wrap main routes in AppLayout */}
              <Route element={<AppLayout />}>
                <Route path="/" element={<ApiCallOne />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/fav" element={<Fav />} />
                <Route path="/buy-now/:id" element={<BuyNow />} />
                <Route path="/contact" element={<Contact />} />
              </Route>


              {/* Auth routes without layout */}
              <Route path="/user" element={<UserForm />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </Router>
        </FavItem>
      </CartProvider>
    </>
  );
}

export default App;
