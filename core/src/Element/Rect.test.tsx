import { render } from '@testing-library/react'
import React from 'react'
import RectElement from './Rect'

describe('<Rect />', () => {
  it('should render rect element', () => {
    const screen = render(<svg><RectElement /></svg>)
    expect(screen.container.querySelector('rect')).toBeTruthy()
  })
})
