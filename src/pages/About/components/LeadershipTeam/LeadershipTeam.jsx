import "./LeadershipTeam.css";
import TeamCard from "../TeamCard/TeamCard";

import manager from "../../../../assets/images/about/manager.jpg";
import director from "../../../../assets/images/about/director.jpg";
import chef from "../../../../assets/images/about/chef.jpg";

function LeadershipTeam() {
  const teamMembers = [
    {
      image: manager,
      name: "John Smith",
      role: "General Manager",
      description:
        "Leading excellence in hospitality.",
    },
    {
      image: director,
      name: "Emma Clark",
      role: "Operations Director",
      description:
        "Ensuring seamless guest experiences.",
    },
    {
      image: chef,
      name: "Michael Lee",
      role: "Executive Chef",
      description:
        "Creating memorable dining moments.",
    },
  ];

  return (
    <section className="leadership-section">

      <h2 className="leadership-title">
        OUR LEADERSHIP TEAM
      </h2>

      <div className="leadership-grid">
        {teamMembers.map((member, index) => (
          <TeamCard
            key={index}
            image={member.image}
            name={member.name}
            role={member.role}
            description={member.description}
          />
        ))}
      </div>

    </section>
  );
}

export default LeadershipTeam;