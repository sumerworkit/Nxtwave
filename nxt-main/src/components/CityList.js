function CityList(props) {
  var cities = props.cities;
  var countryId = props.countryId;
  var stateId = props.stateId;

  return (
    <div className="city-section">
      <button onClick={function () { props.onAddCity(countryId, stateId); }}>
        + Add City
      </button>

      {cities.length === 0 && <p>No cities added yet.</p>}

      <ul>
        {cities.map(function (city, index) {
          return (
            <li key={index}>
              {city}
              <button onClick={function () { props.onDeleteCity(countryId, stateId, city); }}>
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CityList;
