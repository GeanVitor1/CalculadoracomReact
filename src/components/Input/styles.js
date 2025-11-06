import styled from 'styled-components'; 

export const InputContainer = styled.div`
    width: 100%;
    height : 80px;
    background-color : #AAAAFF;
    display : flex;
    align-items : center;
    justify-content : flex-end;

    font-size: 24px;
    font-family : 'Roboto';

    input {
     width: 80%;
    height: 40px;
    background-color: #AAAAFF;
    border: none;
    display: block; /* muda para block */
    margin: 0 auto; /* centraliza horizontalmente */
    padding: 0 10px;
    font-size: 24px;
    font-family: 'Roboto';
    color: #FFFFFF;
    text-align: right; /* substitui o justify-content: flex-end */
    }
`;