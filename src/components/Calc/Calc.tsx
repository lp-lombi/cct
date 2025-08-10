import { useEffect, useState } from "react";
import "./Calc.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";

type Currency = "USD" | "ARS" | "EUR";

class Ancillary {
    /**La suma de la base e impuestos */
    get value() {
        return Number((this.baseValue + this.taxValue).toFixed(3));
    }
    constructor(public name: string, public baseValue: number, public taxValue: number, public currency: Currency) {}
}

const ancils: Ancillary[] = [
    new Ancillary("Ticket Fee", 12.4, 12.4 * 0.21, "USD"),
    new Ancillary("Ticket Fee Regional", 25, 25 * 0.21, "USD"),
    new Ancillary("Equipaje doméstico", 20999.6, 0, "ARS"),
];

function AncilRow({ ancil, usdValueArs }: { ancil: Ancillary; usdValueArs: number }) {
    const [usd, setUsd] = useState<number>(0);
    const [ars, setArs] = useState<number>(0);

    useEffect(() => {
        if (ancil.currency === "USD") {
            setUsd(ancil.value);
            setArs(ancil.value * usdValueArs);
        } else if (ancil.currency === "ARS") {
            setArs(ancil.value);
            setUsd(ancil.value / usdValueArs);
        }
    }, [ancil, usdValueArs]);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>, isUsd: boolean) => {};

    return (
        <div className="ancils-calc-table-row">
            <div>
                <span>{ancil.name}</span>
            </div>
            <div>
                <input type="number" value={usd} onChange={(e) => setUsd(Number(e.target.value))} />
                <button>
                    <FontAwesomeIcon icon={faCopy} onClick={() => navigator.clipboard.writeText(usd.toString())} />
                </button>
            </div>
            <div>
                <input type="number" value={ars} onChange={(e) => setArs(Number(e.target.value))} />
                <button>
                    <FontAwesomeIcon icon={faCopy} onClick={() => navigator.clipboard.writeText(ars.toString())} />
                </button>
            </div>
        </div>
    );
}

export default function Calc() {
    const [dollar, setDollar] = useState<number>(1000);

    useEffect(() => {
        const fetchDollar = async () => {
            const response = await fetch("https://dolarapi.com/v1/dolares/oficial");
            if (response.ok) {
                const data = await response.json();
                setDollar(data.venta);
            } else {
                console.error("Error al obtener el valor del dólar");
            }
        };
        fetchDollar();
    }, []);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === "" || isNaN(Number(value))) {
            setDollar(0);
        } else {
            setDollar(Number(value));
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
