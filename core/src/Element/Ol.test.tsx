import { render } from '@testing-library/react'
import React from 'react'
import OlElement from './Ol'

describe('<Ol />', () => {
  it('should render ol element', () => {
    const screen = render(<OlElement />)
    expect(screen.container.querySelector('ol')).toBeTruthy()
  })
})
