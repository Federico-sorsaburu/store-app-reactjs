import "./App.css";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import Intropage from "./components/Intropage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Error from "./components/Error";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import LoaderComponent from "./components/LoaderComponent";

import { useEffect, useState } from "react";
import CartContainer from "./components/CartContainer";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      setLoading(false);
    }, 3000);

  }, []);

  if (loading) {
    return <LoaderComponent />;
  }

  return (
    <BrowserRouter>

      <CartProvider>

        <NavBar />

        <Routes>

          <Route
            path="/"
            element={
              <>
                <Intropage />
                <ItemListContainer saludar="Bienvenido" />
              </>
            }
          />

          <Route
            path="/category/:type"
            element={<ItemListContainer />}
          />

          <Route
            path="/item/:id"
            element={<ItemDetailContainer />}
          />

          <Route
            path="*"
            element={<Error />}
          />
        <Route path="/cart" element={<CartContainer/>}/>
        </Routes>

      </CartProvider>

      <Footer />

    </BrowserRouter>
  );
}

export default App;