import { render } from '@testing-library/react'
import React from 'react'
import ClipPathElement from './ClipPath'

describe('<ClipPath />', () => {
  it('should render clipPath element', () => {
    const screen = render(<svg><ClipPathElement /></svg>)
    expect(screen.container.querySelector('clipPath')).toBeTruthy()
  })
})
