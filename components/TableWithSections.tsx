import { useMemo } from "react";
import { urlCase } from "#util";
import styles from "./TableWithSections.module.css";

interface TableWithSectionsProps<T> {
  items: T[];
  getSectionName?: (item: T) => string;
  SectionNameComponent?: React.ComponentType<{ value: string }>;
  children: (item: T) => React.ReactNode;
}

export function TableWithSections<T>({
  items,
  getSectionName,
  SectionNameComponent,
  children,
}: TableWithSectionsProps<T>) {
  const sections = useMemo<Array<[string, T[]]>>(() => {
    if (!getSectionName) {
      return [["", items]];
    }

    return Map.groupBy(items, (item) => getSectionName(item))
      .entries()
      .toArray();
  }, [items, getSectionName]);

  return (
    <table className={styles.table}>
      {sections.map(([sectionName, sectionItems]) => {
        const id = urlCase(sectionName);

        return (
          <tbody key={sectionName}>
            <tr>
              {sectionName ? (
                <th colSpan={3} aria-label={sectionName} id={id}>
                  <a className={styles.sectionHead} href={`#${id}`}>
                    {SectionNameComponent ? (
                      <SectionNameComponent value={sectionName} />
                    ) : (
                      sectionName
                    )}
                  </a>
                </th>
              ) : (
                <td aria-hidden="true" />
              )}
            </tr>

            {sectionItems.map((item) => children(item))}
          </tbody>
        );
      })}
    </table>
  );
}
