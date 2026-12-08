import Image from "next/image";
import styles from "./showcase.module.css";

export function SmartphoneMockup({ src, alt, position, featured }: {
  src: string; alt: string; position: "cover" | "content"; featured: boolean;
}) {
  return (
    <div className={`${styles.phone} ${styles[position]}`}>
      <div className={styles.screen}>
        <Image src={src} alt={alt} width={390} height={844}
          sizes={featured ? "(min-width: 1000px) 190px, 140px" : "(min-width: 680px) 145px, 33vw"}
          loading={featured ? "eager" : "lazy"} />
        <span className={styles.camera} aria-hidden="true" />
      </div>
    </div>
  );
}
