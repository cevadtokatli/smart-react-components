import { render } from '@testing-library/react'
import React from 'react'
import CodeElement from './Code'

describe('<Code />', () => {
  it('should render code element', () => {
    const screen = render(<CodeElement />)
    expect(screen.container.querySelector('code')).toBeTruthy()
  })
})
