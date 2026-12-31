import { Routes, Route } from "react-router";
import LoginForm from "./pages/LoginForm";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
    </Routes>
  );
};

export default App;
