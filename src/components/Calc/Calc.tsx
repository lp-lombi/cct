import { useEffect, useState } from "react";
import "./Calc.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { useModal } from "../../modal/ModalProvider";

type Currency = "USD" | "ARS" | "EUR";

class Ancillary {
    /**La suma de la base e impuestos */
    get value() {
        return Number((this.baseValue + this.taxValue).toFixed(3));
    }
    constructor(public name: string, public baseValue: number, public taxValue: number, public currency: Currency) {}
}

const ancils: Ancillary[] = [
    new Ancillary("Fee CHG", 12.4, 12.4 * 0.21, "USD"),
    new Ancillary("Fee EE", 3, 3 * 0.21, "USD"),
    new Ancillary("Fee EB", 6, 6* 0.21, "USD"),
    new Ancillary("Fee EP", 9, 9 * 0.21, "USD"),
    new Ancillary("Fee EF", 12, 12 * 0.21, "USD"),
    new Ancillary("Fee PP", 12, 12 * 0.21, "USD"),
    new Ancillary("Fee PE", 20, 20 * 0.21, "USD"),
    new Ancillary("Fee Regional ARS", 25, 25 * 0.21, "USD"),
    new Ancillary("Fee Internacional ARS", 40, 40 * 0.21, "USD"),
    new Ancillary("BG doméstico ARS", 17355.05, 3644.55, "ARS"),
    new Ancillary("BG doméstico TDF ARS", 17355.05, 0, "ARS"),
    new Ancillary("BG (BR, UY, CL)", 40, 0, "USD"),
    new Ancillary("BG (PE, CO)", 50, 0, "USD"),
    new Ancillary("BG Inter", 70, 0, "USD"),
    new Ancillary("BG Europa", 100, 0, "USD"),

];

function AncilRow({ ancil, usdValueArs }: { ancil: Ancillary; usdValueArs: number }) {

  const {mouseModal} = useModal()

    const [usd, setUsd] = useState<number>(0);
    const [ars, setArs] = useState<number>(0);

    const round2 = (num: number) => Math.round(num * 100) / 100;

    useEffect(() => {
        if (ancil.currency === "USD") {
            setUsd(round2(ancil.value));
            setArs(round2(ancil.value * usdValueArs));
        } else if (ancil.currency === "ARS") {
            setArs(round2(ancil.value));
            setUsd(round2(ancil.value / usdValueArs));
        }
    }, [ancil, usdValueArs]);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        if (e.target.value.includes(".")) {
            e.target.value.replace(".", ",");
        }
        if (e.target.id === "usd-input") {
            setUsd(round2(value));
            setArs(round2(value * usdValueArs));
        } else {
            setArs(round2(value));
            setUsd(round2(value / usdValueArs));
        }
    };

    const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
        const inputElement = e.currentTarget.previousElementSibling;
        if (!(inputElement instanceof HTMLInputElement)) return;
        const value = Number(inputElement.value).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 3 });
        navigator.clipboard.writeText(value);
        mouseModal(e, "Copiado");
    };

    return (
        <div className="ancils-calc-table-row">
            <div>
                <span>{ancil.name}</span>
            </div>
            <div>
                <input id="usd-input" type="number" value={usd} onChange={handleValueChange} />
                <button onClick={handleCopy}>
                    <FontAwesomeIcon icon={faCopy} />
                </button>
            </div>
            <div>
                <input id="ars-input" type="number" value={ars} onChange={handleValueChange} />
                <button onClick={handleCopy}>
                    <FontAwesomeIcon icon={faCopy} />
                </button>
            </div>
        </div>
    );
}

export default function Calc() {
    const [dollar, setDollar] = useState<number>(1000);

    useEffect(() => {
        /*         const fetchDollar = async () => {
            const response = await fetch("https://dolarapi.com/v1/dolares/oficial");
            if (response.ok) {
                const data = await response.json();
                setDollar(data.venta);
                localStorage.setItem("dollarValue", data.venta.toString());
            } else {
                console.error("Error al obtener el valor del dólar. Usando el último almacenado");
                const storedDollar = localStorage.getItem("dollarValue");
                if (storedDollar) {
                    setDollar(Number(storedDollar));
                }
            }
        };
        fetchDollar(); 
        

        *****
        Por ahora el usuario lo ingresa manualmente
        *****

        */

        const storedDollar = localStorage.getItem("dollarValue");
        if (storedDollar) {
            setDollar(Number(storedDollar));
        }
    }, []);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === "" || isNaN(Number(value))) {
            setDollar(0);
        } else {
            setDollar(Number(value));
            localStorage.setItem("dollarValue", Number(value).toString());
        }
    };

    return (
        <section className="section-calc">
            <h3>Calculador</h3>
            <div className="ancils-calc-settings">
                <div className="dollar">
                    <label htmlFor="dollar">Dólar</label>
                    <input
                        type="number"
                        name="dollar"
                        value={dollar}
                        onChange={handleValueChange}
                        onBlur={(e) => {
                            e.target.value = dollar.toString();
                        }}
                    />
                </div>
            </div>

            <div className="ancils-calc-table">
                <div className="ancils-calc-table-row">
                    <span>Nombre</span>
                    <span>USD</span>
                    <span>ARS</span>
                </div>
                {ancils.map((ancil) => (
                    <AncilRow key={ancil.name} ancil={ancil} usdValueArs={dollar} />
                ))}
            </div>
        </section>
    );
}
