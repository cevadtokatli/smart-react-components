import { render } from '@testing-library/react'
import React from 'react'
import GElement from './G'

describe('<G />', () => {
  it('should render g element', () => {
    const screen = render(<svg><GElement /></svg>)
    expect(screen.container.querySelector('g')).toBeTruthy()
  })
})
