import { render } from '@testing-library/react'
import React from 'react'
import TextElement from './Text'

describe('<Text />', () => {
  it('should render text element', () => {
    const screen = render(<svg><TextElement /></svg>)
    expect(screen.container.querySelector('text')).toBeTruthy()
  })
})
