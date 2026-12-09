import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import { Dashboard, Track, Courses, LessonView } from './pages/Core'
import { Practice, Important, Mistakes } from './pages/Engines'
import { ExamList, ExamRunner } from './pages/Exams'
import { Labs, Coding, Comparisons, Flashcards, Glossary, Traps, Plans, Guides, Readiness, Analytics, Settings } from './pages/Tools'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/aws" element={<Track cert="aws" />} />
        <Route path="/azure" element={<Track cert="azure" />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<LessonView />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/exams" element={<ExamList />} />
        <Route path="/exams/:id" element={<ExamRunner />} />
        <Route path="/important" element={<Important />} />
        <Route path="/mistakes" element={<Mistakes />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/coding" element={<Coding />} />
        <Route path="/comparisons" element={<Comparisons />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/traps" element={<Traps />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/readiness" element={<Readiness />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
