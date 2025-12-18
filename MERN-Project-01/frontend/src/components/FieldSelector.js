export default function FieldSelector({ visibleFields, setVisibleFields }) {
  return (
    <div className="border p-2 mt-2">
      <strong>Customize Fields:</strong><br />
      {Object.keys(visibleFields).map(field => (
        <label key={field} className="me-3">
          <input
            type="checkbox"
            checked={visibleFields[field]}
            onChange={() =>
              setVisibleFields({
                ...visibleFields,
                [field]: !visibleFields[field]
              })
            }
          />{" "}
          {field}
        </label>
      ))}
    </div>
  );
}
