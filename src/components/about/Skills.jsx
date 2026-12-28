const GROUPS = [
  { title: 'Design', items: ['Graphic Design', 'UI/UX Design', 'Product Design', 'Branding', 'Wireframing', 'Prototyping', 'Visual Communication'] },
  { title: 'Design Tools', items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'] },
  { title: 'Development', items: ['React.js', 'React Native', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Git', 'GitHub'] }
];

export default function Skills() {
  return (
    <div className="skills-grid">
      {GROUPS.map(group => (
        <div key={group.title} className="skills-group">
          <h3 className="skills-group__title">{group.title}</h3>
          <div className="skills-tags">
            {group.items.map(item => <span key={item} className="skill-tag">{item}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}