import { render } from '@testing-library/react'
import React from 'react'
import DelElement from './Del'

describe('<Del />', () => {
  it('should render del element', () => {
    const screen = render(<DelElement />)
    expect(screen.container.querySelector('del')).toBeTruthy()
  })
})
