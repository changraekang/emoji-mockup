import styled from 'styled-components';
import Placeholder from './Placeholder.jsx';

const Section = styled.section`
  padding: 2rem 1rem;
  text-align: center;
`;

const Icons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const Button = styled.button`
  background: #03a9f4;
  color: #fff;
  border: none;
  padding: 1rem 2rem;
  border-radius: 16px;
  cursor: pointer;
  font-size: 1.2rem;
`;

export default function DownloadCTA() {
  return (
    <Section>
      <Icons>
        <Placeholder label="iOS" height="60px" width="60px" />
        <Placeholder label="Android" height="60px" width="60px" />
        <Placeholder label="PC" height="60px" width="60px" />
      </Icons>
      <Button>지금 다운로드</Button>
    </Section>
  );
}
