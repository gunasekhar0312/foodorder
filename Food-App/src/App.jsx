import NavBar from "./components/NavBar";
import Body from "./components/Body";
import {BrowserRouter} from "react-router-dom"
import { Provider } from "react-redux";
import dataStore from "./store/dataStore";
function App() {
  return (
    <>
      <Provider store={dataStore}>
        <BrowserRouter basename="/">
          <NavBar />
          <Body />
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
