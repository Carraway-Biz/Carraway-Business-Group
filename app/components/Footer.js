import Eyebrow from './Eyebrow';
import styles from './Footer.module.css';

const NAV = [
  { label: 'Solutions',    href: '#solutions' },
  { label: 'Who We Serve', href: '#who' },
  { label: 'About',        href: '#about' },
  { label: 'Contact',      href: '#contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <a href="/" className={styles.brand} aria-label="Carraway Business Capital — home">
              <img
                src="/carraway-logo-white.png"
                alt="Carraway Business Capital"
                width="205"
                height="44"
                className={styles.logo}
              />
            </a>
            <Eyebrow>Go Forward.</Eyebrow>
          </div>

          <nav className={styles.nav} aria-label="Footer">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.rule} aria-hidden="true" />

        <div className={styles.bottom}>
          <p className={styles.legal}>
            © {new Date().getFullYear()} Carraway Business Capital. All rights reserved.
          </p>
          <p className={styles.disclaimer}>
            Carraway Business Capital is a commercial capital brokerage. We connect businesses
            with third-party lenders across our network. We do not originate, fund,
            or hold loans directly.
          </p>
        </div>

      </div>
    </footer>
  );
}
