import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import LoginModal from "./components/LoginModal";

function App() {
  return (
    <>
      <Navbar />
      <LoginModal /> 
      <Home />
      <Cart />
    </>
  );
}

export default App;