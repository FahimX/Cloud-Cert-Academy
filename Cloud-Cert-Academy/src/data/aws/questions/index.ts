import type { Question } from '../../../types/content'
import { AWS_D1 } from './d1'
import { AWS_D3A } from './d3a'
import { AWS_D3B } from './d3b'
import { AWS_D4 } from './d4'

// AWS_D2 is imported lazily to keep this file's import graph explicit
import { AWS_D2 } from './d2'

export const AWS_QUESTIONS: Question[] = [...AWS_D1, ...AWS_D2, ...AWS_D3A, ...AWS_D3B, ...AWS_D4]
