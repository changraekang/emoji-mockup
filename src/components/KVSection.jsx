import styled from "styled-components";
import Placeholder from "./Placeholder.jsx";

const Section = styled.section`
  text-align: center;
  padding: 2rem 1rem;
`;

const Headline = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const ImageWrap = styled.div`
  max-width: 400px;
`;

const Description = styled.div`
  text-align: left;
  max-width: 350px;
  line-height: 1.6;

  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #333;
  }

  p {
    font-size: 1rem;
    margin-bottom: 0.8rem;
    color: #666;
  }
`;

const Box = styled.div`
  background: #fff;
  border: 2px dashed #000;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

export default function KVSection() {
  return (
    <Section>
      <Headline>실력은 부족한데 욕심이 많은 자의 이모티콘</Headline>
      <ContentWrapper>
        <ImageWrap>
          {/* 이미지 자리(플레이스홀더) — 레이아웃 유지 */}
          <Placeholder label="캐릭터 이미지" height="200px" width="200px" />
        </ImageWrap>

        <Description className="description" style={{ width: "500px" }}>
          <h3 style={{ fontSize: "2.5rem" }}>이모티콘 소개</h3>
          <p style={{ fontSize: "2rem" }}>
            팔고는 싶다. 근데 그림 실력은 딱 여기까지. 삐뚤빼뚤하고 어설프지만
            욕심이 많은 자가 만든 이모티콘 입니다.
          </p>
          {/*   <p style={{ fontSize: "2.5rem" }}>
            컵라면을 후루룩 먹고, 아이스크림을 떨어뜨리며, 신발끈 풀려 넘어지는
            허당미부터, 슈퍼히어로 흉내나 과장된 오페라 열창 같은 파격적인
            행동까지!
          </p> */}
        </Description>
      </ContentWrapper>
    </Section>
  );
}
