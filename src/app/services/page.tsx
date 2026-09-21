import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/lib/seo/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildItemListSchema, buildMovingCompanySchema } from "@/lib/seo/schema";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = buildPageMetadata({
  title: "บริการรถรับจ้าง ขนของ ย้ายบ้าน คอนโด ส่งมอเตอร์ไซค์ ทั่วไทย | MJ-TH Express",
  description:
    "รวม 10 บริการรถรับจ้างขนของครบวงจร MJ-TH Express รถกระบะ 4 ล้อตู้ทึบ ย้ายบ้าน หอพัก คอนโด ส่งมอเตอร์ไซค์ ขนส่งสินค้า พร้อมทีมงานช่วยยก โทร 095-583-0371",
  canonicalPath: "/services",
  ogImage: "/assets/images/best.webp",
  ogImageAlt: "บริการรถรับจ้างทั้งหมด MJ-TH Express",
});

// Map service icons based on category
function getServiceIcon(slug: string): string {
  switch (slug) {
    case "moving-house":
      return "bi-house-check-fill";
    case "condo-moving":
      return "bi-building-fill";
    case "dorm-moving":
      return "bi-backpack4-fill";
    case "office-moving":
      return "bi-briefcase-fill";
    case "motorcycle-transport":
      return "bi-bicycle";
    case "covered-pickup-truck":
      return "bi-truck";
    case "furniture-moving":
      return "bi-lamp-fill";
    case "appliance-moving":
      return "bi-tv-fill";
    case "pickup-truck-transport":
      return "bi-box-seam-fill";
    case "pet-transport":
      return "bi-heart-fill";
    default:
      return "bi-truck";
  }
}

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "หน้าแรก", href: "/" },
    { name: "บริการขนย้าย", href: "/services" },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const movingCompanySchema = buildMovingCompanySchema();

  // Canonical URLs for each service (crucial: motorcycle-transport canonical is /motorcycle-transport)
  const itemListSchema = buildItemListSchema(
    servicesData.map((service) => ({
      name: service.serviceNameThai,
      url: service.slug === "motorcycle-transport" ? "/motorcycle-transport" : `/services/${service.slug}`,
    }))
  );

  return (
    <>
      <JsonLd data={[breadcrumbSchema, itemListSchema, movingCompanySchema]} />

      {/* Hero Header */}
      <header
        className="hero-local text-center py-5 text-white position-relative"
        style={{ background: "var(--blue-gradient)" }}
      >
        <div className="container py-4">
          <Breadcrumbs items={breadcrumbs} />
          <span className="badge bg-warning text-dark mb-2 px-3 py-2 fw-bold" style={{ fontSize: "0.9rem" }}>
            <i className="bi bi-grid-fill me-1"></i> บริการขนย้ายมาตรฐานครบวงจร
          </span>
          <h1 className="display-4 fw-bold mb-3" style={{ fontFamily: "var(--font-prompt)" }}>
            บริการรถรับจ้างและขนส่งทั้งหมด
          </h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: "800px", opacity: 0.95 }}>
            MJ-TH Express ให้บริการรถกระบะ 4 ล้อตู้ทึบรับจ้าง ย้ายบ้าน ย้ายหอพัก คอนโด ขนย้ายเฟอร์นิเจอร์
            และขนส่งมอเตอร์ไซค์ทั่วไทย พร้อมทีมงานช่วยยกของมืออาชีพ ปลอดภัย ตรงเวลา
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link href="/pricing" className="btn btn-warning btn-lg rounded-pill px-4 py-2.5 fw-bold text-dark shadow">
              <i className="bi bi-tag-fill me-1"></i> ตรวจสอบอัตราค่าบริการ
            </Link>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-lg rounded-pill px-4 py-2.5 fw-bold shadow"
            >
              <i className="bi bi-line me-1"></i> ปรึกษาและจองคิวด่วน
            </a>
          </div>
        </div>
      </header>

      {/* 10 Services Grid */}
      <section className="py-5 bg-light">
        <div className="container" style={{ maxWidth: "1200px" }}>
          <SectionTitle
            title="10 บริการขนย้ายเฉพาะทาง"
            subtitle="เลือกบริการที่ตอบโจทย์ความต้องการ เพื่อการดูแลที่ตรงจุดและคุ้มค่าที่สุด"
          />

          <div className="row g-4 mt-3">
            {servicesData.map((service) => {
              // Canonical route routing: /motorcycle-transport vs /services/[slug]
              const targetHref =
                service.slug === "motorcycle-transport" ? "/motorcycle-transport" : `/services/${service.slug}`;
              const iconClass = getServiceIcon(service.slug);

              return (
                <div className="col-md-6 col-lg-4" key={service.slug}>
                  <div className="card h-100 border-0 shadow-sm rounded-4 p-4 d-flex flex-column bg-white transition-all hover-shadow">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div
                        className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center"
                        style={{ width: "52px", height: "52px", fontSize: "1.4rem" }}
                      >
                        <i className={`bi ${iconClass}`}></i>
                      </div>
                      {service.slug === "motorcycle-transport" ? (
                        <span className="badge bg-danger rounded-pill px-3 py-1">ส่งด่วนทั่วไทย</span>
                      ) : (
                        <span className="badge bg-light text-secondary border rounded-pill px-3 py-1">
                          รถกระบะ 4 ล้อตู้ทึบ
                        </span>
                      )}
                    </div>

                    <h3 className="h5 fw-bold text-dark mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                      {service.serviceNameThai}
                    </h3>

                    <p className="text-muted small mb-3 flex-grow-1" style={{ lineHeight: "1.6" }}>
                      {service.description.slice(0, 140)}...
                    </p>

                    {/* Suitable for badges */}
                    <div className="mb-4">
                      <div className="d-flex flex-wrap gap-1">
                        {service.suitableFor.slice(0, 2).map((item, idx) => (
                          <span
                            key={idx}
                            className="badge bg-primary bg-opacity-10 text-primary fw-normal"
                            style={{ fontSize: "0.75rem" }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-top mt-auto d-flex justify-content-between align-items-center">
                      <span className="text-muted small">
                        <i className="bi bi-shield-check text-success me-1"></i> มีคนช่วยยก
                      </span>
                      <Link
                        href={targetHref}
                        className="btn btn-outline-primary btn-sm rounded-pill px-3 py-1.5 fw-semibold"
                      >
                        ดูข้อมูลบริการ <i className="bi bi-arrow-right ms-1"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fleet & Standard Section */}
      <section className="py-5 bg-white border-top">
        <div className="container" style={{ maxWidth: "1000px" }}>
          <SectionTitle
            title="มาตรฐานรถและอุปกรณ์ของ MJ-TH Express"
            subtitle="มั่นใจในความปลอดภัยของสิ่งของทุกชิ้น ด้วยอุปกรณ์ป้องกันระดับมืออาชีพ"
          />

          <div className="row g-4 mt-2">
            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light border text-center h-100">
                <i className="bi bi-shield-shaded text-primary fs-1 mb-2"></i>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  ตู้ทึบอะลูมิเนียมมาตรฐาน
                </h4>
                <p className="text-muted small mb-0">
                  ความสูงตู้ 2.1 เมตร ป้องกันแดด ฝุ่น และฝนได้อย่างมั่นใจ พร้อมล็อกแน่นหนา
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light border text-center h-100">
                <i className="bi bi-layers-fill text-primary fs-1 mb-2"></i>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  วัสดุห่อหุ้มกันกระแทก
                </h4>
                <p className="text-muted small mb-0">
                  มีฟิล์มยืด แอร์บับเบิ้ล ผ้าห่มหนาสำหรับเฟอร์นิเจอร์ และสายรัดสลิงแรงดึงสูง
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light border text-center h-100">
                <i className="bi bi-clock-history text-primary fs-1 mb-2"></i>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  สแตนบาย 24 ชั่วโมง
                </h4>
                <p className="text-muted small mb-0">
                  พร้อมรับงานด่วนรอบดึก หรือเดินทางขนส่งข้ามจังหวัดตามเวลาที่ลูกค้าสะดวก
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-5 bg-light border-top text-center">
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="p-5 rounded-4 bg-white shadow-sm border">
            <h3 className="fw-bold mb-3" style={{ fontFamily: "var(--font-prompt)" }}>
              ไม่แน่ใจว่าต้องใช้บริการแบบไหน?
            </h3>
            <p className="text-muted mb-4">
              โทรสอบถามหรือส่งรูปของที่ต้องการย้ายมาทาง LINE ทีมงานพร้อมให้คำแนะนำและประเมินขนาดรถที่เหมาะสมให้ฟรี
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a
                href={siteConfig.phoneHref}
                className="btn btn-danger btn-lg rounded-pill px-4 py-2.5 fw-bold shadow-sm"
              >
                <i className="bi bi-telephone-fill me-2"></i> โทร {siteConfig.phone}
              </a>
              <Link href="/pricing" className="btn btn-outline-primary btn-lg rounded-pill px-4 py-2.5 fw-bold">
                <i className="bi bi-tag-fill me-2"></i> ดูตารางราคาค่าบริการ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
