import styled from "styled-components";
import Placeholder from "./Placeholder.jsx";

const Section = styled.section`
  padding: 2rem 1rem;
  align-content: center;
`;

const Description = styled.p`
  text-align: center;
  margin-bottom: 1.5rem;
`;

const Grid = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export default function IntroSection() {
  return (
    <Section>
      <Description>수준미달 캐릭터의 매력을 소개합니다!</Description>
      <Grid>
        <Placeholder label="대표1" height="150px" />
        <Placeholder label="대표2" height="150px" />
        <Placeholder label="대표3" height="150px" />
      </Grid>
    </Section>
  );
}
