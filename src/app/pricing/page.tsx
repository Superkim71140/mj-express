import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/seo/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildFAQSchema, buildMovingCompanySchema } from "@/lib/seo/schema";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = buildPageMetadata({
  title: "ราคาค่าบริการรถรับจ้าง ย้ายบ้าน ย้ายคอนโด ส่งมอเตอร์ไซค์ | MJ-TH Express",
  description:
    "เช็คอัตราค่าบริการรถกระบะรับจ้าง 4 ล้อตู้ทึบ ย้ายบ้าน หอพัก คอนโด ขนส่งมอเตอร์ไซค์ คิดราคาตามระยะทางจริง เริ่มต้น 1,000 บาท พร้อมคนยกของ โทร 095-583-0371",
  canonicalPath: "/pricing",
  ogImage: "/assets/images/best.webp",
  ogImageAlt: "ราคาค่าบริการรถรับจ้าง MJ-TH Express",
});

const pricingFaqs = [
  {
    question: "ค่าบริการรถรับจ้างคิดคำนวณจากอะไรบ้าง?",
    answer:
      "ราคาค่าบริการคิดคำนวณจากระยะทางจริงตาม GPS ชนิดของสิ่งของ ขนาดรถกระบะตู้ทึบที่ใช้ และจำนวนพนักงานช่วยยกของ โดยจะประเมินราคาจบก่อนเริ่มงาน ไม่มีค่าบริการแอบแฝง",
  },
  {
    question: "ราคานี้รวมค่าน้ำมันและค่าคนขับรถแล้วหรือยัง?",
    answer:
      "รวมค่าน้ำมันและคนขับรถเรียบร้อยแล้ว หากลูกค้าต้องการพนักงานช่วยยกของเพิ่มเติม สามารถแจ้งเพื่อรวมในใบเสนอราคาได้ทันที",
  },
  {
    question: "ส่งมอเตอร์ไซค์ไปต่างจังหวัดคิดราคาอย่างไร?",
    answer:
      "มอเตอร์ไซค์ทั่วไปขนาด 100-150cc ราคาเริ่มต้นประมาณ 1,200 - 1,500 บาท สำหรับบิ๊กไบค์หรือรถคลาสสิคราคาเริ่มต้นประมาณ 2,500 บาท ขึ้นอยู่กับขนาดรถและระยะทางปลายทาง",
  },
  {
    question: "มีมัดจำก่อนเริ่มงานหรือไม่ และชำระเงินอย่างไร?",
    answer:
      "การจองคิวงานล่วงหน้ามีค่ามัดจำเพื่อล็อคคิวรถตามข้อตกลง และชำระส่วนที่เหลือเมื่อขนย้ายสิ่งของถึงปลายทางเรียบร้อยแล้ว",
  },
  {
    question: "หากต้องขึ้นบันไดหลายชั้นหรือไม่มีลิฟต์ มีค่าบริการเพิ่มไหม?",
    answer:
      "หากไม่มีลิฟต์และต้องยกของขึ้นบันไดตั้งแต่ชั้น 3 ขึ้นไป รบกวนแจ้งเจ้าหน้าที่ล่วงหน้า เพื่อประเมินจำนวนทีมงานให้เหมาะสมกับหน้างานจริง",
  },
];

export default function PricingPage() {
  const breadcrumbs = [
    { name: "หน้าแรก", href: "/" },
    { name: "ราคาค่าบริการ", href: "/pricing" },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const faqSchema = buildFAQSchema(pricingFaqs);
  const movingCompanySchema = buildMovingCompanySchema();

  const baseMovingRates = [
    {
      title: "รถกระบะตู้ทึบ (เฉพาะตัวรถ + คนขับ)",
      price: "1,000",
      unit: "บาท / เที่ยวเริ่มต้น",
      desc: "เหมาะสำหรับลูกค้าที่มีคนช่วยยกของเอง หรือของน้อยชิ้น เช่น กล่องพัสดุ กระเป๋าเดินทาง",
      features: [
        "รถกระบะ 4 ล้อตู้ทึบหลังคาสูง 2.1 เมตร",
        "ตู้ปิดมิดชิด กันแดด กันฝน 100%",
        "คนขับดูแลจัดเรียงของในตู้รถ",
        "เหมาะกับย้ายหอพักขนาดเล็ก หรือขนส่งสินค้า",
      ],
      badge: "ประหยัดสุด",
      badgeClass: "bg-secondary",
    },
    {
      title: "รถกระบะตู้ทึบ + คนยกของ 1 คน",
      price: "1,500",
      unit: "บาท / เที่ยวเริ่มต้น",
      desc: "คนขับและทีมงานช่วยยก ประคองของชิ้นใหญ่ ปลอดภัย ไม่เหนื่อยแรง",
      features: [
        "รถกระบะตู้ทึบความสูง 2.1 เมตร",
        "พนักงานช่วยยกของ 1 คน + คนขับช่วยประคอง",
        "มีแอร์บับเบิ้ลและสายรัดกันกระแทก",
        "เหมาะกับย้ายคอนโด ห้องสตูดิโอ เฟอร์นิเจอร์ 1-2 ชิ้น",
      ],
      badge: "ยอดนิยม",
      badgeClass: "bg-primary",
      featured: true,
    },
    {
      title: "รถกระบะตู้ทึบ + คนยกของ 2 คน",
      price: "2,000",
      unit: "บาท / เที่ยวเริ่มต้น",
      desc: "ทีมงานยกของหนัก ตู้ เตียง ที่นอน โซฟา จัดวางถึงที่อย่างมืออาชีพ",
      features: [
        "รถกระบะตู้ทึบความสูง 2.1 เมตร",
        "ทีมงานช่วยยกของหนัก 2 คนเต็มเวลา",
        "ถอด-ประกอบเฟอร์นิเจอร์ชิ้นพื้นฐาน",
        "เหมาะกับย้ายบ้านเดี่ยว ทาวน์โฮม ออฟฟิศ สำนักงาน",
      ],
      badge: "ครบวงจร",
      badgeClass: "bg-dark",
    },
  ];

  const motorcycleRates = [
    {
      type: "รถมอเตอร์ไซค์ขนาดเล็ก / ทั่วไป",
      size: "100cc – 150cc (เช่น Wave, Scoopy, Click, Fazzio)",
      price: "1,200 – 1,500",
      features: "ห่อหุ้มกันรอย ล็อคล้อแน่นหนาในตู้ทึบ รับ-ส่งถึงหน้าบ้าน",
    },
    {
      type: "รถมอเตอร์ไซค์ขนาดกลาง / ออโตเมติกพรีเมียม",
      size: "150cc – 350cc (เช่น PCX, ADV, NMAX, XMAX, Forza)",
      price: "1,800 – 2,500",
      features: "ซีลโฟมกันรอยแฟริ่ง มัดสลิง 4 จุด แน่นหนาพิเศษ",
    },
    {
      type: "รถบิ๊กไบค์ / รถคลาสสิค / บิ๊กสกู๊ตเตอร์",
      size: "400cc – 1000cc+ (เช่น Z900, CBR, Vespa, Harley)",
      price: "2,500 – 3,500",
      features: "ดูแลระดับ VIP ใช้สายรัดมาตรฐานยุโรป พร้อมคนขับชำนาญการ",
    },
  ];

  const provincialEstimates = [
    { zone: "ในเขตกรุงเทพฯ และปริมณฑล (บางแค, หนองแขม, พระราม 2, นนทบุรี)", price: "เริ่มต้น 1,000 บาท" },
    { zone: "กรุงเทพฯ ⇄ ภาคกลาง / ตะวันตก (นครปฐม, สมุทรสาคร, อยุธยา, ราชบุรี)", price: "เริ่มต้น 1,200 – 2,500 บาท" },
    { zone: "กรุงเทพฯ ⇄ ภาคตะวันออก (ชลบุรี, พัทยา, ระยอง)", price: "เริ่มต้น 3,000 – 4,500 บาท" },
    { zone: "กรุงเทพฯ ⇄ ภาคอีสาน (โคราช, ขอนแก่น, อุดรธานี, อุบลฯ)", price: "เริ่มต้น 5,500 – 10,500 บาท" },
    { zone: "กรุงเทพฯ ⇄ ภาคเหนือ (นครสวรรค์, พิษณุโลก, เชียงใหม่)", price: "เริ่มต้น 6,000 – 12,000 บาท" },
    { zone: "กรุงเทพฯ ⇄ ภาคใต้ (หัวหิน, ประจวบฯ, สุราษฎร์ฯ, ภูเก็ต, หาดใหญ่)", price: "เริ่มต้น 5,000 – 15,000 บาท" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema, faqSchema, movingCompanySchema]} />

      {/* Hero Header */}
      <header
        className="hero-local text-center py-5 text-white position-relative"
        style={{ background: "var(--blue-gradient)" }}
      >
        <div className="container py-4">
          <Breadcrumbs items={breadcrumbs} />
          <span className="badge bg-warning text-dark mb-2 px-3 py-2 fw-bold" style={{ fontSize: "0.9rem" }}>
            <i className="bi bi-tag-fill me-1"></i> อัตราค่าบริการมาตรฐาน ตรงไปตรงมา
          </span>
          <h1 className="display-4 fw-bold mb-3" style={{ fontFamily: "var(--font-prompt)" }}>
            ราคาค่าบริการรถรับจ้างและขนส่ง
          </h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: "800px", opacity: 0.95 }}>
            บริการรถกระบะ 4 ล้อตู้ทึบ ขนของ ย้ายบ้าน ย้ายหอพัก คอนโด ส่งมอเตอร์ไซค์ทั่วไทย
            ประเมินราคาตามระยะทางจริง ปรึกษาและเช็คราคาฟรี โทร 095-583-0371
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <a
              href={siteConfig.phoneHref}
              className="btn btn-danger btn-lg rounded-pill px-4 py-2.5 fw-bold shadow"
            >
              <i className="bi bi-telephone-fill me-2"></i> โทร {siteConfig.phone}
            </a>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-lg rounded-pill px-4 py-2.5 fw-bold shadow"
            >
              <i className="bi bi-line me-2"></i> ส่งรูปประเมินราคาทาง LINE
            </a>
          </div>
        </div>
      </header>

      {/* Main Pricing Cards: Local Moving */}
      <section className="py-5 bg-light">
        <div className="container" style={{ maxWidth: "1200px" }}>
          <SectionTitle
            title="แพ็กเกจรถรับจ้างขนย้ายทั่วไป"
            subtitle="เลือกแพ็กเกจที่เหมาะกับปริมาณสิ่งของและความสะดวกของคุณ"
          />

          <div className="row g-4 justify-content-center mt-2">
            {baseMovingRates.map((rate, idx) => (
              <div className="col-lg-4 col-md-6" key={idx}>
                <div
                  className={`card h-100 border-0 rounded-4 shadow-sm p-4 d-flex flex-column ${
                    rate.featured ? "border border-2 border-primary position-relative" : ""
                  }`}
                  style={{ backgroundColor: "#ffffff" }}
                >
                  {rate.featured && (
                    <div
                      className="position-absolute top-0 start-50 translate-middle badge bg-primary px-3 py-1.5 rounded-pill shadow-sm"
                      style={{ fontSize: "0.85rem" }}
                    >
                      แนะนำสำหรับย้ายคอนโด / ห้องพัก
                    </div>
                  )}

                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className={`badge ${rate.badgeClass} px-3 py-1.5 rounded-pill`}>{rate.badge}</span>
                    <i className="bi bi-truck text-primary" style={{ fontSize: "1.5rem" }}></i>
                  </div>

                  <h3 className="h5 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                    {rate.title}
                  </h3>
                  <p className="text-muted small mb-4">{rate.desc}</p>

                  <div className="mb-4 pb-3 border-bottom">
                    <span className="text-muted small">เริ่มต้น</span>
                    <div className="d-flex align-items-baseline gap-1">
                      <span className="display-6 fw-bold text-primary" style={{ fontFamily: "var(--font-prompt)" }}>
                        ฿{rate.price}
                      </span>
                      <span className="text-muted small">/ เที่ยว</span>
                    </div>
                    <span className="text-muted" style={{ fontSize: "0.8rem" }}>
                      *ประเมินตามระยะทางจริงในเขต กทม.-ปริมณฑล
                    </span>
                  </div>

                  <ul className="list-unstyled d-flex flex-column gap-2 mb-4 flex-grow-1">
                    {rate.features.map((feat, fIdx) => (
                      <li key={fIdx} className="d-flex align-items-start gap-2 small text-secondary">
                        <i className="bi bi-check-circle-fill text-success mt-0.5"></i>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={siteConfig.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${rate.featured ? "btn-primary" : "btn-outline-primary"} rounded-pill w-100 py-2.5 fw-bold`}
                  >
                    <i className="bi bi-line me-1"></i> สอบถามคิวงานนี้
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Motorcycle Transport Rates */}
      <section className="py-5 bg-white border-top">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <SectionTitle
            title="อัตราค่าบริการขนส่งมอเตอร์ไซค์ทั่วไทย"
            subtitle="ระบบตู้ทึบป้องกันแดดฝน ห่อหุ้มกันรอยหนาพิเศษ ล็อคล้อแน่นหนา ปลอดภัยตลอดเส้นทาง"
          />

          <div className="table-responsive shadow-sm rounded-4 border overflow-hidden mt-4">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col" className="py-3 ps-4" style={{ fontFamily: "var(--font-prompt)" }}>
                    ประเภทรถมอเตอร์ไซค์
                  </th>
                  <th scope="col" className="py-3" style={{ fontFamily: "var(--font-prompt)" }}>
                    ขนาดเครื่องยนต์ / รุ่นตัวอย่าง
                  </th>
                  <th scope="col" className="py-3 text-center" style={{ fontFamily: "var(--font-prompt)" }}>
                    ราคาเริ่มต้น
                  </th>
                  <th scope="col" className="py-3 pe-4" style={{ fontFamily: "var(--font-prompt)" }}>
                    การดูแลความปลอดภัย
                  </th>
                </tr>
              </thead>
              <tbody>
                {motorcycleRates.map((item, idx) => (
                  <tr key={idx}>
                    <td className="ps-4 py-3 fw-bold text-dark">{item.type}</td>
                    <td className="py-3 text-muted small">{item.size}</td>
                    <td className="py-3 text-center">
                      <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 fs-6 fw-bold rounded-pill">
                        ฿{item.price}
                      </span>
                    </td>
                    <td className="pe-4 py-3 text-secondary small">{item.features}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 rounded-4 bg-light border d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
            <div>
              <h4 className="h6 fw-bold mb-1" style={{ fontFamily: "var(--font-prompt)" }}>
                ต้องการส่งมอเตอร์ไซค์ข้ามจังหวัดด่วน?
              </h4>
              <p className="text-muted small mb-0">
                ส่งตรงถึงหน้าบ้าน ไม่ต้องไปรับเองที่สถานีขนส่ง พร้อมดูแลแบบ VIP ปลอดภัย 100%
              </p>
            </div>
            <Link href="/motorcycle-transport" className="btn btn-outline-primary rounded-pill px-4 py-2 text-nowrap fw-bold">
              ดูรายละเอียดขนส่งมอเตอร์ไซค์ <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Provincial Long-Haul Estimates */}
      <section className="py-5 bg-light border-top">
        <div className="container" style={{ maxWidth: "1000px" }}>
          <SectionTitle
            title="ประมาณการค่าขนส่งวิ่งตรงข้ามจังหวัด (เหมาคัน)"
            subtitle="บริการแบบเหมาคัน วิ่งตรงจากกรุงเทพฯ และปริมณฑล สู่ทุกภูมิภาคทั่วไทย ไม่ปะปนกับของผู้อื่น"
          />

          <div className="row g-3 mt-3">
            {provincialEstimates.map((row, idx) => (
              <div className="col-md-6" key={idx}>
                <div className="p-3 bg-white rounded-3 border shadow-sm d-flex justify-content-between align-items-center h-100">
                  <div className="pe-2">
                    <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                    <span className="fw-semibold text-dark small">{row.zone}</span>
                  </div>
                  <span className="badge bg-success bg-opacity-10 text-success fw-bold text-nowrap py-2 px-3 rounded-pill">
                    {row.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link href="/routes" className="btn btn-outline-secondary rounded-pill px-4 py-2 small fw-bold">
              ดูข้อมูลทั้ง 18 เส้นทางขนส่งข้ามจังหวัด <i className="bi bi-compass ms-1"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Pricing Factors */}
      <section className="py-5 bg-white border-top">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <SectionTitle
            title="4 ปัจจัยในการประเมินราคาที่โปร่งใส"
            subtitle="เพื่อให้ลูกค้าได้ราคาที่ตรงกับความเป็นจริงที่สุด ไม่มีบวกเพิ่มหน้างาน"
          />

          <div className="row g-4 mt-2">
            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-4 border bg-light h-100 text-center">
                <div
                  className="rounded-circle bg-primary bg-opacity-10 text-primary mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", fontSize: "1.5rem" }}
                >
                  <i className="bi bi-signpost-2"></i>
                </div>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  1. ระยะทางจริง
                </h4>
                <p className="text-muted small mb-0">
                  คำนวณจากพิกัดจุดรับและจุดส่งจริงตามแผนที่ทางหลวง ไม่มีค่าใช้จ่ายแอบแฝง
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-4 border bg-light h-100 text-center">
                <div
                  className="rounded-circle bg-primary bg-opacity-10 text-primary mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", fontSize: "1.5rem" }}
                >
                  <i className="bi bi-boxes"></i>
                </div>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  2. ปริมาณและขนาดสิ่งของ
                </h4>
                <p className="text-muted small mb-0">
                  ประเมินตามความสูงและพื้นที่บรรทุกของรถกระบะ 4 ล้อตู้ทึบ (ความสูงตู้ 2.1 ม.)
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-4 border bg-light h-100 text-center">
                <div
                  className="rounded-circle bg-primary bg-opacity-10 text-primary mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", fontSize: "1.5rem" }}
                >
                  <i className="bi bi-people-fill"></i>
                </div>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  3. จำนวนคนช่วยยก
                </h4>
                <p className="text-muted small mb-0">
                  ลูกค้าสามารถเลือกได้ตามความสะดวก ทั้งมีคนช่วยยกเอง หรือใช้ทีมงาน 1-2 คน
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="p-4 rounded-4 border bg-light h-100 text-center">
                <div
                  className="rounded-circle bg-primary bg-opacity-10 text-primary mx-auto mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", fontSize: "1.5rem" }}
                >
                  <i className="bi bi-building"></i>
                </div>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  4. สภาพหน้างาน
                </h4>
                <p className="text-muted small mb-0">
                  ชั้นอาคารที่พักอาศัย การมีลิฟต์ขนของหรือบันได และระยะทางการเดินยกของ
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5 bg-light border-top">
        <div className="container" style={{ maxWidth: "850px" }}>
          <SectionTitle
            title="คำถามที่พบบ่อยเกี่ยวกับราคา"
            subtitle="ข้อสงสัยทั่วไปเกี่ยวกับการคิดค่าบริการและการชำระเงิน"
          />

          <div className="accordion mt-4 shadow-sm rounded-4 overflow-hidden" id="pricingFaqAccordion">
            {pricingFaqs.map((faq, idx) => (
              <div className="accordion-item border-0 border-bottom" key={idx}>
                <h3 className="accordion-header" id={`heading-${idx}`}>
                  <button
                    className={`accordion-button ${idx !== 0 ? "collapsed" : ""} fw-bold text-dark`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse-${idx}`}
                    aria-expanded={idx === 0 ? "true" : "false"}
                    aria-controls={`collapse-${idx}`}
                    style={{ fontFamily: "var(--font-prompt)" }}
                  >
                    <i className="bi bi-question-circle text-primary me-2"></i>
                    {faq.question}
                  </button>
                </h3>
                <div
                  id={`collapse-${idx}`}
                  className={`accordion-collapse collapse ${idx === 0 ? "show" : ""}`}
                  aria-labelledby={`heading-${idx}`}
                  data-bs-parent="#pricingFaqAccordion"
                >
                  <div className="accordion-body text-secondary" style={{ lineHeight: "1.7" }}>
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Block */}
      <section className="py-5 bg-white border-top text-center">
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="p-5 rounded-4 shadow-sm bg-light border">
            <h3 className="fw-bold mb-3" style={{ fontFamily: "var(--font-prompt)" }}>
              พร้อมเช็คราคาและจองคิวรถรับจ้าง?
            </h3>
            <p className="text-muted mb-4">
              เพียงแอดไลน์ส่งรูปสิ่งของและแจ้งพิกัดต้นทาง-ปลายทาง เจ้าหน้าที่พร้อมคำนวณราคาที่แน่นอนให้ทันที
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a
                href={siteConfig.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-lg rounded-pill px-5 py-3 fw-bold shadow-sm"
              >
                <i className="bi bi-line me-2"></i> ประเมินราคาผ่าน LINE (ID: {siteConfig.lineId})
              </a>
              <a
                href={siteConfig.phoneHref}
                className="btn btn-outline-danger btn-lg rounded-pill px-4 py-3 fw-bold"
              >
                <i className="bi bi-telephone-fill me-2"></i> โทร {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
