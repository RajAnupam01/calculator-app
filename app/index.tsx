import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from "expo-status-bar"

const index = () => {

  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("")
  const [previous, setPrevious] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);

  const handleNumberPress = (digit: string) => {
    if (display === "0") {
      setDisplay(digit);
    } else {
      setDisplay(display + digit);
    }
  }


  const handleOperatorPress = (op: string) => {
    setPrevious(display);
    setOperator(op);
    setExpression(display + " " + op)
    setDisplay("0")
  }

  const handleEqualPress = () => {
    if (!previous || !operator) return;

    const num1 = parseFloat(previous);
    const num2 = parseFloat(display);
    let result = 0;

    if (operator === "+") {
      result = num1 + num2;
    }
    else if (operator === "-") {
      result = num1 - num2;
    }
    else if (operator === "x") {
      result = num1 * num2;
    }
    else if (operator === "/") {
      result = num1 / num2;
    }
    else if (operator === "%") {
      result = num1 * (num2 / 100);
    }


    setDisplay(result.toString());
    setExpression(previous + "" + operator + "" + display + " =")
    setPrevious(null);
    setOperator(null)
  }

  const handleclearPress = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null)
    setExpression("")
  }

  const handleDelete = () => {
    if(display.length ===1){
      setDisplay("0")
    }
    else{
      setDisplay(display.slice(0,-1))
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }} >
      <StatusBar style='light' backgroundColor='black' />
      <View style={styles.container}>
        <View style={styles.displayContainer} >
          <Text style={{ fontSize: 20, color: "#666" }} >{expression}</Text>
          <Text style={styles.displayText}>{display}</Text>
        </View>
        <View style={styles.row} >
          <TouchableOpacity style={[styles.button, { backgroundColor: '#91908e' }]} onPress={handleclearPress} >
            <Text style={styles.buttonText}>AC</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#91908e' }]} onPress={handleDelete} >
            <Text style={styles.buttonText}>del</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#91908e' }]} onPress={() => handleOperatorPress("%")} >
            <Text style={styles.buttonText}>%</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#fca903', }]} onPress={() => handleOperatorPress("/")} >
            <Text style={[styles.buttonText]}>/</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row} >
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("7")} >
            <Text style={styles.buttonText}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("8")} >
            <Text style={styles.buttonText}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("9")} >
            <Text style={styles.buttonText}>9</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#fca903' }]} onPress={() => handleOperatorPress("x")} >
            <Text style={styles.buttonText}>x</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row} >
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("6")} >
            <Text style={styles.buttonText}>6</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("5")} >
            <Text style={styles.buttonText}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("4")} >
            <Text style={styles.buttonText}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#fca903' }]} onPress={() => handleOperatorPress("+")} >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row} >
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("1")} >
            <Text style={styles.buttonText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("2")} >
            <Text style={styles.buttonText}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumberPress("3")} >
            <Text style={styles.buttonText}>3</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#fca903' }]} onPress={() => handleOperatorPress("-")} >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row} >
          <TouchableOpacity style={styles.Zerobutton} onPress={() => handleNumberPress("0")} >
            <Text style={styles.buttonText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>.</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#fca903' }]} onPress={handleEqualPress} >
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 15,
    justifyContent: 'flex-end',
  },
  displayContainer: {
    width: '100%',
    alignItems: 'flex-end',
    padding: 10,
    justifyContent: 'center',
    borderRadius: 10,
    marginBottom: 20,
    height: 100,

  },
  displayText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white'
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,

  },
  button: {
    flex: 1,
    backgroundColor: '#4f4e4d',
    margin: 5,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 35,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5

  },
  Zerobutton: {
    flex: 2,
    backgroundColor: '#4f4e4d',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5
  },
  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'condensedBold'
  }
})
