import { render } from '@testing-library/react'
import React from 'react'
import FooterElement from './Footer'

describe('<Footer />', () => {
  it('should render footer element', () => {
    const screen = render(<FooterElement />)
    expect(screen.container.querySelector('footer')).toBeTruthy()
  })
})
