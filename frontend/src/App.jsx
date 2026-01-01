import { BrowserRouter, Routes, Route } from "react-router-dom";
import CompanyList from "./pages/CompanyList";
import CompanyDetail from "./pages/CompanyDetail";
import AddCompany from "./pages/AddCompany";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<CompanyList />} />
        <Route path="/company/:id" element={<CompanyDetail />} />
        <Route path="/add-company" element={<AddCompany />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
