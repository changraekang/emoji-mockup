import styled from 'styled-components';
import Placeholder from './Placeholder.jsx';

const Section = styled.section`
  padding: 2rem 1rem;
`;

const Title = styled.h3`
  text-align: center;
  margin-bottom: 1rem;
`;

const Grid = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
`;

export default function UsageExamples() {
  return (
    <Section>
      <Title>사용 예시</Title>
      <Grid>
        <Placeholder label="메신저 캡처1" height="250px" />
        <Placeholder label="메신저 캡처2" height="250px" />
      </Grid>
    </Section>
  );
}
