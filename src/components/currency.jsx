import React from "react";
import { useState } from "react";
import "../css/currency.css";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import axios from "axios";

const BASE_URL = "https://api.freecurrencyapi.com/v1/latest";
const API_KEY = "fca_live_ATs2yYj6LamSsCWzVN6Co9wmhynlmET5nlL18B9p";

function currency() {
  const [amount, setAmount] = useState();
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("TRY");
  const [result, setResult] = useState();

  const exchange = async () => {
    const response = await axios.get(
      `${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`
    );

    const result = (response.data.data[toCurrency] * amount).toFixed(2);
    setResult(result);
  };

  const change = () => {
    const val1 = fromCurrency;
    const val2 = toCurrency;

    setFromCurrency(val2);
    setToCurrency(val1);
  };

  return (
    <div className="currency-div">
      <div className="main-title">
        <h3>CURRENCY EXCHANGE RATE CALCULATOR</h3>
      </div>
      <div className="exchange">
        <input
          type="number"
          className="amount inputs"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min={1}
        />

        <select
          className="from-currency-options options"
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
        >
          <option>AUD</option>
          <option>BGN</option>
          <option>BRL</option>
          <option>CAD</option>
          <option>CHF</option>
          <option>CNY</option>
          <option>CZK</option>
          <option>DKK</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>HKD</option>
          <option>HRK</option>
          <option>HUF</option>
          <option>IDR</option>
          <option>ILS</option>
          <option>INR</option>
          <option>ISK</option>
          <option>JPY</option>
          <option>KRW</option>
          <option>MXN</option>
          <option>MYR</option>
          <option>NOK</option>
          <option>NZD</option>
          <option>PHP</option>
          <option>PLN</option>
          <option>RON</option>
          <option>RUB</option>
          <option>SEK</option>
          <option>SGD</option>
          <option>THB</option>
          <option>TRY</option>
          <option>USD</option>
          <option>ZAR</option>
        </select>

        <button className="change-btn" onClick={change}>
          {" "}
          <FaArrowRightArrowLeft
            style={{
              fontSize: "25px",
              padding: "0 10px",
            }}
          />
        </button>

        <select
          className="to-currency-options options"
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
        >
          <option>AUD</option>
          <option>BGN</option>
          <option>BRL</option>
          <option>CAD</option>
          <option>CHF</option>
          <option>CNY</option>
          <option>CZK</option>
          <option>DKK</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>HKD</option>
          <option>HRK</option>
          <option>HUF</option>
          <option>IDR</option>
          <option>ILS</option>
          <option>INR</option>
          <option>ISK</option>
          <option>JPY</option>
          <option>KRW</option>
          <option>MXN</option>
          <option>MYR</option>
          <option>NOK</option>
          <option>NZD</option>
          <option>PHP</option>
          <option>PLN</option>
          <option>RON</option>
          <option>RUB</option>
          <option>SEK</option>
          <option>SGD</option>
          <option>THB</option>
          <option>TRY</option>
          <option>USD</option>
          <option>ZAR</option>
        </select>

        <input
          type="number"
          className="result inputs"
          value={result}
          onChange={(e) => setResult(e.target.value)}
        />
      </div>
      <div>
        <button className="exchange-btn" onClick={exchange}>
          EXCHANGE
        </button>
      </div>
    </div>
  );
}

export default currency;
