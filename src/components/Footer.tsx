import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row gy-4 gx-lg-4">
          {/* Column 1: Brand & Socials */}
          <div className="col-12 col-lg-3">
            <h3 className={styles.brandHeading}>{siteConfig.businessName}</h3>
            <p className={styles.brandDesc}>
              ผู้ให้บริการรถรับจ้างขนของทั่วไป ขนย้ายบ้าน คอนโด สำนักงาน
              และบริการขนส่งรถมอเตอร์ไซค์ไปต่างจังหวัดทั่วไทย ดูแลด้วยมืออาชีพ ปลอดภัย 100%
            </p>
            <div className={styles.socialGroup}>
              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Facebook MJ-TH Express"
              >
                <i className="bi bi-facebook" aria-hidden="true"></i>
                <span>Facebook</span>
              </a>
              <a
                href={siteConfig.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="LINE MJ-TH Express"
              >
                <i className="bi bi-line" aria-hidden="true"></i>
                <span>LINE</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services Quick Links */}
          <nav className="col-6 col-md-4 col-lg-2" aria-label="บริการของเรา">
            <h5 className={styles.columnTitle}>บริการของเรา</h5>
            <ul className={styles.navList}>
              <li>
                <Link href="/services/moving-house" className={styles.navLink}>
                  รถรับจ้างย้ายบ้าน
                </Link>
              </li>
              <li>
                <Link href="/services/condo-moving" className={styles.navLink}>
                  รถรับจ้างย้ายคอนโด
                </Link>
              </li>
              <li>
                <Link href="/services/dorm-moving" className={styles.navLink}>
                  รถรับจ้างย้ายหอพัก
                </Link>
              </li>
              <li>
                <Link href="/motorcycle-transport" className={styles.navLink}>
                  ส่งมอเตอร์ไซค์ทั่วไป
                </Link>
              </li>
              <li>
                <Link href="/services/motorcycle-transport" className={styles.navLink}>
                  ส่งบิ๊กไบค์ข้ามจังหวัด
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 3: Routes Quick Links */}
          <nav className="col-6 col-md-4 col-lg-2" aria-label="เส้นทางยอดนิยม">
            <h5 className={styles.columnTitle}>เส้นทางยอดนิยม</h5>
            <ul className={styles.navList}>
              <li>
                <Link href="/routes/bangkok-to-chiang-mai" className={styles.navLink}>
                  กรุงเทพฯ ⇄ เชียงใหม่
                </Link>
              </li>
              <li>
                <Link href="/routes/bangkok-to-phuket" className={styles.navLink}>
                  กรุงเทพฯ ⇄ ภูเก็ต
                </Link>
              </li>
              <li>
                <Link href="/routes/bangkok-to-khon-kaen" className={styles.navLink}>
                  กรุงเทพฯ ⇄ ขอนแก่น
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className={styles.navLink}>
                  ผลงานย้ายจริง
                </Link>
              </li>
              <li>
                <Link href="/reviews" className={styles.navLink}>
                  รีวิวจากลูกค้า
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 4: Area Quick Links */}
          <nav className="col-12 col-md-4 col-lg-2" aria-label="พื้นที่ให้บริการ">
            <h5 className={styles.columnTitle}>พื้นที่ให้บริการ</h5>
            <ul className={styles.navList}>
              <li>
                <Link href="/areas/bang-khae" className={styles.navLink}>
                  บางแค / เพชรเกษม
                </Link>
              </li>
              <li>
                <Link href="/areas/nong-khaem" className={styles.navLink}>
                  หนองแขม / พุทธมณฑล
                </Link>
              </li>
              <li>
                <Link href="/areas/rama-2" className={styles.navLink}>
                  พระราม 2 / บางบอน
                </Link>
              </li>
              <li>
                <Link href="/areas/phra-nakhon" className={styles.navLink}>
                  ฝั่งพระนคร
                </Link>
              </li>
              <li>
                <Link href="/areas/samut-sakhon" className={styles.navLink}>
                  สมุทรสาคร
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 5: Contact Info */}
          <div className="col-12 col-lg-3">
            <h5 className={styles.columnTitle}>ติดต่อสอบถาม</h5>
            <address className={styles.contactAddress}>
              <ul className={styles.contactList}>
                <li>
                  <a href={siteConfig.phoneHref} className={styles.contactLink}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <i className="bi bi-telephone-fill"></i>
                    </span>
                    <span>{siteConfig.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                  >
                    <span className={styles.contactIcon} aria-hidden="true">
                      <i className="bi bi-line"></i>
                    </span>
                    <span>LINE ID: {siteConfig.lineId}</span>
                  </a>
                </li>
                <li className={styles.contactStatic}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <i className="bi bi-geo-alt-fill"></i>
                  </span>
                  <span>
                    {siteConfig.address.streetAddress} {siteConfig.address.addressLocality}{" "}
                    {siteConfig.address.addressRegion} {siteConfig.address.postalCode}
                  </span>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {siteConfig.businessName} เอ็มเจ-ทีเอช เอ็กซ์เพรส. All Rights Reserved.
          </p>
          <a
            href="https://kimx-web.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.creditLink}
          >
            <span>
              Developed by <span className={styles.creditBrand}>kimx-web</span>
            </span>
            <i className={`bi bi-box-arrow-up-right ${styles.creditIcon}`} aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
