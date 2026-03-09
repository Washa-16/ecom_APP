import logo from "./logo.svg";
import "./App.css";
import { AppRoutes, Routes } from "./routes/routes";
import { AuthProvider } from "./context/Auth";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./redux/store/store";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* <AuthProvider> */}
        <AppRoutes />
        {/* </AuthProvider> */}
      </PersistGate>
    </Provider>
    // <div className="bg-black text-white p-10">Tailwind is working 🎉</div>
  );
}

export default App;
