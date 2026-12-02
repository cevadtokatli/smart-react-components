import { render } from '@testing-library/react'
import React from 'react'
import MarkElement from './Mark'

describe('<Mark />', () => {
  it('should render mark element', () => {
    const screen = render(<MarkElement />)
    expect(screen.container.querySelector('mark')).toBeTruthy()
  })
})
