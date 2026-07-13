import "./App.css";
import Header from "./components/Header/Header";
import PredictionsSection from "./components/PredictionsSection/PredictionsSection";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <PredictionsSection />
      <Footer />
    </div>
  );
}

export default App;
