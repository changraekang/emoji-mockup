import styled from 'styled-components';
import Placeholder from './Placeholder.jsx';

const Section = styled.section`
  text-align: center;
  padding: 2rem 1rem;
`;

const Headline = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const ImageWrap = styled.div`
  max-width: 400px;
  margin: 0 auto;
`;

export default function KVSection() {
  return (
    <Section>
      <Headline>수준미달의 파격 이모티콘</Headline>
      <ImageWrap>
        <Placeholder label="캐릭터 이미지" height="200px" />
      </ImageWrap>
    </Section>
  );
}
