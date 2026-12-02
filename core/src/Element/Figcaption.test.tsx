import { render } from '@testing-library/react'
import React from 'react'
import FigcaptionElement from './Figcaption'

describe('<Figcaption />', () => {
  it('should render figcaption element', () => {
    const screen = render(<FigcaptionElement />)
    expect(screen.container.querySelector('figcaption')).toBeTruthy()
  })
})
