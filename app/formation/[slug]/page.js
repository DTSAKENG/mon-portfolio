import styles from "./page.module.css";
import formations from "@/data/formation.json";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function FormationDetail({params}) {
    const {slug} = await params;
    // Next.js passe automatiquement le slug dans params
   const formation = formations.find((formation) => formation.slug === slug);

    if(!formation){
       notFound();
    }
    return(
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>{formation.title}</h1>
                <p className={styles.description}>{formation.description}</p>
            </div>

            <div className={styles.content}>
                <div className={styles.imageWrapper}>
                    <Image
                        src={formation.image}
                        alt={formation.title}
                        width={800}
                        height={500}
                        className={styles.image}
                        preload={true}
                    />
                </div>

                <div className={styles.details}>
                    <h2>Details</h2>
                    <div className={styles.technologies}>
                        {formation.tags.map((detail, index) =>(
                            <span key={index} className={styles.tech}>{detail}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}