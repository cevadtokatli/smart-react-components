import { render } from '@testing-library/react'
import React from 'react'
import LiElement from './Li'

describe('<Li />', () => {
  it('should render li element', () => {
    const screen = render(<LiElement />)
    expect(screen.container.querySelector('li')).toBeTruthy()
  })
})
