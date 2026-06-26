import "./TeamCard.css";

function TeamCard({
  image,
  name,
  role,
  description,
}) {
  return (
    <div className="team-card">

      <div className="team-card-image-wrapper">
        <img
          src={image}
          alt={name}
          className="team-card-image"
        />
      </div>

      <div className="team-card-content">
        <h3 className="team-card-name">
          {name}
        </h3>

        <h4 className="team-card-role">
          {role}
        </h4>

        <p className="team-card-description">
          {description}
        </p>
      </div>

    </div>
  );
}

export default TeamCard;