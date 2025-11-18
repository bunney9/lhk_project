import React from 'react'
import styled from 'styled-components'
import { Title, Card, Container } from '../styles/GlobalStyles'

const HelpContainer = styled.div`
  flex: 1;
  padding: 40px 20px;
`

const HelpCard = styled(Card)`
  max-width: 900px;
  margin: 0 auto 30px;
`

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e0e0e0;
`

const HelpList = styled.ul`
  list-style: none;
  padding: 0;
`

const HelpItem = styled.li`
  padding: 15px;
  margin-bottom: 10px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #667eea;

  h3 {
    color: #333;
    margin-bottom: 8px;
    font-size: 1.1rem;
  }

  p {
    color: #666;
    line-height: 1.6;
  }
`

const TipBox = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 25px;
  border-radius: 15px;
  margin-top: 20px;

  h3 {
    margin-bottom: 15px;
    font-size: 1.3rem;
  }

  ul {
    list-style: none;
    padding-left: 0;

    li {
      padding: 8px 0;
      padding-left: 25px;
      position: relative;

      &:before {
        content: '✓';
        position: absolute;
        left: 0;
        font-weight: bold;
      }
    }
  }
`

function Help() {
  return (
    <HelpContainer>
      <Title>도움말</Title>

      <HelpCard>
        <SectionTitle>사이트 사용법</SectionTitle>
        <HelpList>
          <HelpItem>
            <h3>1. 건배사 추천받기</h3>
            <p>
              "추천받기" 페이지에서 상황(회식, 결혼식 등)과 분위기(유머러스한, 진지한 등)를 선택하면 
              맞춤형 건배사를 추천받을 수 있습니다. 추천된 건배사는 한 번의 클릭으로 복사할 수 있습니다.
            </p>
          </HelpItem>
          <HelpItem>
            <h3>2. 인기 건배사 보기</h3>
            <p>
              "인기 건배사" 페이지에서 많은 사람들이 좋아하는 건배사를 확인할 수 있습니다. 
              좋아요 순 또는 조회수 순으로 정렬하여 볼 수 있으며, 마음에 드는 건배사에 좋아요를 누를 수 있습니다.
            </p>
          </HelpItem>
          <HelpItem>
            <h3>3. 건배사 작성하기</h3>
            <p>
              "건배사 작성하기" 페이지에서 자신만의 건배사를 작성하여 제출할 수 있습니다. 
              제출된 건배사는 관리자 승인 후 인기 건배사 목록에 추가됩니다.
            </p>
          </HelpItem>
        </HelpList>
      </HelpCard>

      <HelpCard>
        <SectionTitle>건배사 작성 팁</SectionTitle>
        <HelpList>
          <HelpItem>
            <h3>적절한 길이 유지</h3>
            <p>
              건배사는 너무 길지도 짧지도 않게, 보통 1-2문장 정도가 적당합니다. 
              짧고 임팩트 있는 메시지가 효과적입니다.
            </p>
          </HelpItem>
          <HelpItem>
            <h3>상황에 맞는 톤 선택</h3>
            <p>
              회식 같은 캐주얼한 자리에서는 유머러스한 톤이, 결혼식 같은 공식적인 자리에서는 
              진지하고 감동적인 톤이 적합합니다.
            </p>
          </HelpItem>
          <HelpItem>
            <h3>긍정적인 메시지</h3>
            <p>
              건배사는 분위기를 띄우고 사람들을 하나로 모으는 역할을 합니다. 
              항상 긍정적이고 격려하는 메시지를 담아주세요.
            </p>
          </HelpItem>
        </HelpList>
      </HelpCard>

      <HelpCard>
        <SectionTitle>건배사 선택 시 고려사항</SectionTitle>
        <TipBox>
          <h3>선택 가이드</h3>
          <ul>
            <li>참석자들의 연령대와 관계를 고려하세요</li>
            <li>행사의 공식성 정도에 맞는 톤을 선택하세요</li>
            <li>시간대와 분위기를 고려하여 선택하세요</li>
            <li>짧고 기억에 남는 건배사가 효과적입니다</li>
            <li>상황에 맞는 카테고리와 분위기를 활용하세요</li>
          </ul>
        </TipBox>
      </HelpCard>

      <HelpCard>
        <SectionTitle>문의사항</SectionTitle>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          추가적인 도움이 필요하시거나 문의사항이 있으시면 언제든지 연락해주세요. 
          여러분의 피드백은 CheersMaster를 더욱 발전시키는 데 큰 도움이 됩니다.
        </p>
      </HelpCard>
    </HelpContainer>
  )
}

export default Help

