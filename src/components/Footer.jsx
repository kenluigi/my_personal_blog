export default function Footer() {
  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>KEN LUIGI A. DELA TORRE</strong>
          <p>Still learning. Still growing.</p>
        </div>
      </div>
      <p className="copyright">© 2026 KEN LUIGI A. DELA TORRE. All rights reserved.</p>
    </footer>
  );
}
