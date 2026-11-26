import Head from "next/head";
import Link from "next/link";

const posts = [
  {
    href: "/blog/guide-psn-cameroun",
    title: "Comment acheter une carte PSN au Cameroun en 2026 ?",
    excerpt: "Pas de carte Visa ? Achetez vos cartes PSN en FCFA avec MTN MoMo, Orange Money ou PayPal, et recevez le code sous 15 à 30 minutes.",
  },
  {
    href: "/blog/acheter-robux-cameroun",
    title: "Où acheter des Robux au Cameroun en FCFA ?",
    excerpt: "Rechargez Roblox en FCFA avec MTN MoMo ou Orange Money. Livraison du code par email et WhatsApp, sans mot de passe du compte.",
  },
];

export default function BlogIndex() {
  return (
    <>
      <Head>
        <title>Blog | CHREOL EMPIRE — Cartes PSN et Robux au Cameroun</title>
        <meta name="description" content="Guides pour acheter une carte PSN ou des Robux au Cameroun en FCFA, avec MTN MoMo, Orange Money, PayPal ou crypto." />
        <meta property="og:title" content="Blog CHREOL EMPIRE" />
        <meta property="og:description" content="Guides PSN et Robux pour les joueurs au Cameroun." />
        <meta property="og:type" content="website" />
      </Head>
      <section className="blog-page">
        <h1>Blog</h1>
        <p>Guides pratiques pour acheter vos cartes cadeaux et crédits jeu au Cameroun, en francs CFA.</p>
        <div className="blog-grid">
          {posts.map(post => (
            <article key={post.href} className="blog-card">
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <Link href={post.href} className="btn-buy">Lire la suite</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
