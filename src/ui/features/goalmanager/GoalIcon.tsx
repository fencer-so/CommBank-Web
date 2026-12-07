import 'date-fns'
import React from 'react'
import styled from 'styled-components'
import { TransparentButton } from '../../components/TransparentButton'

type Props = {
  icon: string | null
  onClick: (e: React.MouseEvent) => void
}

export default function GoalIcon(props: Props) {
  return (
    <TransparentButton type="button" onClick={props.onClick} aria-label="Change goal icon">
      <Icon>{props.icon}</Icon>
    </TransparentButton>
  )
}

const Icon = styled.h1`
  font-size: 6rem;
  line-height: 1;
  margin: 0;
  cursor: pointer;
`