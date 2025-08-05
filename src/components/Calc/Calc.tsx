import { useEffect, useState } from "react";
import "./Calc.css";

interface Ancil {
  name: string;
  value: number;
  currency: "USD" | "ARS" | "EUR";
}

const ancils: Ancil[] = [
  { name: "Ticket Fee", value: 15.004, currency: "USD" },
  { name: "Ticket Fee Regional", value: 30.25, currency: "USD" },
  { name: "Equipaje doméstico", value: 20999.6, currency: "ARS" },
];

function AncilCalc({
  ancil,
  usdValueArs,
}: {
  ancil: Ancil;
  usdValueArs: number;
}) {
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

  useEffect(() => {
    setArs(usd * usdValueArs);
  }, [usd, usdValueArs]);

  useEffect(() => {
    setUsd(ars / usdValueArs);
  }, [ars, usdValueArs]);

  return (
    <div className="ancil-calc">
      <span>{ancil.name}</span>
      <div>
        <input
          type="number"
          value={usd}
          onChange={(e) => setUsd(Number(e.target.value))}
        />
      </div>
      <div>
        <input
          type="number"
          value={ars}
          onChange={(e) => setArs(Number(e.target.value))}
        />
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
      <div className="input-container dollar">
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
      <div className="ancils-header">
        <span>Nombre</span>
        <span>USD</span>
        <span>ARS</span>
      </div>
      {ancils.map((ancil) => (
        <AncilCalc key={ancil.name} ancil={ancil} usdValueArs={dollar} />
      ))}
    </section>
  );
}
