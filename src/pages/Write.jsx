import React, { useState } from 'react'
import styled from 'styled-components'
import { Title, Card, Button } from '../styles/GlobalStyles'
import { categories, moods } from '../data/toasts'

const WriteContainer = styled.div`
  flex: 1;
  padding: 40px 20px;
`

const FormCard = styled(Card)`
  max-width: 800px;
  margin: 0 auto;
`

const FormGroup = styled.div`
  margin-bottom: 25px;
`

const Label = styled.label`
  display: block;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
  font-size: 1rem;
`

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-family: 'Noto Sans KR', sans-serif;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-family: 'Noto Sans KR', sans-serif;
  min-height: 150px;
  resize: vertical;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const Select = styled.select`
  width: 100%;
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

const SubmitButton = styled(Button)`
  width: 100%;
  font-size: 18px;
  padding: 15px;
  margin-top: 20px;
`

const SuccessMessage = styled.div`
  background: #4caf50;
  color: white;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
`

function Write() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    mood: '',
    author: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // 유효성 검사
    if (!formData.title || !formData.content || !formData.category || !formData.mood) {
      alert('모든 필드를 입력해주세요.')
      return
    }

    // 실제로는 서버에 전송하지만, 여기서는 로컬 스토리지에 저장
    const submissions = JSON.parse(localStorage.getItem('toastSubmissions') || '[]')
    submissions.push({
      ...formData,
      id: Date.now(),
      likes: 0,
      views: 0,
      submittedAt: new Date().toISOString()
    })
    localStorage.setItem('toastSubmissions', JSON.stringify(submissions))

    setSubmitted(true)
    setFormData({
      title: '',
      content: '',
      category: '',
      mood: '',
      author: ''
    })

    setTimeout(() => {
      setSubmitted(false)
    }, 5000)
  }

  return (
    <WriteContainer>
      <Title>건배사 작성하기</Title>

      <FormCard>
        <h2 style={{ fontSize: '1.5rem', color: '#333', marginBottom: '30px' }}>
          새로운 건배사를 작성해주세요
        </h2>

        {submitted && (
          <SuccessMessage>
            ✅ 건배사가 성공적으로 제출되었습니다! 관리자 승인 후 인기 건배사 목록에 추가됩니다.
          </SuccessMessage>
        )}

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>제목 *</Label>
            <Input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="예: 화목한 회식"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>건배사 내용 *</Label>
            <TextArea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="건배사 내용을 입력해주세요..."
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>카테고리 *</Label>
            <Select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">선택하세요</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>분위기 *</Label>
            <Select
              name="mood"
              value={formData.mood}
              onChange={handleChange}
              required
            >
              <option value="">선택하세요</option>
              {moods.map(mood => (
                <option key={mood} value={mood}>{mood}</option>
              ))}
            </Select>
          </FormGroup>

          <FormGroup>
            <Label>작성자 이름 (선택사항)</Label>
            <Input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="이름 또는 닉네임"
            />
          </FormGroup>

          <SubmitButton type="submit">
            건배사 제출하기
          </SubmitButton>
        </form>
      </FormCard>
    </WriteContainer>
  )
}

export default Write

