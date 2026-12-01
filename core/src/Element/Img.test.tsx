import { render } from '@testing-library/react'
import React from 'react'
import ImgElement from './Img'

describe('<Img />', () => {
  it('should render img element', () => {
    const screen = render(<ImgElement />)
    expect(screen.container.querySelector('img')).toBeTruthy()
  })
})
