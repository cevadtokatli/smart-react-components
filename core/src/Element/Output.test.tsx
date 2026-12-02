import { render } from '@testing-library/react'
import React from 'react'
import OutputElement from './Output'

describe('<Output />', () => {
  it('should render output element', () => {
    const screen = render(<OutputElement />)
    expect(screen.container.querySelector('output')).toBeTruthy()
  })
})
