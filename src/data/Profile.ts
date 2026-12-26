import { LuMapPin, LuLinkedin, LuGithub, LuMail, LuGraduationCap, LuPackage } from "react-icons/lu";

export const profileLinks = [
  { label: "Hyderabad, India", icon: LuMapPin },
  { label: "B.Tech ECE, MRITS (2027)", icon: LuGraduationCap },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/avusalachetan/",
    icon: LuLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/AvusalaChetan",
    icon: LuGithub,
  },
  {
    label: "npm package",
    href: "https://www.npmjs.com/package/express-jetstart",
    icon: LuPackage,
  },
  {
    label: "Email",
    href: "mailto:avusalachetan@gmail.com",
    icon: LuMail,
  },
];