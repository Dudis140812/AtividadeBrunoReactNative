import React from "react";
import { StyleSheet, View } from "react-native";

type PageViewProps = {
    children : React.ReactNode;
}

const PageView = ({children}: PageViewProps) => {
   return <View style = {estilo.pagina}>{children}</View>;
};

const estilo = StyleSheet.create({
    pagina: {
        flex:1,
        justifyContent:"center",
        alignItems: "center",
        flexDirection:"column",
        backgroundColor:"gray",

    }
})

export default PageView;