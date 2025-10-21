import React from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";


export default function Home(){
    const navigation = useNavigation();

    function navegarSobre(){
        navigation.navigate('Sobre', {nome: "André", email:"andre.ferreira@senai.docente.br"})
    }

    return(
        <View>
            <Text>Página Home</Text>
            <Button title= "Página Sobre" onPress= {navegarSobre }/>
        </View>
    );
}