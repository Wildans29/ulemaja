"use client";
import { FloatingDock, type DockProps } from "../../shared/FloatingDock";
import styles from "./navigation.module.css";

const paths = {
  mempelai: "M12 21 3 12C-2 4 8 0 12 7 16 0 26 4 21 12Z",
  acara: "M3 5H21V21H3ZM3 10H21M7 2V7M17 2V7",
  galeri: "M3 3H21V21H3ZM3 17 9 11 14 16 17 13 21 17M15 7H17",
  rsvp: "M3 3H21V17H10L4 22V17H3Z",
  hadiah: "M3 9H21V21H3ZM2 5H22V9H2ZM12 5V21M12 5C3 5 6 -2 12 5 18 -2 21 5 12 5",
  kisah: "M4 4H11L12 6 13 4H20V20H13L12 22 11 20H4Z",
  panduan: "M12 11V19M12 5V7M12 22A10 10 0 1 0 12 2A10 10 0 1 0 12 22",
};

export function Navigation(props: DockProps) {
  return (
    <FloatingDock
      {...props}
      styles={styles}
      paths={paths}
      extraIds={["kisah", "panduan"]}
      menuId="minimalist-extra"
    />
  );
}
