import CityList from "./CityList";

function StateList(props) {
  var states = props.states;
  var countryId = props.countryId;

  return (
    <div className="state-section">
      <button onClick={function () { props.onAddState(countryId); }}>
        + Add State
      </button>

      {states.length === 0 && <p>No states added yet.</p>}

      {states.map(function (state) {
        return (
          <div key={state.id} className="state-box">
            <h3>{state.name}</h3>

            <button onClick={function () { props.onEditState(countryId, state.id); }}>
              Edit
            </button>

            <button onClick={function () { props.onDeleteState(countryId, state.id); }}>
              Delete
            </button>

            <CityList
              countryId={countryId}
              stateId={state.id}
              cities={state.cities}
              onAddCity={props.onAddCity}
              onDeleteCity={props.onDeleteCity}
            />
          </div>
        );
      })}
    </div>
  );
}

export default StateList;
