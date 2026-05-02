import { useState } from "react";
import CountryList from "./components/CountryList";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([
    {
      id: 1,
      name: "India",
      states: [
        { id: 1, name: "Karnataka", cities: ["Bangalore", "Mysore"] },
        { id: 2, name: "Maharashtra", cities: ["Mumbai", "Pune"] },
      ],
    },
    {
      id: 2,
      name: "USA",
      states: [
        { id: 3, name: "California", cities: ["Los Angeles", "San Francisco"] },
      ],
    },
  ]);

  let nextId = 100;

  function getNextId() {
    nextId = nextId + 1;
    return nextId;
  }

  // ---- COUNTRY FUNCTIONS ----

  function addCountry() {
    var name = prompt("Enter country name:");
    if (name === null || name.trim() === "") return;

    var newCountry = {
      id: getNextId(),
      name: name,
      states: [],
    };

    setCountries([...countries, newCountry]);
  }

  function editCountry(countryId) {
    var country = countries.find(function (c) {
      return c.id === countryId;
    });

    var newName = prompt("Enter new name for " + country.name + ":", country.name);
    if (newName === null || newName.trim() === "") return;

    var ok = window.confirm("Rename " + country.name + " to " + newName + "?");
    if (!ok) return;

    var updatedList = countries.map(function (c) {
      if (c.id === countryId) {
        return { id: c.id, name: newName, states: c.states };
      }
      return c;
    });

    setCountries(updatedList);
  }

  function deleteCountry(countryId) {
    var country = countries.find(function (c) {
      return c.id === countryId;
    });

    var ok = window.confirm(
      "Delete " + country.name + "? This will also delete all its states and cities."
    );
    if (!ok) return;

    var updatedList = countries.filter(function (c) {
      return c.id !== countryId;
    });

    setCountries(updatedList);
  }

  // ---- STATE FUNCTIONS ----

  function addState(countryId) {
    var name = prompt("Enter state name:");
    if (name === null || name.trim() === "") return;

    var newState = {
      id: getNextId(),
      name: name,
      cities: [],
    };

    var updatedList = countries.map(function (c) {
      if (c.id === countryId) {
        return { id: c.id, name: c.name, states: [...c.states, newState] };
      }
      return c;
    });

    setCountries(updatedList);
  }

  function editState(countryId, stateId) {
    var country = countries.find(function (c) {
      return c.id === countryId;
    });
    var state = country.states.find(function (s) {
      return s.id === stateId;
    });

    var newName = prompt("Enter new name for " + state.name + ":", state.name);
    if (newName === null || newName.trim() === "") return;

    var ok = window.confirm("Rename " + state.name + " to " + newName + "?");
    if (!ok) return;

    var updatedList = countries.map(function (c) {
      if (c.id === countryId) {
        var updatedStates = c.states.map(function (s) {
          if (s.id === stateId) {
            return { id: s.id, name: newName, cities: s.cities };
          }
          return s;
        });
        return { id: c.id, name: c.name, states: updatedStates };
      }
      return c;
    });

    setCountries(updatedList);
  }

  function deleteState(countryId, stateId) {
    var country = countries.find(function (c) {
      return c.id === countryId;
    });
    var state = country.states.find(function (s) {
      return s.id === stateId;
    });

    var ok = window.confirm(
      "Delete " + state.name + "? This will also delete all its cities."
    );
    if (!ok) return;

    var updatedList = countries.map(function (c) {
      if (c.id === countryId) {
        var updatedStates = c.states.filter(function (s) {
          return s.id !== stateId;
        });
        return { id: c.id, name: c.name, states: updatedStates };
      }
      return c;
    });

    setCountries(updatedList);
  }

  // ---- CITY FUNCTIONS ----

  function addCity(countryId, stateId) {
    var name = prompt("Enter city name:");
    if (name === null || name.trim() === "") return;

    var updatedList = countries.map(function (c) {
      if (c.id === countryId) {
        var updatedStates = c.states.map(function (s) {
          if (s.id === stateId) {
            return { id: s.id, name: s.name, cities: [...s.cities, name] };
          }
          return s;
        });
        return { id: c.id, name: c.name, states: updatedStates };
      }
      return c;
    });

    setCountries(updatedList);
  }

  function deleteCity(countryId, stateId, cityName) {
    var ok = window.confirm("Delete city " + cityName + "?");
    if (!ok) return;

    var updatedList = countries.map(function (c) {
      if (c.id === countryId) {
        var updatedStates = c.states.map(function (s) {
          if (s.id === stateId) {
            var updatedCities = s.cities.filter(function (city) {
              return city !== cityName;
            });
            return { id: s.id, name: s.name, cities: updatedCities };
          }
          return s;
        });
        return { id: c.id, name: c.name, states: updatedStates };
      }
      return c;
    });

    setCountries(updatedList);
  }

  return (
    <div>
      <h1>Country, State and City Manager</h1>

      <CountryList
        countries={countries}
        onAddCountry={addCountry}
        onEditCountry={editCountry}
        onDeleteCountry={deleteCountry}
        onAddState={addState}
        onEditState={editState}
        onDeleteState={deleteState}
        onAddCity={addCity}
        onDeleteCity={deleteCity}
      />
    </div>
  );
}

export default App;
