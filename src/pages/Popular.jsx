import React, { useState } from 'react'
import styled from 'styled-components'
import { Title, Card, Button } from '../styles/GlobalStyles'
import { toasts } from '../data/toasts'

const PopularContainer = styled.div`
  flex: 1;
  padding: 40px 20px;
`

const ToastCard = styled(Card)`
  max-width: 900px;
  margin: 0 auto 20px;
`

const ToastHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
  flex-wrap: wrap;
  gap: 10px;
`

const ToastTitle = styled.h3`
  font-size: 1.5rem;
  color: #333;
  flex: 1;
`

const ToastStats = styled.div`
  display: flex;
  gap: 15px;
  color: #888;
  font-size: 0.9rem;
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
  flex-wrap: wrap;
`

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`

const CopyButton = styled(Button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-size: 14px;
  padding: 10px 20px;
`

const LikeButton = styled.button`
  background: ${props => props.liked ? '#f5576c' : '#e0e0e0'};
  color: ${props => props.liked ? 'white' : '#333'};
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
  font-family: 'Noto Sans KR', sans-serif;

  &:hover {
    background: ${props => props.liked ? '#e0455a' : '#d0d0d0'};
  }
`

const SortSelect = styled.select`
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  font-family: 'Noto Sans KR', sans-serif;
  margin-bottom: 20px;
  max-width: 300px;
  margin-left: auto;
  margin-right: auto;
  display: block;
`

function Popular() {
  const [sortedToasts, setSortedToasts] = useState([...toasts].sort((a, b) => b.likes - a.likes))
  const [likedToasts, setLikedToasts] = useState(new Set())

  const handleSort = (e) => {
    const sortBy = e.target.value
    const sorted = [...toasts].sort((a, b) => {
      if (sortBy === 'likes') return b.likes - a.likes
      if (sortBy === 'views') return b.views - a.views
      return 0
    })
    setSortedToasts(sorted)
  }

  const toggleLike = (id) => {
    const newLiked = new Set(likedToasts)
    if (newLiked.has(id)) {
      newLiked.delete(id)
    } else {
      newLiked.add(id)
    }
    setLikedToasts(newLiked)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('건배사가 클립보드에 복사되었습니다!')
    }).catch(err => {
      console.error('복사 실패:', err)
      alert('복사에 실패했습니다.')
    })
  }

  return (
    <PopularContainer>
      <Title>인기 건배사</Title>

      <SortSelect onChange={handleSort} defaultValue="likes">
        <option value="likes">좋아요 순</option>
        <option value="views">조회수 순</option>
      </SortSelect>

      {sortedToasts.map(toast => (
        <ToastCard key={toast.id}>
          <ToastHeader>
            <ToastTitle>{toast.title}</ToastTitle>
            <ToastStats>
              <span>👍 {toast.likes}</span>
              <span>👁️ {toast.views}</span>
            </ToastStats>
          </ToastHeader>
          <ToastContent>{toast.content}</ToastContent>
          <ToastMeta>
            <span>📌 {toast.category}</span>
            <span>💫 {toast.mood}</span>
          </ToastMeta>
          <ActionButtons>
            <CopyButton onClick={() => copyToClipboard(toast.content)}>
              📋 건배사 복사하기
            </CopyButton>
            <LikeButton 
              liked={likedToasts.has(toast.id)}
              onClick={() => toggleLike(toast.id)}
            >
              {likedToasts.has(toast.id) ? '❤️ 좋아요 취소' : '🤍 좋아요'}
            </LikeButton>
          </ActionButtons>
        </ToastCard>
      ))}
    </PopularContainer>
  )
}

export default Popular

