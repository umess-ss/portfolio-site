const skillCategories = [
    {
        title: 'Languages',
        skills: ['Python', 'C', 'C++', 'JavaScript', 'SQL'],
    },
    {
        title: 'Web Development',
        skills: ['Django', 'React', 'REST APIs', 'HTML/CSS'],
    },
    {
        title: 'AI / ML & Data Science',
        skills: ['LangChain', 'RAG', 'Transformers', 'CNN', 'RNN', 'YOLO', 'MIDAS'],
    },
    {
        title: 'Cloud & DevOps',
        skills: ['AWS (EC2, S3, IAM, VPC)', 'Docker', 'CI/CD', 'Git/GitHub'],
    },
    {
        title: 'Electronics & Hardware',
        skills: ['Arduino', 'MATLAB', 'Sensor Integration', 'System Triggering'],
    },
    {
        title: 'Tools',
        skills: ['PyTorch', 'TensorFlow', 'VS Code', 'Linux'],
    },
];

function Skills() {
    return (
        <section id="skills" className="skills">
            <div className="section__container">
                <h2 className="section__title">Skills & Technologies</h2>
                <div className="skills__grid">
                    {skillCategories.map((category) => (
                        <div key={category.title} className="skills__card">
                            <h3 className="skills__card-title">{category.title}</h3>
                            <div className="skills__tags">
                                {category.skills.map((skill) => (
                                    <span key={skill} className="skills__tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
