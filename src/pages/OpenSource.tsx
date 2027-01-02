import { FaExternalLinkAlt } from "react-icons/fa";
import Section from "../components/secondry/Section";
import { achievements } from "../data/achieviements";
import Divider from "../components/secondry/Divider";
import { Tag } from "../components/secondry/Tag";

const OpenSource = () => {
  const sectionStyle = "p-4 px-8";
  const os = achievements[0];

  return (
    <div>
      {os.items.map((os) => {
        const [heading, pr] = os.title.split(" | ");
        const [name, work] = heading.split(": ");
        return (
          <>
            <Section className={sectionStyle}>
              <div className="flex items-center justify-between">
                <h1 className="font-semibold mb-2  tracking-wider text-lg">
                  {name}
                </h1>
                {os.link && (
                  <a
                    href={os.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${name}`}
                  >
                    <FaExternalLinkAlt size={18} />
                  </a>
                )}
              </div>
              <div className="flex  items-center gap-2 mb-2">
                {work && <p className="text-sm">{work}</p>} -
                {pr && <p className="text-xs text-gray-400">{pr}</p>}
              </div>
              <p className="text-sm text-gray-400 line-clamp-2">
                {os.description}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {os.techStack?.map(t=> <Tag text={t} />)}
              </div>
            </Section>
            <Divider />
          </>
        );
      })}
    </div>
  );
};

export default OpenSource;
