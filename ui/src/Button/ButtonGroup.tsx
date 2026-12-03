import React from 'react'
import ButtonGroupElement from '../components/Button/ButtonGroupElement'
import { ButtonListGenericProps } from '../types/button'
import ButtonList from './ButtonList'

export interface Props extends ButtonListGenericProps {}

const ButtonGroup: React.FC<Props> = ({
  shape = 'rectangle',
  ...props
}) => (
  <ButtonList
    {...props}
    hasSpace={false}
    template={<ButtonGroupElement shape={shape} />}
  >
    {props.children}
  </ButtonList>
)

export default ButtonGroup
