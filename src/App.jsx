import { Provider } from "react-redux";
import CounterApp from "./componentes/CounterApp";
import { store } from "./app/store";
import Navbar from "./componentes/Navbar";
import TodoApp from "./componentes/TodoApp";
import { BrowserRouter } from "react-router-dom";
import { Routes,Route } from "react-router-dom";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<TodoApp />} />
          <Route path="/counter-app" element={<CounterApp />} />
        </Routes>

       
      </BrowserRouter>
    </Provider>
  );
};

export default App;
