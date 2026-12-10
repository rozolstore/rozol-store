import type { Metadata } from "next";

const productUrl = "https://eishq.vercel.app";
const imageUrl = "/eishq/images/assaf-arrogate-pink-box.webp";

export const metadata: Metadata = {
  title: "بوكس عساف أروجيت بينك | EISHQ",
  description:
    "اكتشفي بوكس عساف أروجيت بينك من EISHQ. 200 مل + 4 زجاجات ميني، بسعر 1499 جنيه.",
  metadataBase: new URL(productUrl),
  openGraph: {
    title: "بوكس عساف أروجيت بينك | EISHQ",
    description: "أناقة في كل قطرة. اكتشفي بوكس عساف أروجيت بينك.",
    images: [{ url: imageUrl, width: 1200, height: 1200 }],
    type: "website",
    locale: "ar_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "بوكس عساف أروجيت بينك | EISHQ",
    images: [imageUrl],
  },
};

export default function ProductPage() {
  return (
    <main dir="rtl" className="page">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #F6F0E4; }
        .page {
          min-height: 100vh;
          background: #F6F0E4;
          color: #2a1515;
          font-family: Cairo, Arial, sans-serif;
        }
        .header {
          background: #5D2829;
          color: #DCC49D;
          padding: 20px;
          text-align: center;
          border-bottom: 2px solid #DCC49D;
        }
        .logo {
          font-family: Georgia, serif;
          font-size: 34px;
          letter-spacing: 4px;
          font-weight: bold;
        }
        .tagline { font-size: 12px; margin-top: 5px; }
        .container {
          max-width: 1050px;
          margin: auto;
          padding: 35px 18px;
        }
        .product {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 35px;
          align-items: center;
        }
        .photo {
          background: #fffaf1;
          border: 1px solid #DCC49D;
          border-radius: 18px;
          padding: 18px;
          text-align: center;
        }
        .photo img {
          width: 100%;
          max-height: 530px;
          object-fit: contain;
          display: block;
          margin: auto;
        }
        .details h1 {
          color: #5D2829;
          font-size: 34px;
          line-height: 1.5;
          margin: 0 0 12px;
        }
        .brand { color: #8a6a4a; font-size: 14px; }
        .description {
          line-height: 2;
          color: #624b42;
          margin: 20px 0;
        }
        .price {
          color: #5D2829;
          font-size: 34px;
          font-weight: bold;
          margin: 18px 0;
        }
        .old {
          color: #9b8d80;
          font-size: 18px;
          text-decoration: line-through;
          margin-right: 10px;
        }
        .features {
          border-top: 1px solid #DCC49D;
          border-bottom: 1px solid #DCC49D;
          padding: 16px 0;
          line-height: 2.3;
          color: #5D2829;
        }
        .buy {
          display: block;
          text-decoration: none;
          background: #5D2829;
          color: #DCC49D;
          text-align: center;
          padding: 17px;
          border-radius: 9px;
          font-weight: bold;
          font-size: 18px;
          margin-top: 25px;
          border: 1px solid #DCC49D;
        }
        .buy:hover { background: #371818; }
        .note {
          text-align: center;
          color: #725b4d;
          font-size: 13px;
          margin-top: 18px;
          line-height: 2;
        }
        footer {
          background: #371818;
          color: #DCC49D;
          text-align: center;
          padding: 24px;
          margin-top: 35px;
          font-size: 13px;
        }
        @media(max-width:700px) {
          .product { grid-template-columns: 1fr; gap: 22px; }
          .details h1 { font-size: 27px; }
          .container { padding: 22px 14px; }
          .photo img { max-height: 390px; }
        }
      `}</style>

      <header className="header">
        <div className="logo">EISHQ</div>
        <div className="tagline">Elegance in every drop</div>
      </header>

      <section className="container">
        <div className="product">
          <div className="photo">
            <img
              src={imageUrl}
              alt="بوكس عساف أروجيت بينك"
            />
          </div>

          <div className="details">
            <div className="brand">ASSAF COLLECTION</div>
            <h1>بوكس عساف أروجيت بينك</h1>

            <p className="description">
              تجربة عطرية مميزة تجمع بين الفخامة والتنوع،
              في بوكس أنيق يناسب ذوقك ويضيف لمستك الخاصة.
            </p>

            <div className="price">
              1,499 جنيه
              <span className="old">3,000</span>
            </div>

            <div className="features">
              <div>200 مل + 4 زجاجات ميني</div>
              <div>اختيار مميز لمحبي العطور</div>
              <div>الدفع عند الاستلام</div>
              <div>شحن لجميع محافظات مصر</div>
            </div>

            <a
              className="buy"
              href="/eishq/index.html#/p/41"
            >
              اطلب الآن
            </a>

            <div className="note">
              الأناقة في كل قطرة
              <br />
              EISHQ — عشق التفاصيل
            </div>
          </div>
        </div>
      </section>

      <footer>
        EISHQ © جميع الحقوق محفوظة
      </footer>
    </main>
  );
}