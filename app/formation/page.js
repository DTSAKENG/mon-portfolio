import Link from "next/link";
import styles from "./page.module.css";
import formations from '@/data/formation.json';
import Image from "next/image";

export default function Formations() {
 
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>MES FORMATIONS</h1>
      <p className={styles.description}>Decouvrez les parcours diplomants d'openclassrooms</p>

      <div className={styles.grid}>
        {formations.map((formation) =>( 
          <Link 
            href={`/formation/${formation.slug}`}
            key={formation.slug}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
                <Image
                  src={formation.image}
                  alt={formation.title}
                  width={800}
                  height={500}
                  className={styles.image}
                />
            </div>
            <h2>{formation.title}</h2>
            <p>{formation.description}</p>
            <div className={styles.tags}>
              {formation.tags.map((tag, index) =>(
                <span key={index}>{tag}</span>
              ))}
            </div>
            <span className={styles.viewMore}>Voir la formation →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}