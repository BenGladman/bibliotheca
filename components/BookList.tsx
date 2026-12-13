import { GiftIcon, LayersIcon, MessageCircleTextIcon } from "lucide-react";
import styles from "./BookList.module.css";
import { FavouriteIcon } from "./FavouriteIcon";
import { Link } from "./Link";
import { TableWithSections } from "./TableWithSections";

import type { Book } from "#util";

interface BookListProps {
  books: Book[];
  hideAuthor?: boolean;
  hideYear?: boolean;
  hideFavourite?: boolean;
  getSectionName?: (book: Book) => string;
  SectionNameComponent?: React.ComponentType<{ value: string }>;
}

export function BookList({
  books,
  hideAuthor,
  hideYear,
  hideFavourite,
  getSectionName,
  SectionNameComponent,
}: BookListProps) {
  return (
    <TableWithSections
      items={books}
      getSectionName={getSectionName}
      SectionNameComponent={SectionNameComponent}
    >
      {(book) => (
        <tr key={book.title}>
          <td>
            <Link href={book.titleUrl}>{book.title}</Link>
          </td>

          {hideAuthor ? null : (
            <td>
              <Link href={book.authorUrl}>{book.authorFullname}</Link>
            </td>
          )}

          <td className={styles.iconcell}>
            {book.isWishlist ? (
              <GiftIcon />
            ) : book.read.length === 0 ? (
              <LayersIcon />
            ) : book.favourite && !hideFavourite ? (
              <FavouriteIcon value={book.favourite} />
            ) : book.html ? (
              <MessageCircleTextIcon />
            ) : null}
          </td>

          {hideYear ? null : (
            <td className="tabular-nums">
              <Link href={book.decadeUrl} hash={book.published}>
                {book.published}
              </Link>
            </td>
          )}
        </tr>
      )}
    </TableWithSections>
  );
}
