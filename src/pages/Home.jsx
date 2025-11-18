import React from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { Container, Title, Button, Card, Text } from '../styles/GlobalStyles'

const HomeContainer = styled.div`
  flex: 1;
  padding: 60px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

const IntroCard = styled(Card)`
  text-align: center;
  max-width: 800px;
  margin-bottom: 40px;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 30px;
`

const MainButton = styled(Button)`
  font-size: 18px;
  padding: 15px 40px;
`

const SituationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  max-width: 1000px;
  width: 100%;
  margin-top: 40px;
`

const SituationCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 25px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }

  h3 {
    font-size: 1.3rem;
    color: #333;
    margin-bottom: 10px;
  }

  p {
    color: #666;
    font-size: 0.9rem;
  }
`

function Home() {
  const navigate = useNavigate()

  const situations = [
    { name: '회식', desc: '직장 동료들과의 모임' },
    { name: '결혼식', desc: '축하의 순간' },
    { name: '생일 파티', desc: '특별한 날의 축하' },
    { name: '친구 모임', desc: '소중한 우정' },
    { name: '회사 이벤트', desc: '조직의 화합' },
    { name: '축하', desc: '기쁜 일을 축하하며' }
  ]

  const handleSituationClick = (situation) => {
    navigate('/recommend', { state: { selectedCategory: situation } })
  }

  return (
    <HomeContainer>
      <Title>🍷 CheersMaster에 오신 것을 환영합니다!</Title>
      
      <IntroCard>
        <h2 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '20px' }}>
          상황에 맞는 완벽한 건배사를 찾아보세요
        </h2>
        <Text>
          회식, 결혼식, 생일 파티 등 다양한 상황에서 사용할 수 있는 건배사를 추천받고,
          직접 건배사를 작성하여 공유할 수 있습니다.
        </Text>
        <ButtonGroup>
          <MainButton onClick={() => navigate('/recommend')}>
            건배사 추천 받기
          </MainButton>
          <MainButton onClick={() => navigate('/write')} style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            건배사 작성하기
          </MainButton>
        </ButtonGroup>
      </IntroCard>

      <h2 style={{ color: 'white', fontSize: '1.8rem', marginBottom: '30px', textAlign: 'center' }}>
        상황별 건배사
      </h2>
      <SituationGrid>
        {situations.map((situation, index) => (
          <SituationCard key={index} onClick={() => handleSituationClick(situation.name)}>
            <h3>{situation.name}</h3>
            <p>{situation.desc}</p>
          </SituationCard>
        ))}
      </SituationGrid>
    </HomeContainer>
  )
}

export default Home

