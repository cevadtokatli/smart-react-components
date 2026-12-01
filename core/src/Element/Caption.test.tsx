import { render } from '@testing-library/react'
import React from 'react'
import CaptionElement from './Caption'

describe('<Caption />', () => {
  it('should render caption element', () => {
    const screen = render(<table><CaptionElement /></table>)
    expect(screen.container.querySelector('caption')).toBeTruthy()
  })
})
