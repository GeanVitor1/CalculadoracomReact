import Input from './components/Input';
import Button from './components/Buttons';
import { Container, Content, Row } from './styles'; 
import { useState } from 'react';

const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
    setOperation('');
  }

  const handleAddNumber = (number) => {
    setCurrentNumber(prev => {
      if (prev === '0' || prev === 'Erro') {
        return number;
      } else {
        return prev + number;
      }
    });
  }

  const handleOperation = (op) => {
    if (firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0');
      setOperation(op);
    } else {
      handleEquals();
      setOperation(op);
    }
  }

  const handleSumNumbers = () => {
    handleOperation('+');
  }

  const handleSubtractNumbers = () => {
    handleOperation('-');
  }

  const handleMultiplyNumbers = () => {
    handleOperation('*');
  }

  const handleDivideNumbers = () => {
    handleOperation('/');
  }

  const handleEquals = () => {
    if (firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
      let result;
      const num1 = Number(firstNumber);
      const num2 = Number(currentNumber);

      switch (operation) {
        case '+':
          result = num1 + num2;
          break;
        case '-':
          result = num1 - num2;
          break;
        case '*':
          result = num1 * num2;
          break;
        case '/':
          if (num2 === 0) {
            result = 'Erro';
          } else {
            result = num1 / num2;
          }
          break;
        default:
          return;
      }

      setCurrentNumber(String(result));
      setFirstNumber('0');
      setOperation('');
    }
  }

  const handleDelete = () => {
    setCurrentNumber(prev => {
      if (prev.length === 1 || prev === 'Erro') {
        return '0';
      } else {
        return prev.slice(0, -1);
      }
    });
  }

  return (
    <Container>
      <Content>
        <Input value={currentNumber}/>
        
        <Row>
          <Button label="*" onClick={handleMultiplyNumbers}/>
          <Button label="/" onClick={handleDivideNumbers}/>
          <Button label="C" onClick={handleClear}/>
          <Button label="⌫" onClick={handleDelete}/>
        </Row>

        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')}/>
          <Button label="8" onClick={() => handleAddNumber('8')}/>
          <Button label="9" onClick={() => handleAddNumber('9')}/>
          <Button label="-" onClick={handleSubtractNumbers}/>
        </Row>

        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')}/>
          <Button label="5" onClick={() => handleAddNumber('5')}/>
          <Button label="6" onClick={() => handleAddNumber('6')}/>
          <Button label="+" onClick={handleSumNumbers}/>
        </Row>

        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')}/>
          <Button label="2" onClick={() => handleAddNumber('2')}/>
          <Button label="3" onClick={() => handleAddNumber('3')}/>
          <Button label="=" onClick={handleEquals}/>
        </Row>

        <Row>
          <Button label="0" onClick={() => handleAddNumber('0')}/>
          <Button label="." onClick={() => handleAddNumber('.')}/>
        </Row>

      </Content>
    </Container>
  );
}

export default App;