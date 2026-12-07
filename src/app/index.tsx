
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(1);

  const precio = 18000;
  const total = cantidad * precio;

  const aumentar = () => {
    setCantidad(cantidad + 1);
  };

  const disminuir = () => {
    if (cantidad > 0) {
      setCantidad(cantidad - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Mi App de Pedidos
      </Text>

      <View style={styles.card}>
        <Text style={styles.emoji}>🍔</Text>

        <Text style={styles.nombreProducto}>
          Hamburguesa Especial
        </Text>

        <Text style={styles.precio}>
          $18.000 COP
        </Text>

        <View style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            onPress={disminuir}
          >
            <Text style={styles.textoBoton}>-</Text>
          </TouchableOpacity>

          <Text style={styles.cantidadTexto}>
            {cantidad}
          </Text>

          <TouchableOpacity
            style={styles.boton}
            onPress={aumentar}
          >
            <Text style={styles.textoBoton}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.resumenCard}>
        <Text style={styles.resumenTitulo}>
          Resumen del Pedido
        </Text>

        <Text style={styles.resumenTexto}>
          Cantidad total: {cantidad}
        </Text>

        <Text style={styles.total}>
          Total a pagar: ${total.toLocaleString('es-CO')} COP
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    elevation: 3,
  },

  emoji: {
    fontSize: 65,
    marginBottom: 10,
  },

  nombreProducto: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
  },

  precio: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },

  boton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 5,
  },

  textoBoton: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  cantidadTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },

  resumenCard: {
    backgroundColor: '#fff',
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: '#2e7d32',
  },

  resumenTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },

  resumenTexto: {
    fontSize: 16,
    marginBottom: 10,
    color: '#555',
  },

  total: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
});
