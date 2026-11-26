// A label wrapping a text input
export default function Field({ label, id, ...rest }) {
  return (
    <label>
      {label}
      <input id={id} {...rest} />
    </label>
  );
}
