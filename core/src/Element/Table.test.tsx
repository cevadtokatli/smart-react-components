import { render } from '@testing-library/react'
import React from 'react'
import TableElement from './Table'

describe('<Table />', () => {
  it('should render table element', () => {
    const screen = render(<TableElement />)
    expect(screen.container.querySelector('table')).toBeTruthy()
  })
})
