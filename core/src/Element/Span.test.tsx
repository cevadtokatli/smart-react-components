import { render } from '@testing-library/react'
import React from 'react'
import SpanElement from './Span'

describe('<Span />', () => {
  it('should render span element', () => {
    const screen = render(<SpanElement />)
    expect(screen.container.querySelector('span')).toBeTruthy()
  })
})
