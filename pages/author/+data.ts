import { useConfig } from "vike-react/useConfig";
import { getBooks } from "#util";

export type Data = Awaited<ReturnType<typeof data>>;

export async function data() {
  const config = useConfig();
  const title = "Books by Author";

  config({ title });

  const books = (await getBooks()).toSorted((a, b) => {
    if (a.authorSort === b.authorSort) {
      return a.published - b.published;
    }
    return a.authorSort.localeCompare(b.authorSort);
  });

  return { title, books };
}
