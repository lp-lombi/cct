import "./App.css";
import Calc from "./components/Calc/Calc";
import Footer from "./components/Footer/Footer";
import ItinToText from "./components/ItinToText/ItinToText";
import Improvements from "./components/Improvements/Improvements";

function App() {
    return (
        <>
            <div className="main-container">
                {/* <h1>Ayudín</h1> */}
                <ItinToText />
                <Improvements />
                <Calc />
                {/* <OpenTicket /> */}
            </div>
            <Footer />
        </>
    );
}

export default App;
