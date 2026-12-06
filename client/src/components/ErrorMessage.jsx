// Referred to recipe-discovery components/ErrorMessage.tsx: shows when a request fails
export default function ErrorMessage({ message = "Something went wrong" }) {
  return <div className="status status-error">Error: {message}</div>;
}
