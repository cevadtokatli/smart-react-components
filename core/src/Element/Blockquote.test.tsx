import { render } from '@testing-library/react'
import React from 'react'
import BlockquoteElement from './Blockquote'

describe('<Blockquote />', () => {
  it('should render blockquote element', () => {
    const screen = render(<BlockquoteElement />)
    expect(screen.container.querySelector('blockquote')).toBeTruthy()
  })
})
