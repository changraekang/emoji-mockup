import styled from "styled-components";
import Placeholder from "./Placeholder.jsx";

const Section = styled.section`
  padding: 2rem 1rem;
`;

const Category = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h3`
  margin-bottom: 0.5rem;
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

export default function CategoryHighlights() {
  const categories = [
    { title: "감정", labels: ["감정1", "감정2", "감정3"] },
    { title: "일상", labels: ["일상1", "일상2", "일상3"] },
    { title: "실패", labels: ["실패1", "실패2", "실패3"] },
    { title: "파격", labels: ["파격1", "파격2", "파격3"] },
  ];

  return (
    <Section>
      {categories.map((cat) => (
        <Category key={cat.title}>
          <Title>{cat.title}</Title>
          <Grid>
            {cat.labels.map((label) => (
              <Placeholder key={label} label={label} height="120px" />
            ))}
          </Grid>
        </Category>
      ))}
    </Section>
  );
}
