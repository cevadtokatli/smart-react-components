import { render } from '@testing-library/react'
import React from 'react'
import RtElement from './Rt'

describe('<Rt />', () => {
  it('should render rt element', () => {
    const screen = render(<RtElement />)
    expect(screen.container.querySelector('rt')).toBeTruthy()
  })
})
