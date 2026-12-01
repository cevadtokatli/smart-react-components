import { render } from '@testing-library/react'
import React from 'react'
import CircleElement from './Circle'

describe('<Circle />', () => {
  it('should render circle element', () => {
    const screen = render(<svg><CircleElement /></svg>)
    expect(screen.container.querySelector('circle')).toBeTruthy()
  })
})
