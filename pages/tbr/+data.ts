import { useConfig } from "vike-react/useConfig";
import { getBooks } from "#util";

export type Data = Awaited<ReturnType<typeof data>>;

export async function data() {
  const config = useConfig();
  const title = "To Be Read Pile";
  config({ title });

  const allBooks = await getBooks();

  const filteredBooks = allBooks.filter((b) => b.read.length === 0 && !b.isWishlist);

  const booksMap = new Map(filteredBooks.map((b) => [b.titleUrl, b]));

  const books = [...booksMap.values()];

  return { title, books };
}
