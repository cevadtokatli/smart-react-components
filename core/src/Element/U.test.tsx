import { render } from '@testing-library/react'
import React from 'react'
import UElement from './U'

describe('<U />', () => {
  it('should render u element', () => {
    const screen = render(<UElement />)
    expect(screen.container.querySelector('u')).toBeTruthy()
  })
})
