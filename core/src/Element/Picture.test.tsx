import { render } from '@testing-library/react'
import React from 'react'
import PictureElement from './Picture'

describe('<Picture />', () => {
  it('should render picture element', () => {
    const screen = render(<PictureElement />)
    expect(screen.container.querySelector('picture')).toBeTruthy()
  })
})
