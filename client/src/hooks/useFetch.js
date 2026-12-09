// Referred to recipe-discovery hooks/useFetch.ts: same hook, in JS without TypeScript types
import { useEffect, useState } from "react";
// New: use our apiFetch and token so protected routes work
import { apiFetch } from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";

// Referred to recipe-discovery: give it a path, get back data, loading and error
export default function useFetch(path) {
  const { token } = useAuth(); // New: the logged-in user's token
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // New: changing this number makes the useEffect run again (a refetch)
  const [reloadKey, setReloadKey] = useState(0);

  // Referred to recipe-discovery useFetch: almost line for line
  useEffect(() => {
    let ignore = false; // ignore an old answer if the user left the page

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        // New: apiFetch adds the base URL, the token and the error message
        const json = await apiFetch(path, { token });
        if (!ignore) setData(json);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchData();
    return () => {
      ignore = true;
    }; // cleanup when the page goes away
  }, [path, token, reloadKey]); // New: reloadKey re-runs the fetch
  // New: reload() lets a page ask for fresh data after a create or delete
  return { data, loading, error, reload: () => setReloadKey((k) => k + 1) };
}
