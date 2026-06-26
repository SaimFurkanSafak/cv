import "./CardNav.css";

function CardNav() {
  return (
    <div className="navbar-wrapper">
      <div className="row align-items-center w-100 m-0">

        <div className="col-2 text-start navbar-brand-col">
          <span className="navbar-brand-text">Hoş Geldiniz</span>
        </div>

        <div className="col-8 col-sm-8 text-center navbar-links-col">
          <nav className="d-flex justify-content-center gap-3">

            <a
              href="https://github.com/SaimFurkanSafak"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-item-link"
            >
              Github
            </a>

            <a
              href="https://www.linkedin.com/in/saimfurkansafak/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-item-link"
            >
              LinkedIn
            </a>

            <a href="https://wa.me/905378583866"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item-link"
            > 
            WhatsApp
</a>

          </nav>
        </div>

        <div className="col-2 text-end">

          <a
            href="/saim_furkan_safak_cv.pdf"
            download="saim_furkan_safak_cv.pdf"
            className="nav-cta"
          >
            CV İndir
          </a>

        </div>

      </div>
    </div>
  );
}

export default CardNav;