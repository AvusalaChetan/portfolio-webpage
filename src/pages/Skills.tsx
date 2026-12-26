import Divider from "../components/secondry/Divider";
import {MainHeading, SubHeading} from "../components/secondry/Heading";
import Section from "../components/secondry/Section";
import {Tag} from "../components/secondry/Tag";
import {learningSkills, skills} from "../data/skills";

const Skills = () => {
  return (
    <div className="h-full w-full">
      {skills.map((group) => (
        <Section key={group.heading} className="px-5 py-6 lg:px-6">
          <div className="flex flex-col gap-5">
            {group.items.map((category) => (
              <div
                key={category.heading}
                className="flex flex-wrap items-center gap-2.5"
              >
                <SubHeading text={`${category.heading}:`} className="[&>h3]:pb-0" />
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((skill) => (
                    <Tag key={skill} text={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      ))}

      <Divider />

      <Section className="px-5 py-6 lg:px-6">
        <MainHeading text="Learning skills" />
        <div className="flex flex-col gap-4">
          {learningSkills.map((category) => (
            <div
              key={category.heading}
              className="flex flex-wrap items-center gap-2.5"
            >
              <SubHeading text={`${category.heading}:`} className="[&>h3]:pb-0" />
              <div className="flex flex-wrap gap-1.5">
                {category.items.map((skill) => (
                  <Tag key={skill} text={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Skills;
