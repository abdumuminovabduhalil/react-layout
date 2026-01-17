import "./App.css";

import Header from "./components/Header/Header";
import Menu from "./components/Menu/Menu";
import Sections from "./components/Sections/Sections";
import Content from "./components/Content/Content";
import Sidebar from "./components/Sidebar/Sidebar";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <div className="page">
      <Header />
      <Menu />
      <Sections />

      <div className="mainRow">
        <Content />
        <Sidebar />
      </div>

      <Footer />
    </div>
  );
}
