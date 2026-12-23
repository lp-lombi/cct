import { useEffect, useState } from "react";
import "./Calc.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { useModal } from "../../modal/ModalProvider";
import "../pure/ChoiceButtonGroup.css";
import ToolSection from "../pure/ToolSection";

type Currency = "USD" | "ARS" | "EUR";
type PointOfSale = "YNN" | "KYM";

class AncillaryPrice {
    get value() {
        return Number((this.baseValue + this.taxValue).toFixed(3));
    }

    constructor(
        public baseValue: number,
        public taxValue: number,
    ) {}
}

type Ancillary =
    | {
          type: "single";
          name: string;
          currency: Currency;
          price: AncillaryPrice;
      }
    | {
          type: "web-cc";
          name: string;
          currency: Currency;
          web: AncillaryPrice;
          cc: AncillaryPrice;
      };

const singleAncillary = (
    name: string,
    baseValue: number,
    taxValue: number,
    currency: Currency,
): Ancillary => ({
    type: "single",
    name,
    currency,
    price: new AncillaryPrice(baseValue, taxValue),
});

const webCcAncillary = (
    name: string,
    baseValue: number,
    taxValue: number,
    currency: Currency,
    ccBaseValue = baseValue,
    ccTaxValue = taxValue,
): Ancillary => ({
    type: "web-cc",
    name,
    currency,
    web: new AncillaryPrice(baseValue, taxValue),
    cc: new AncillaryPrice(ccBaseValue, ccTaxValue),
});

const ancilsByPointOfSale: Record<PointOfSale, Ancillary[]> = {
    YNN: [
        singleAncillary("Fee CHG", 15, 15 * 0.21, "USD"),
        singleAncillary("Fee Economy y PP", 15, 15 * 0.21, "USD"),
        singleAncillary("Fee PE", 20, 20 * 0.21, "USD"),
        singleAncillary("Fee Regional", 30, 30 * 0.21, "USD"),
        singleAncillary("Fee Internacional", 40, 40 * 0.21, "USD"),
        singleAncillary("Asientos doméstico", 13575, 1425.4, "ARS"),
        webCcAncillary(
            "Carry-on doméstico",
            45000,
            45000 * 0.21,
            "ARS",
            65000,
            65000 * 0.21,
        ),
        webCcAncillary("Carry-on TDF", 45000, 0, "ARS", 65000, 0),
        webCcAncillary("Carry-on Regional", 50, 0, "USD", 70, 0),
        webCcAncillary(
            "BG Centro y Norte",
            35000,
            35000 * 0.21,
            "ARS",
            45000,
            45000 * 0.21,
        ),
        webCcAncillary(
            "BG Sur",
            43000,
            43000 * 0.21,
            "ARS",
            57000,
            57000 * 0.21,
        ),
        webCcAncillary("BG doméstico TDF", 43000, 0, "ARS", 57000, 0),
        webCcAncillary("BG Reg", 40, 0, "USD", 60, 0),
        webCcAncillary("BG PE, CO", 70, 0, "USD", 90, 0),
        webCcAncillary("BG Inter", 100, 0, "USD", 130, 0),
    ],
    KYM: [
        singleAncillary("Fee CHG", 15, 0, "USD"),
        singleAncillary("Fee Economy y PP", 15, 0, "USD"),
        singleAncillary("Fee PE", 20, 0, "USD"),
        singleAncillary("Fee Regional", 30, 0, "USD"),
        singleAncillary("Fee Internacional", 40, 0, "USD"),
/*         new Ancillary("Asientos doméstico", 13575, 1425.4, "ARS"),
        new Ancillary("BG Centro y Norte ARS (Web)", 35000, 35000 * 0.21, "ARS"),
        new Ancillary("BG Sur ARS (Web)", 43000, 43000 * 0.21, "ARS"),
        new Ancillary("BG doméstico TDF ARS (Web)", 43000, 0, "ARS"),
        new Ancillary("BG Reg (Web)", 40, 0, "USD"),
        new Ancillary("BG PE, CO (Web)", 70, 0, "USD"),
        new Ancillary("BG Inter (Web)", 100, 0, "USD"), */
    ],
};

function AncilRow({
    ancil,
    usdValueArs,
}: {
    ancil: Extract<Ancillary, { type: "single" }>;
    usdValueArs: number;
}) {
    return (
        <div
            className={`ancils-calc-table-row ancil-base-currency-${ancil.currency.toLowerCase()}`}
        >
            <div>
                <span>{ancil.name}</span>
            </div>
            <AncilPriceInputs
                price={ancil.price}
                currency={ancil.currency}
                usdValueArs={usdValueArs}
            />
        </div>
    );
}

function WebCcRow({
    ancil,
    usdValueArs,
}: {
    ancil: Extract<Ancillary, { type: "web-cc" }>;
    usdValueArs: number;
}) {
    return (
        <div
            className={`ancils-calc-group-row ancil-base-currency-${ancil.currency.toLowerCase()}`}
        >
            <h4>{ancil.name}</h4>
            <div className="ancils-calc-channels">
                <AncilChannel
                    title="WEB"
                    price={ancil.web}
                    currency={ancil.currency}
                    usdValueArs={usdValueArs}
                />
                <AncilChannel
                    title="CC"
                    price={ancil.cc}
                    currency={ancil.currency}
                    usdValueArs={usdValueArs}
                />
            </div>
        </div>
    );
}

function AncilChannel({
    title,
    price,
    currency,
    usdValueArs,
}: {
    title: string;
    price: AncillaryPrice;
    currency: Currency;
    usdValueArs: number;
}) {
    return (
        <div className="ancils-calc-channel">
            <h5>{title}</h5>
            <AncilPriceInputs
                price={price}
                currency={currency}
                usdValueArs={usdValueArs}
                showCurrencyLabels
            />
        </div>
    );
}

function AncilPriceInputs({
    price,
    currency,
    usdValueArs,
    showCurrencyLabels = false,
}: {
    price: AncillaryPrice;
    currency: Currency;
    usdValueArs: number;
    showCurrencyLabels?: boolean;
}) {
    const { mouseModal } = useModal();

    const [usd, setUsd] = useState<number>(0);
    const [ars, setArs] = useState<number>(0);

    const round2 = (num: number) => Math.round(num * 100) / 100;

    useEffect(() => {
        if (currency === "USD") {
            setUsd(round2(price.value));
            setArs(round2(price.value * usdValueArs));
        } else if (currency === "ARS") {
            setArs(round2(price.value));
            setUsd(round2(price.value / usdValueArs));
        }
    }, [currency, price, usdValueArs]);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        if (e.target.dataset.field === "usd") {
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
        const value = Number(inputElement.value).toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 3,
        });
        navigator.clipboard.writeText(value);
        mouseModal(e, "Copiado");
    };

    return (
        <div className="ancils-calc-price-pair">
            {(["usd", "ars"] as const).map((field) => (
                <div className="ancils-calc-value-field" key={field}>
                    {showCurrencyLabels && (
                        <span className="ancils-calc-value-label">
                            {field.toUpperCase()}
                        </span>
                    )}
                    <div className="ancils-calc-value-controls">
                        <input
                            data-field={field}
                            type="number"
                            value={field === "usd" ? usd : ars}
                            onChange={handleValueChange}
                        />
                        <button
                            type="button"
                            aria-label={`Copiar valor ${field.toUpperCase()}`}
                            onClick={handleCopy}
                        >
                            <FontAwesomeIcon icon={faCopy} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function Calc() {
    const [dollar, setDollar] = useState<number>(1000);
    const [pointOfSale, setPointOfSale] = useState<PointOfSale>("YNN");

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
        <ToolSection title="Calculador">
            <div className="ancils-calc-settings">
                <div className="point-of-sale">
                    <span>Punto de venta</span>
                    <div className="point-of-sale-options choice-button-group" role="group" aria-label="Punto de venta">
                        {(["YNN", "KYM"] as const).map((point) => (
                            <button
                                key={point}
                                type="button"
                                className={pointOfSale === point ? "selected" : ""}
                                aria-pressed={pointOfSale === point}
                                onClick={() => setPointOfSale(point)}
                            >
                                {point}
                            </button>
                        ))}
                    </div>
                </div>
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

            <div className="ancils-calc-legend" aria-label="Color de la moneda base">
                <span>
                    <i
                        className="ancils-calc-legend-swatch ancil-base-currency-usd"
                        aria-hidden="true"
                    />
                    Base USD
                </span>
                <span>
                    <i
                        className="ancils-calc-legend-swatch ancil-base-currency-ars"
                        aria-hidden="true"
                    />
                    Base ARS
                </span>
                <span>
                    <i
                        className="ancils-calc-legend-swatch ancil-base-currency-eur"
                        aria-hidden="true"
                    />
                    Base EUR
                </span>
            </div>

            <div className="ancils-calc-table">
                <div className="ancils-calc-table-row">
                    <span>Nombre</span>
                    <span>USD</span>
                    <span>ARS</span>
                </div>
                {ancilsByPointOfSale[pointOfSale].map((ancil) =>
                    ancil.type === "web-cc" ? (
                        <WebCcRow
                            key={ancil.name}
                            ancil={ancil}
                            usdValueArs={dollar}
                        />
                    ) : (
                        <AncilRow
                            key={ancil.name}
                            ancil={ancil}
                            usdValueArs={dollar}
                        />
                    ),
                )}
            </div>
        </ToolSection>
    );
}
