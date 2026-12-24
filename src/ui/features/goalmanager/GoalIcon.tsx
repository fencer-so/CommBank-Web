import React from 'react'
import styled from 'styled-components'
import { TransparentButton } from '../../components/TransparentButton'
import { media } from '../../utils/media'

type Props = { icon: string | null; onClick: (e: React.MouseEvent) => void }

export default function GoalIcon(props: Props) {
  return (
    <TransparentButton onClick={props.onClick} aria-label="Change goal icon">
      <Icon>{props.icon}</Icon>
    </TransparentButton>
  )
}

const Icon = styled.h1`
  font-size: 5.5rem;
  line-height: 1.1;
  cursor: pointer;

  ${media('<tablet')} {
    font-size: 4.5rem;
  }
`
