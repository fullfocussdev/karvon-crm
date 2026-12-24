import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HomePage } from './HomePage'

describe('HomePage', () => {
  it('shows the product name and the current workspace state', () => {
    render(<HomePage />)

    expect(screen.getByRole('link', { name: 'KARVON, início' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Uma base sólida para crescer.' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Ambiente inicial configurado')).toBeInTheDocument()
  })
})
