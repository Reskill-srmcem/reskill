import { useQuery } from "@tanstack/react-query";
import { fetchEvent, fetchEvents } from "./events";
export const useEvents = () => useQuery({ queryKey: ["events"], queryFn: fetchEvents });
export const useEvent = (slug: string) => useQuery({ queryKey: ["events", slug], queryFn: () => fetchEvent(slug) });
