import { useData } from "vike-react/useData";
import { BookList, Header } from "#components";
import { viewTransitionStyle } from "#util";

import type { Data } from "./+data.js";

export default function Page() {
  const { location, books } = useData<Data>();

  return (
    <>
      <Header>
        <h1 {...viewTransitionStyle(location.url)}>{location.location}</h1>
      </Header>
      <BookList books={books} />
    </>
  );
}
