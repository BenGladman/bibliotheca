import { useConfig } from "vike-react/useConfig";
import { render } from "vike/abort";
import { getBooks } from "#util";

import type { PageContextServer } from "vike/types";

export type Data = Awaited<ReturnType<typeof data>>;

export async function data(pageContext: PageContextServer) {
  const config = useConfig();

  const books = await getBooks();
  const filteredBooks = books.filter((b) => b.read.some((t) => t.url === pageContext.urlPathname));

  if (filteredBooks.length === 0) {
    throw render(404);
  }

  const read = filteredBooks[0].read.find((t) => t.url === pageContext.urlPathname);

  if (!read) {
    throw render(404);
  }

  config({
    title: read.description,
  });

  return { read, books: filteredBooks };
}
