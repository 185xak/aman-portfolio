import './Skills.css';

const GROUPS = [
  {
    title: 'Design',
    items: ['Graphic Design', 'UI/UX Design', 'Product Design', 'Branding', 'Visual Communication', 'Wireframing', 'Prototyping']
  },
  {
    title: 'Development',
    items: ['React.js', 'React Native', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Express.js']
  },
  {
    title: 'Design Tools',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator']
  },
  {
    title: 'Databases & Tools',
    items: ['PostgreSQL', 'MongoDB', 'Git', 'GitHub']
  }
];

export default function Skills() {
  return (
    <div className="skills-grid">
      {GROUPS.map(group => (
        <div key={group.title} className="skills-group">
          <h3 className="skills-group__title">{group.title}</h3>
          <div className="skills-tags">
            {group.items.map(item => (
              <span key={item} className="skill-tag">{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}