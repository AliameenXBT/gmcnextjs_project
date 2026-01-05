import styles from "./page.module.css";
import Image from "next/image";
export default function HomePage() {
  return (
    <div className={styles.container}>
      <h1>Welcome to My Portfolio</h1>
      <p>I build web applications with React & Next.js.</p>

      <Image
        src="/images/profile.png"
        alt="My profile picture"
        width={200}
        height={200}
      />
    </div>
  );
}

