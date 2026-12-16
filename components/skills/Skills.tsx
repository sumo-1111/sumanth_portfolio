import { useState } from 'react';
import { skill } from '@/types/main';
import SkillCard from "./SkillCard";
import SectionWrapper from '../SectionWrapper';

interface Props {
    skillData: skill[];
}

const Skills = ({ skillData }: Props) => {
    const categories = Array.from(new Set(skillData.map((s: skill) => s.category)));
    const [category, setCategory] = useState(categories[0]);

    return (
        <SectionWrapper id='skills' className="min-h-screen mt-12 md:mt-0 mx-4 md:mx-0 xl:my-16">
            <h2 className="text-4xl text-center">Tech Stack</h2>

            <div className="md:w-3/4 lg:w-2/3 max-w-2xl mx-auto mt-6 bg-white dark:bg-grey-800 p-2 flex justify-between items-center gap-2 rounded-md overflow-x-auto scroll-hide">
                {categories.map((c: string, i: number) => (
                    <span
                        key={i}
                        onClick={() => setCategory(c)}
                        className={`p-2 text-sm md:text-base w-full text-center whitespace-nowrap cursor-pointer rounded-md transition-all capitalize 
                            ${category.toLowerCase() === c.toLowerCase() ? "bg-violet-600 dark:bg-violet-600 text-white" : 
                            "bg-white dark:bg-grey-800 hover:bg-gray-100 hover:dark:bg-grey-900"}`}
                    >
                        {c}
                    </span>
                ))}
            </div>

            <div className="lg:w-3/4 2xl:w-3/5 mt-8 mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
                {skillData
                    .filter((s: skill) => s.category.toLowerCase() === category.toLowerCase())
                    .map((s: skill, i: number) => (
                        <SkillCard key={i} {...s} />
                    ))
                }
            </div>
        </SectionWrapper>
    );
};

export default Skills;
