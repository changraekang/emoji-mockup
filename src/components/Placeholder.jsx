import styled from 'styled-components';

const Box = styled.div`
  background: #fff;
  border: 2px dashed #000;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

export default function Placeholder({ label, height = '100px', width = '100%' }) {
  return <Box style={{ height, width }}>{label}</Box>;
}
