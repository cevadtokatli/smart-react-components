import { render } from '@testing-library/react'
import React from 'react'
import SmallElement from './Small'

describe('<Small />', () => {
  it('should render small element', () => {
    const screen = render(<SmallElement />)
    expect(screen.container.querySelector('small')).toBeTruthy()
  })
})
