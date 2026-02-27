import logiTrackImage from "./LogiTrack.png";
import smartBizImage from "./SmartBiz-360.png";
import gymManagementImage from "./GymManagement.png";
import portfolioImage from "./portpholiyo.png";

const projectsData = [
  {
    id: 1,
    title: "LogiTrack",
    image: logiTrackImage,
    description:
      "A full-stack inventory platform with secure authentication, stock tracking, and dashboard analytics for efficient product management.",
    tools: ["PHP", "Javscript", "MySQL", "HTML", "CSS", "XAMPP"],
  },
  {
    id: 2,
    title: "SmartBiz-360",
    image: smartBizImage,
    description:
      "Product and inventory management, sales management, customer management, and an analytics dashboard.",
    tools: ["PHP", "Javscript", "MySQL", "HTML", "Tailwindcss", "XAMPP"],
  },
  {
    id: 3,
    title: "Portfolio",
    image: portfolioImage,
    description:
      "A content-driven portfolio system with admin panel support for managing projects, tech stacks, and case-study content.",
    tools: ["React","Codex","Tailwind CSS"],
  },
];

export default projectsData;
