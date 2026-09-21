import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { routesData, RouteItem } from "@/data/routes";
import { siteConfig } from "@/lib/seo/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildItemListSchema, buildMovingCompanySchema } from "@/lib/seo/schema";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = buildPageMetadata({
  title: "เส้นทางรถรับจ้างขนของ วิ่งตรงข้ามจังหวัดทั่วไทย | MJ-TH Express",
  description:
    "รวม 18 เส้นทางรถกระบะรับจ้างขนของไปต่างจังหวัด กรุงเทพฯ สู่ภาคเหนือ อีสาน ใต้ ตะวันออก ขนย้ายบ้าน ส่งมอเตอร์ไซค์ วิ่งตรงเหมาคันด่วน ปลอดภัย โทร 095-583-0371",
  canonicalPath: "/routes",
  ogImage: "/assets/images/best.webp",
  ogImageAlt: "เส้นทางรถรับจ้างขนของทั่วไทย MJ-TH Express",
});

interface RegionGroup {
  name: string;
  badge: string;
  icon: string;
  routes: RouteItem[];
}

export default function RoutesPage() {
  const breadcrumbs = [
    { name: "หน้าแรก", href: "/" },
    { name: "เส้นทางขนส่งต่างจังหวัด", href: "/routes" },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const movingCompanySchema = buildMovingCompanySchema();

  const itemListSchema = buildItemListSchema(
    routesData.map((route) => ({
      name: route.h1,
      url: `/routes/${route.slug}`,
    }))
  );

  // Group 18 existing routes by region
  const northernSlugs = ["bangkok-to-chiang-mai"];
  const northeasternSlugs = [
    "bangkok-to-khon-kaen",
    "bangkok-to-nakhon-ratchasima",
    "bangkok-to-udon-thani",
    "bangkok-to-ubon-ratchathani",
  ];
  const southernSlugs = [
    "bangkok-to-phuket",
    "bangkok-to-hua-hin",
    "bangkok-to-prachuap-khiri-khan",
    "bangkok-to-surat-thani",
    "bangkok-to-hat-yai",
  ];
  const easternSlugs = ["bangkok-to-chonburi", "bangkok-to-rayong", "bangkok-to-pattaya"];
  const centralSlugs = [
    "bangkok-to-nakhon-pathom",
    "bangkok-to-samut-sakhon",
    "bangkok-to-ayutthaya",
    "bangkok-to-saraburi",
    "bangkae-to-samutsakhon",
  ];

  const regions: RegionGroup[] = [
    {
      name: "เส้นทางภาคเหนือ",
      badge: "ภาคเหนือ",
      icon: "bi-tree-fill",
      routes: routesData.filter((r) => northernSlugs.includes(r.slug)),
    },
    {
      name: "เส้นทางภาคตะวันออกเฉียงเหนือ (อีสาน)",
      badge: "ภาคอีสาน",
      icon: "bi-sun-fill",
      routes: routesData.filter((r) => northeasternSlugs.includes(r.slug)),
    },
    {
      name: "เส้นทางภาคใต้",
      badge: "ภาคใต้",
      icon: "bi-water",
      routes: routesData.filter((r) => southernSlugs.includes(r.slug)),
    },
    {
      name: "เส้นทางภาคตะวันออก",
      badge: "ภาคตะวันออก",
      icon: "bi-compass-fill",
      routes: routesData.filter((r) => easternSlugs.includes(r.slug)),
    },
    {
      name: "เส้นทางภาคกลางและปริมณฑล",
      badge: "ภาคกลาง / ปริมณฑล",
      icon: "bi-geo-alt-fill",
      routes: routesData.filter((r) => centralSlugs.includes(r.slug)),
    },
  ];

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
            <i className="bi bi-signpost-split-fill me-1"></i> วิ่งตรงด่วนแบบเหมาคันทั่วไทย
          </span>
          <h1 className="display-4 fw-bold mb-3" style={{ fontFamily: "var(--font-prompt)" }}>
            เส้นทางรถรับจ้างขนของไปต่างจังหวัด
          </h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: "800px", opacity: 0.95 }}>
            MJ-TH Express ให้บริการรถกระบะ 4 ล้อตู้ทึบ วิ่งส่งตรงถึงหน้าบ้านทั่วทุกภูมิภาค
            ขนย้ายบ้านเดี่ยว คอนโด หอพัก และขนส่งมอเตอร์ไซค์ ปลอดภัย มั่นใจได้ 100%
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link href="/pricing" className="btn btn-warning btn-lg rounded-pill px-4 py-2.5 fw-bold text-dark shadow">
              <i className="bi bi-tag-fill me-1"></i> เช็คอัตราค่าบริการ
            </Link>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-lg rounded-pill px-4 py-2.5 fw-bold shadow"
            >
              <i className="bi bi-line me-1"></i> สอบถามคิวรถข้ามจังหวัด
            </a>
          </div>
        </div>
      </header>

      {/* Main Regional Sections */}
      <section className="py-5 bg-light">
        <div className="container" style={{ maxWidth: "1200px" }}>
          <SectionTitle
            title="18 เส้นทางขนส่งยอดนิยม"
            subtitle="จัดหมวดหมู่ตามภูมิภาคปลายทาง เพื่อความสะดวกในการค้นหาและวางแผนการขนย้าย"
          />

          <div className="d-flex flex-column gap-5 mt-4">
            {regions.map((region, rIdx) => (
              <div key={rIdx} className="region-block">
                <div className="d-flex align-items-center gap-2 mb-3 pb-2 border-bottom">
                  <i className={`bi ${region.icon} text-primary fs-4`}></i>
                  <h2 className="h4 fw-bold mb-0 text-dark" style={{ fontFamily: "var(--font-prompt)" }}>
                    {region.name}
                  </h2>
                  <span className="badge bg-primary bg-opacity-10 text-primary ms-auto">
                    {region.routes.length} เส้นทาง
                  </span>
                </div>

                <div className="row g-3">
                  {region.routes.map((route) => (
                    <div className="col-md-6 col-lg-4" key={route.slug}>
                      <div className="card h-100 border-0 shadow-sm rounded-4 p-4 d-flex flex-column bg-white">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <span className="badge bg-light text-dark border small fw-normal">
                            {route.estimatedDistanceKm ? `~${route.estimatedDistanceKm} กม.` : "ระยะทางจริง"}
                          </span>
                          {route.priceFrom && (
                            <span className="badge bg-success bg-opacity-10 text-success fw-bold">
                              เริ่ม ฿{route.priceFrom.toLocaleString()}
                            </span>
                          )}
                        </div>

                        <h3 className="h6 fw-bold text-dark mb-1" style={{ fontFamily: "var(--font-prompt)" }}>
                          {route.originThai} <i className="bi bi-arrow-right-short text-primary"></i> {route.destinationThai}
                        </h3>

                        <p className="text-muted small mb-3 flex-grow-1" style={{ lineHeight: "1.6" }}>
                          {route.description.slice(0, 110)}...
                        </p>

                        <div className="pt-2 border-top mt-auto d-flex justify-content-between align-items-center">
                          <span className="text-muted small" style={{ fontSize: "0.8rem" }}>
                            <i className="bi bi-clock me-1"></i> {route.estimatedTravelTime || "วิ่งตรงด่วน"}
                          </span>
                          <Link
                            href={`/routes/${route.slug}`}
                            className="btn btn-outline-primary btn-sm rounded-pill px-3 py-1 fw-semibold"
                          >
                            ดูเส้นทาง <i className="bi bi-chevron-right ms-1"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-5 bg-white border-top">
        <div className="container" style={{ maxWidth: "1000px" }}>
          <SectionTitle
            title="จุดเด่นการขนส่งข้ามจังหวัดของ MJ-TH Express"
            subtitle="บริการแบบเหมาคัน วิ่งตรง ปลอดภัย ไร้กังวลเรื่องของสูญหายหรือเสียหาย"
          />

          <div className="row g-4 mt-2">
            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light border text-center h-100">
                <i className="bi bi-truck text-primary fs-1 mb-2"></i>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  วิ่งตรงไม่ปะปนสินค้า (Direct)
                </h4>
                <p className="text-muted small mb-0">
                  ขึ้นของจากบ้านคุณ วิ่งตรงส่งถึงปลายทางทันที ไม่แวะพักค้างคลังสินค้า ของไม่ปะปนกับใคร
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light border text-center h-100">
                <i className="bi bi-shield-check text-primary fs-1 mb-2"></i>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  ระบบล็อกและห่อหุ้มหนาพิเศษ
                </h4>
                <p className="text-muted small mb-0">
                  มีผ้าห่มกันรอย แอร์บับเบิ้ล และสายรัดสลิงหนาแน่น ป้องกันสิ่งของเลื่อนไถลตลอดทางหลวง
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 rounded-4 bg-light border text-center h-100">
                <i className="bi bi-person-badge-fill text-primary fs-1 mb-2"></i>
                <h4 className="h6 fw-bold mb-2" style={{ fontFamily: "var(--font-prompt)" }}>
                  คนขับชำนาญเส้นทางหลวง
                </h4>
                <p className="text-muted small mb-0">
                  ประสบการณ์วิ่งงานต่างจังหวัดทั่วไทย รู้จักจุดพักรถ ทางเลี่ยง และพร้อมอัปเดตสถานะตลอดทาง
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-5 bg-light border-top text-center">
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="p-5 rounded-4 bg-white shadow-sm border">
            <h3 className="fw-bold mb-3" style={{ fontFamily: "var(--font-prompt)" }}>
              ต้องการส่งของหรือย้ายบ้านไปต่างจังหวัด?
            </h3>
            <p className="text-muted mb-4">
              ทัก LINE แจ้งต้นทาง-ปลายทาง และรายการของที่ต้องการขนย้าย เจ้าหน้าที่พร้อมทำใบเสนอราคาฟรีทันที
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a
                href={siteConfig.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-lg rounded-pill px-4 py-2.5 fw-bold shadow-sm"
              >
                <i className="bi bi-line me-2"></i> ขอใบเสนอราคาผ่าน LINE
              </a>
              <a
                href={siteConfig.phoneHref}
                className="btn btn-outline-danger btn-lg rounded-pill px-4 py-2.5 fw-bold"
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
