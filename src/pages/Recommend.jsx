import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import styled from 'styled-components'
import { Container, Title, Card, Button } from '../styles/GlobalStyles'
import { toasts, categories, moods } from '../data/toasts'

const RecommendContainer = styled.div`
  flex: 1;
  padding: 40px 20px;
`

const FilterSection = styled(Card)`
  max-width: 800px;
  margin: 0 auto 30px;
`

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 20px;
`

const Label = styled.label`
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
  display: block;
`

const Select = styled.select`
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-family: 'Noto Sans KR', sans-serif;
  cursor: pointer;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const ToastCard = styled(Card)`
  max-width: 800px;
  margin: 0 auto 20px;
  position: relative;
`

const ToastTitle = styled.h3`
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 15px;
`

const ToastContent = styled.p`
  font-size: 1.1rem;
  color: #555;
  line-height: 1.8;
  margin-bottom: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
`

const ToastMeta = styled.div`
  display: flex;
  gap: 15px;
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 15px;
`

const CopyButton = styled(Button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-size: 14px;
  padding: 10px 20px;
`

const EmptyMessage = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: white;
  font-size: 1.2rem;
`

function Recommend() {
  const location = useLocation()
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedMood, setSelectedMood] = useState('')
  const [filteredToasts, setFilteredToasts] = useState([])

  useEffect(() => {
    // URL state에서 카테고리 받아오기
    if (location.state?.selectedCategory) {
      setSelectedCategory(location.state.selectedCategory)
    }
  }, [location])

  useEffect(() => {
    // 필터링 로직
    let filtered = toasts

    if (selectedCategory) {
      filtered = filtered.filter(toast => toast.category === selectedCategory)
    }

    if (selectedMood) {
      filtered = filtered.filter(toast => toast.mood === selectedMood)
    }

    setFilteredToasts(filtered)
  }, [selectedCategory, selectedMood])

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('건배사가 클립보드에 복사되었습니다!')
    }).catch(err => {
      console.error('복사 실패:', err)
      alert('복사에 실패했습니다.')
    })
  }

  return (
    <RecommendContainer>
      <Title>건배사 추천받기</Title>

      <FilterSection>
        <h2 style={{ fontSize: '1.5rem', color: '#333', marginBottom: '20px' }}>
          상황과 분위기를 선택하세요
        </h2>
        <FilterGroup>
          <div>
            <Label>상황 선택</Label>
            <Select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">전체</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label>분위기 선택</Label>
            <Select 
              value={selectedMood} 
              onChange={(e) => setSelectedMood(e.target.value)}
            >
              <option value="">전체</option>
              {moods.map(mood => (
                <option key={mood} value={mood}>{mood}</option>
              ))}
            </Select>
          </div>
        </FilterGroup>
      </FilterSection>

      {filteredToasts.length > 0 ? (
        filteredToasts.map(toast => (
          <ToastCard key={toast.id}>
            <ToastTitle>{toast.title}</ToastTitle>
            <ToastContent>{toast.content}</ToastContent>
            <ToastMeta>
              <span>📌 {toast.category}</span>
              <span>💫 {toast.mood}</span>
              <span>👍 {toast.likes}</span>
            </ToastMeta>
            <CopyButton onClick={() => copyToClipboard(toast.content)}>
              📋 건배사 복사하기
            </CopyButton>
          </ToastCard>
        ))
      ) : (
        <EmptyMessage>
          {selectedCategory || selectedMood 
            ? '선택한 조건에 맞는 건배사가 없습니다. 다른 조건을 선택해보세요!'
            : '상황과 분위기를 선택하면 맞는 건배사를 추천해드립니다!'}
        </EmptyMessage>
      )}
    </RecommendContainer>
  )
}

export default Recommend

