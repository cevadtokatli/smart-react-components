import { render } from '@testing-library/react'
import React from 'react'
import SvgElement from './Svg'

describe('<Svg />', () => {
  it('should render svg element', () => {
    const screen = render(<SvgElement />)
    expect(screen.container.querySelector('svg')).toBeTruthy()
  })
})
