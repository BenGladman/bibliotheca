import { useData } from "vike-react/useData";
import { BookList, Header, Link } from "#components";
import { viewTransitionStyle } from "#util";

import type { Data } from "./+data.js";

export default function Page() {
  const { books } = useData<Data>();

  return (
    <>
      <Header>
        <div {...viewTransitionStyle(books[0].seriesUrl)}>
          <h1>{books[0].series}</h1>
          <h3>
            <Link href={books[0].authorUrl}>{books[0].authorFullname}</Link>
          </h3>
        </div>
      </Header>
      <BookList books={books} hideAuthor />
    </>
  );
}
