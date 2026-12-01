import { render } from '@testing-library/react'
import React from 'react'
import AsideElement from './Aside'

describe('<Aside />', () => {
  it('should render aside element', () => {
    const screen = render(<AsideElement />)
    expect(screen.container.querySelector('aside')).toBeTruthy()
  })
})
