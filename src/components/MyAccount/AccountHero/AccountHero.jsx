import "./AccountHero.css";

function AccountHero() {
  return (
    <section className="account-hero">
      <div className="account-hero-overlay">

        <div className="account-hero-container">

          <div className="account-hero-content">
            <h1 className="account-hero-title">
              My Account
            </h1>

            <p className="account-hero-breadcrumb">
              Home <span>›</span> My Account
            </p>
          </div>

          <div className="account-hero-user">
            <p className="account-hero-welcome">
              Welcome Back,
            </p>

            <h3 className="account-hero-name">
              Kirthika 👋
            </h3>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AccountHero;