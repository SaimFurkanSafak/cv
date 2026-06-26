import "./PortfolioCard.css";

function PortfolioCard({ children }) {
  return (
    <div className="portfolio-card">
      {children}
    </div>
  );
}

export default PortfolioCard;