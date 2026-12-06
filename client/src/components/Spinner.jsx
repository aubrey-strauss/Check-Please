// Referred to recipe-discovery components/Spinner.tsx: shows while data loads
export default function Spinner({ message = "Loading..." }) {
  return <div className="status">{message}</div>;
}
