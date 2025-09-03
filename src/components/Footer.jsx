import styled from 'styled-components';
import Placeholder from './Placeholder.jsx';

const Wrapper = styled.footer`
  padding: 2rem 1rem;
  text-align: center;
`;

const Icons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
`;

export default function Footer() {
  return (
    <Wrapper>
      <p>오늘도 B급 유머로 대동단결!</p>
      <Icons>
        <Placeholder label="SNS1" height="40px" width="40px" />
        <Placeholder label="SNS2" height="40px" width="40px" />
        <Placeholder label="SNS3" height="40px" width="40px" />
      </Icons>
    </Wrapper>
  );
}
