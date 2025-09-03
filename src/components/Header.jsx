import styled from 'styled-components';

const Wrapper = styled.header`
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Brand = styled.h1`
  font-size: 1.5rem;
`;

const DownloadButton = styled.button`
  background: #ff5722;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  cursor: pointer;
`;

export default function Header() {
  return (
    <Wrapper>
      <Brand>수준미달의 파격</Brand>
      <DownloadButton>다운로드</DownloadButton>
    </Wrapper>
  );
}
