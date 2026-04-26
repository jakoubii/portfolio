// app/head.jsx
export default function Head() {
  return (
    <>
      <meta
        name="description"
        content="Portfolio of Yakoub Boumediene, a professional web developer. Explore projects, technologies, and contact information."
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" sizes="any" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Yakoub Boumediene",
            url: "https://yakoub-boumediene.vercel.app",
            image: "https://yakoub-boumediene.vercel.app/assets/avatar1.webp",
            jobTitle: "Full-Stack Web Developer",
            sameAs: [
              "https://www.instagram.com/ye30b/",
              "https://www.linkedin.com/in/yakoub-boumediene-59705332a/",
            ],
          }),
        }}
      />
    </>
  );
}
