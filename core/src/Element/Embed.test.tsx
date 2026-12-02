import { render } from '@testing-library/react'
import React from 'react'
import EmbedElement from './Embed'

describe('<Embed />', () => {
  it('should render embed element', () => {
    const screen = render(<EmbedElement />)
    expect(screen.container.querySelector('embed')).toBeTruthy()
  })
})
