import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo" onClick={scrollToTop}>
          Apichaya<span className="dot">.</span>
        </div>
        
        <p className="copyright">
          © {new Date().getFullYear()} Apichaya Wisitphornanan. All rights reserved.
        </p>

        <button className="back-to-top" onClick={scrollToTop}>
          ↑
        </button>
      </div>
    </footer>
  );
};

export default Footer;
