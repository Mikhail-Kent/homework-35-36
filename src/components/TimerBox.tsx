import styled from 'styled-components';

interface TimerBoxProps {
  remainingTime: number;
  danger: boolean;
  finished: boolean;
}

const Container = styled.div<{ danger: boolean; finished: boolean }>`
  padding: 8px 12px;
  border-radius: 4px;
  font-weight: bold;
  /* default normal colors */
  border: 1px solid #cfe0ff;
  color: #1b5de0;

  ${props =>
    props.danger && !props.finished &&
    `
    border: 1px solid #ffb3b3;
    color: #e00000;
  `}

  ${props =>
    props.finished &&
    `
    /* finished always overrides other states */
    border: 1px solid #e5e7eb;
    color: #475569;
  `}
`;

export const TimerBox: React.FC<TimerBoxProps> = ({ remainingTime, danger, finished }) => {
  return (
    <Container danger={danger} finished={finished}>
      {remainingTime}s
    </Container>
  );
};
