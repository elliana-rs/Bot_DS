import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <span className={styles.badge}>WhatsApp • Triagem &amp; Demonstração</span>
        <h1 className={styles.title}>Bot DS</h1>
        <p className={styles.description}>
          Painel de atendimento para acompanhar conversas com clientes e gerenciar demandas em tempo real.
        </p>
        <Link href="/painel" className={styles.button}>
          Acessar painel da equipe →
        </Link>
      </section>
    </main>
  );
}