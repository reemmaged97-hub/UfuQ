'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const buildYear = new Date().getFullYear();

/** Current year: build year in the HTML, refreshed in the browser. */
export default function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <span className="ltr-nums">{year}</span>;
}
