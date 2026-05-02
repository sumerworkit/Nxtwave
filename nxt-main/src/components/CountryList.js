import StateList from "./StateList";

function CountryList(props) {
  var countries = props.countries;

  return (
    <div>
      <button onClick={props.onAddCountry}>+ Add Country</button>

      {countries.length === 0 && <p>No countries added yet.</p>}

      {countries.map(function (country) {
        return (
          <div key={country.id} className="country-box">
            <h2>{country.name}</h2>

            <button onClick={function () { props.onEditCountry(country.id); }}>
              Edit
            </button>

            <button onClick={function () { props.onDeleteCountry(country.id); }}>
              Delete
            </button>

            <StateList
              countryId={country.id}
              states={country.states}
              onAddState={props.onAddState}
              onEditState={props.onEditState}
              onDeleteState={props.onDeleteState}
              onAddCity={props.onAddCity}
              onDeleteCity={props.onDeleteCity}
            />
          </div>
        );
      })}
    </div>
  );
}

export default CountryList;
