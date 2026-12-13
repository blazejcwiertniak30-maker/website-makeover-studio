import { useSyncExternalStore } from "react";
// "ready" passe à vrai quand le générique d'ouverture est terminé.
let ready = false;
const subs = new Set<() => void>();
export function setReady() {
  if (ready) return;
  ready = true;
  subs.forEach((f) => f());
}
export function useReady() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => ready,
    () => false,
  );
}
