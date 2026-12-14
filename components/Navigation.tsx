import {
  BookIcon,
  BookOpenCheckIcon,
  BookTypeIcon,
  BookUserIcon,
  CalendarIcon,
  GiftIcon,
  HeartIcon,
  LayersIcon,
  LibraryBigIcon,
  MapPinIcon,
  TagIcon,
  UserPenIcon,
} from "lucide-react";
import { Link } from "./Link";
import styles from "./Navigation.module.css";

export function Navigation() {
  return (
    <nav className={styles.nav}>
      <Link href="/author">
        <BookUserIcon />
        <span>By Author</span>
      </Link>
      <Link href="/title">
        <BookTypeIcon />
        <span>By Title</span>
      </Link>
      <Link href="/series">
        <LibraryBigIcon />
        <span>Series</span>
      </Link>
      <Link href="/published">
        <CalendarIcon />
        <span>Published</span>
      </Link>
      <Link href="/tag">
        <TagIcon />
        <span>Tags</span>
      </Link>
      <Link href="/location">
        <MapPinIcon />
        <span>Locations</span>
      </Link>
      <Link href="/read">
        <BookOpenCheckIcon />
        <span>Read</span>
      </Link>
      <Link href="/favourites">
        <HeartIcon />
        <span>Favourites</span>
      </Link>
      <Link href="/tbr">
        <LayersIcon />
        <span>To Be Read</span>
      </Link>
      <Link href="/tag/wishlist">
        <GiftIcon />
        <span>Wishlist</span>
      </Link>
    </nav>
  );
}
