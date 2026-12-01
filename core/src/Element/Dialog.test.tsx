import { render } from '@testing-library/react'
import React from 'react'
import DialogElement from './Dialog'

describe('<Dialog />', () => {
  it('should render dialog element', () => {
    const screen = render(<DialogElement />)
    expect(screen.container.querySelector('dialog')).toBeTruthy()
  })
})
