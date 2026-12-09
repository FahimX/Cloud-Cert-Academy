import { lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ErrorBoundary from './components/ErrorBoundary'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Track = lazy(() => import('./pages/Core').then((module) => ({ default: module.Track })))
const Courses = lazy(() => import('./pages/Core').then((module) => ({ default: module.Courses })))
const LessonView = lazy(() => import('./pages/Core').then((module) => ({ default: module.LessonView })))
const Practice = lazy(() => import('./pages/Engines').then((module) => ({ default: module.Practice })))
const Important = lazy(() => import('./pages/Engines').then((module) => ({ default: module.Important })))
const Mistakes = lazy(() => import('./pages/Engines').then((module) => ({ default: module.Mistakes })))
const ExamList = lazy(() => import('./pages/Exams').then((module) => ({ default: module.ExamList })))
const ExamRunner = lazy(() => import('./pages/Exams').then((module) => ({ default: module.ExamRunner })))
const Labs = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Labs })))
const Coding = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Coding })))
const Comparisons = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Comparisons })))
const Flashcards = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Flashcards })))
const Glossary = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Glossary })))
const Traps = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Traps })))
const Plans = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Plans })))
const Guides = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Guides })))
const Readiness = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Readiness })))
const Analytics = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Analytics })))
const Settings = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Settings })))

export default function App() {
  return (
    <ErrorBoundary>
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
    </ErrorBoundary>
  )
}
