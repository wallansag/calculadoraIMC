import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import ResultImc from "../Result/";

export default function Form() {
    const [height, setHeight] = useState(null);
    const [weight, setWeight] = useState(null);
    const [messageImc, setMessageImc] = useState("preencha os dados");
    const [imc, setImc] = useState(null);
    const [textButton, setTextButton] = useState("Calcular");

   
    function imcCalculator() {
        const heightFloat = parseFloat(String(height).replace(",", "."));
        const weightFloat = parseFloat(String(weight).replace(",", "."));
        const totalImc = (weightFloat / (heightFloat * heightFloat)).toFixed(2);
        setImc(totalImc);
    }

    function validationImc() {
        if (weight != null && height != null) {
            imcCalculator();
            setMessageImc("Seu IMC é igual a:");
            setTextButton("Calcular Novamente");
            
            setHeight(null);
            setWeight(null);
            return;
        }
        setImc(null);
        setTextButton("Calcular");
        setMessageImc("preencha os dados");
    }

    return (
       
        <View style={styles.formContext}>
            {/* O <View> do formulário está separado do resultado */}
            <View style={styles.form}>
                <Text style={styles.formLabel}>Altura (m)</Text>
                <TextInput
                    style={styles.input}
                    onChangeText={setHeight}
                    value={height}
                    placeholder="Ex. 1.75"
                    keyboardType="numeric"
                />

                <Text style={styles.formLabel}>Peso (kg)</Text>
                <TextInput
                    style={styles.input}
                    onChangeText={setWeight}
                    value={weight}
                    placeholder="Ex. 75.3"
                    keyboardType="numeric"
                />

                <Button
                    onPress={() => validationImc()}
                    title={textButton}
                    color="#FF0043"
                />
            </View>
            
            {/* Componente de resultado renderizado abaixo do formulário */}
            <ResultImc messageResultImc={messageImc} resultImc={imc} />
        </View>
    );
}


const styles = StyleSheet.create({
    formContext: {
        width: '100%',
        height: '100%',
        bottom: 0,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        marginTop: 30,
        paddingTop: 15,
    },
    form: {
        width: '100%',
        padding: 10,
    },
    formLabel: {
        color: '#000000',
        fontSize: 18,
        paddingLeft: 20,
    },
    input: {
        width: '90%',
        borderRadius: 50,
        backgroundColor: '#f6f6f6',
        height: 40,
        margin: 12,
        paddingLeft: 10,
    },
});