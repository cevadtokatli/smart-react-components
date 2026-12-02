import { render } from '@testing-library/react'
import React from 'react'
import VideoElement from './Video'

describe('<Video />', () => {
  it('should render video element', () => {
    const screen = render(<VideoElement />)
    expect(screen.container.querySelector('video')).toBeTruthy()
  })
})
