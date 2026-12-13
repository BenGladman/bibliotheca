import { HeartIcon } from "lucide-react";
import styles from "./FavouriteIcon.module.css";

interface FavouriteIconProps {
  value: string | number | undefined;
}

export function FavouriteIcon({ value }: FavouriteIconProps) {
  const favourite = Number(value);

  if (!favourite) {
    return null;
  }

  return (
    <>
      <HeartIcon className={styles.icon} />
      {favourite > 1 && <HeartIcon className={styles.icon} />}
      {favourite > 2 && <HeartIcon className={styles.icon} />}
    </>
  );
}
