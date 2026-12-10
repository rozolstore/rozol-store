
import type { Metadata } from "next";

const productUrl = "https://eishq.vercel.app";
const imageUrl = "/eishq/images/yara.jpg";

export const metadata: Metadata = {
  title: "يارا من لطافة | EISHQ",
  description: "اكتشفي عطر Yara من Lattafa بسعر 899 جنيه من EISHQ.",
  metadataBase: new URL(productUrl),
  openGraph: {
    title: "يارا من لطافة | EISHQ",
    description: "أناقة في كل قطرة. عطر Yara من Lattafa.",
    images: [{ url: imageUrl, width: 1200, height: 1200 }],
    type: "website",
    locale: "ar_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "يارا من لطافة | EISHQ",
    images: [imageUrl],
  },
};

export default function YaraPage() {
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
            <img src={imageUrl} alt="عطر يارا من لطافة" />
          </div>

          <div className="details">
            <div className="brand">LATTAFA COLLECTION</div>
            <h1>عطر Yara من لطافة</h1>

            <p className="description">
              اكتشفي سحر عطر يارا من لطافة، واختاري لمستك
              العطرية المميزة مع EISHQ.
            </p>

            <div className="price">
              899 جنيه
              <span className="old">1600</span>
            </div>

            <div className="features">
              <div>عطر نسائي من Lattafa</div>
              <div>اختيار مميز لعشاق العطور</div>
              <div>الدفع عند الاستلام</div>
              <div>شحن لجميع محافظات مصر</div>
            </div>

            <a className="buy" href="/eishq/index.html#/p/6">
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

      <footer>EISHQ © جميع الحقوق محفوظة</footer>
    </main>
  );
}
