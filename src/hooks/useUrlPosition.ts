import { useSearchParams } from "react-router-dom";

export function useUrlPosition() {
  const [searchParams] = useSearchParams();
  const lat: number | null = Number(searchParams.get("lat"));
  const lng: number | null = Number(searchParams.get("lng"));

  return { lat, lng };
}
