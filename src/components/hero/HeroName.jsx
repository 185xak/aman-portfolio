import TechText from '../reactbits/TechText.jsx';
import { theme } from '../../data/theme.js';

export default function HeroName() {
  return (
    <>
      <h1 className="sr-only">Aman Kushwaha</h1>
      <div className="hero__name-wrap" aria-hidden="true">
        <TechText
          text={"Aman\nKushwaha"}
          fontFamily="Syne, Inter, sans-serif"
          fontWeight={700}
          fontSize={180}
          letterSpacing={-0.04}
          color="currentColor"
          accentColor={theme.accent}
          align="left"
          reach={160}
          softness={0.7}
          dashLength={4}
          dashGap={2}
          strokeWidth={1.5}
          lineStyle="dashed"
          reveal="letter"
          specks={0}
          selection={true}
          labels={true}
          draggable={false}
          bounce={0.4}
          sweep={false}
          speed={1}
          clickKick={true}
          intro="type"
          introDuration={1.5}
          guides={false}
        />
      </div>
    </>
  );
}