import React, { useEffect, useState } from "react";
import "./App.css";
import CountryCard from "./components/CountryCard";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      return response.json();
    })
    .then((data) => {
      setCountries(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
}, []);

const india = countries.find(
    (country) => country.name.common === "India"
  );

  const otherCountries = countries.filter(
    (country) => country.name.common !== "India"
  );


  if (loading) {
    return <h2 className="status">Loading countries...</h2>;
  }

  if (error) {
    return <h2 className="status error">Error: {error}</h2>;
  }

  return (
    <div className="container">
      <h1>🌍 Country Explorer</h1>
      <div className="grid">
        <div className="grid">
  {india && (
    <CountryCard key={india.cca3} country={india} />
  )}

  {otherCountries.slice(0, 19).map((country) => (
    <CountryCard key={country.cca3} country={country} />
  ))}
</div>

      </div>
    </div>
  );
}

export default App;