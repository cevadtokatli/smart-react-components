import { render } from '@testing-library/react'
import React from 'react'
import TextareaElement from './Textarea'

describe('<Textarea />', () => {
  it('should render textarea element', () => {
    const screen = render(<TextareaElement />)
    expect(screen.container.querySelector('textarea')).toBeTruthy()
  })
})
