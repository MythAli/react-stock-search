import styled from 'styled-components';

const TableStyle = styled.div`
  text-align: center;
  margin-bottom: 5rem;

  h1 {
    color: var(--main-title-text);
  }

  table {
    width: 50rem;
    height: ${({ height }) => height};
  }
`;

export default TableStyle;
