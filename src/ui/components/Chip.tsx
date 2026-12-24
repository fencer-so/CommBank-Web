import styled from 'styled-components'
import { BLUE, GREEN, ORANGE, PURPLE, YELLOW } from '../colors'

type ChipProps = { label: string }

export default function Chip(props: ChipProps) {
  return (
    <ChipContainer label={props.label}>
      <span>{props.label}</span>
    </ChipContainer>
  )
}

const ChipContainer = styled.div<ChipProps>`
  display: inline-flex;
  align-items: center;
  background-color: ${(props) => tagToColor[props.label]};
  border-radius: 2rem;
  padding: 0.3rem 0.9rem;
  font-size: 1.1rem;
  font-weight: bold;
  white-space: nowrap;
  color: rgb(10, 18, 30);
`

interface TagToColor {
  [label: string]: string
}

const tagToColor: TagToColor = {
  Groceries: GREEN,
  Restaurant: YELLOW,
  Income: ORANGE,
  Gas: BLUE,
  Investment: PURPLE,
}
