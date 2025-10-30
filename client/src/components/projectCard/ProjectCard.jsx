import React from "react";
import "./ProjectCard.scss";

const ProjectCard = ({ item }) => {
  if (!item) return null; // ⛔ Prevent rendering if item is undefined

  return (
    <div className="projectCard">
      <img
        src={item.img || "/img/default-project.jpg"} // ✅ fallback image
        alt={item.title || "Project Image"}
        className="project-img"
      />
      <div className="info">
        <div className="user">
          <img
            src={item.pp || "/img/noavatar.jpg"} // ✅ fallback user image
            alt={item.username || "User"}
            className="user-img"
          />
          <span>{item.username || "Unknown User"}</span>
        </div>
        <p className="desc">{item.desc || "No description available."}</p>
        <span className="title">{item.title || "Untitled Project"}</span>
      </div>
    </div>
  );
};

export default ProjectCard;
