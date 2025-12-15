import "./App.css";
import Calc from "./components/Calc/Calc";
import Footer from "./components/Footer/Footer";
import ItinToText from "./components/ItinToText/ItinToText";

function App() {
    return (
        <>
            <div className="main-container">
                {/* <h1>Ayudín</h1> */}
                <ItinToText />
                <Calc />
                {/* <OpenTicket /> */}
            </div>
            <Footer />
        </>
    );
}

export default App;
