import { render } from '@testing-library/react'
import React from 'react'
import CiteElement from './Cite'

describe('<Cite />', () => {
  it('should render cite element', () => {
    const screen = render(<CiteElement />)
    expect(screen.container.querySelector('cite')).toBeTruthy()
  })
})
