import { render } from '@testing-library/react'
import React from 'react'
import IframeElement from './Iframe'

describe('<Iframe />', () => {
  it('should render iframe element', () => {
    const screen = render(<IframeElement />)
    expect(screen.container.querySelector('iframe')).toBeTruthy()
  })
})
